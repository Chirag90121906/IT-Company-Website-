/**
 * Booking request endpoint.
 *
 * Environment:
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY  — required to store requests
 *   RESEND_API_KEY, BOOKING_NOTIFICATION_EMAIL, RESEND_FROM — optional email
 *
 * Without storage configuration the endpoint returns 503 and stores nothing;
 * the UI must not claim a booking was made.
 */

import { createHmac } from 'node:crypto'

const WINDOW_MS = 60_000
const MAX_REQUESTS = 5
const buckets = new Map()
const CALENDAR_TOKEN_TTL = 14 * 24 * 60 * 60 * 1000

function calendarToken(id, serviceKey) {
  const key = process.env.CALENDAR_TOKEN_SECRET || serviceKey
  if (!id || !key) return null
  const expiry = Date.now() + CALENDAR_TOKEN_TTL
  const signature = createHmac('sha256', key).update(`booking:${id}:${expiry}`).digest('hex')
  return `/api/booking/calendar?token=${id}.${expiry}.${signature}`
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function send(res, status, body) {
  res.status(status).json(body)
}

function sameOrigin(req) {
  const origin = req.headers.origin
  if (!origin) return true
  try {
    return new URL(origin).host === (req.headers['x-forwarded-host'] || req.headers.host)
  } catch {
    return false
  }
}

function limited(key) {
  const now = Date.now()
  const entry = buckets.get(key)
  if (!entry || now - entry.start > WINDOW_MS) {
    buckets.set(key, { start: now, count: 1 })
    return false
  }
  entry.count += 1
  if (buckets.size > 5000) buckets.clear()
  return entry.count > MAX_REQUESTS
}

function validSlot(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return false
  const minutes = date.getUTCMinutes()
  const hour = date.getUTCHours()
  const weekday = date.getUTCDay()
  if (![0, 30].includes(minutes)) return false
  if (hour < 9 || hour >= 16) return false
  if (weekday < 1 || weekday > 5) return false
  const now = Date.now()
  return date.getTime() > now && date.getTime() < now + 60 * 24 * 60 * 60 * 1000
}

async function sendEmail(payload) {
  const key = process.env.RESEND_API_KEY
  const to = process.env.BOOKING_NOTIFICATION_EMAIL
  if (!key || !to) return
  const when = new Date(payload.slot).toUTCString()
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'Aetheron <onboarding@resend.dev>',
        to: [to],
        subject: `Discovery call request — ${payload.name}`,
        text: [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Company: ${payload.company || '—'}`,
          `Purpose: ${payload.purpose}`,
          `Requested slot: ${when} (${payload.timezone})`,
          '',
          payload.notes || 'No notes provided.',
        ].join('\n'),
      }),
    })
  } catch {
    console.error('[booking] notification email failed')
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return send(res, 405, { error: 'method_not_allowed' })
  }
  if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })

  const url = process.env.SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceKey) return send(res, 503, { error: 'not_configured' })

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'unknown'
  if (limited(ip)) {
    res.setHeader('Retry-After', '60')
    return send(res, 429, { error: 'rate_limited' })
  }

  let body
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  } catch {
    return send(res, 400, { error: 'invalid_json' })
  }
  if (!body || typeof body !== 'object') return send(res, 400, { error: 'invalid_body' })
  if (typeof body.website === 'string' && body.website.trim()) return send(res, 400, { error: 'invalid_request' })

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const company = typeof body.company === 'string' ? body.company.trim().slice(0, 160) : ''
  const purpose = typeof body.purpose === 'string' ? body.purpose.trim().slice(0, 120) : ''
  const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 2000) : ''
  const timezone = typeof body.timezone === 'string' ? body.timezone.trim().slice(0, 64) : ''
  const slot = typeof body.slot === 'string' ? body.slot : ''

  if (name.length < 2 || name.length > 120) return send(res, 400, { error: 'invalid_name' })
  if (!emailPattern.test(email) || email.length > 254) return send(res, 400, { error: 'invalid_email' })
  if (!validSlot(slot)) return send(res, 400, { error: 'invalid_slot' })
  if (!purpose) return send(res, 400, { error: 'invalid_purpose' })

  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/bookings`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify([{ name, email, company, purpose, notes, slot, timezone, status: 'requested' }]),
    })

    if (response.status === 409) return send(res, 409, { error: 'slot_taken' })
    if (!response.ok) {
      console.error('[booking] storage status', response.status)
      return send(res, 502, { error: 'storage_unavailable' })
    }

    const rows = await response.json().catch(() => [])
    await sendEmail({ name, email, company, purpose, notes, slot, timezone })

    const reference = rows?.[0]?.id ?? null
    res.setHeader('Cache-Control', 'no-store')
    return send(res, 201, {
      ok: true,
      booking: {
        slot,
        timezone,
        status: 'requested',
        reference,
        calendarUrl: reference ? calendarToken(reference, serviceKey) : null,
      },
    })
  } catch {
    console.error('[booking] request failed')
    return send(res, 502, { error: 'storage_unavailable' })
  }
}
