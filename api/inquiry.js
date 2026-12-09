/**
 * Contact / project inquiry endpoint.
 *
 * Environment:
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY  — required to store enquiries
 *   RESEND_API_KEY, INQUIRY_NOTIFICATION_EMAIL, RESEND_FROM — optional email
 *
 * Without storage configuration the endpoint returns 503 and stores nothing.
 */

const WINDOW_MS = 60_000
const MAX_REQUESTS = 5
const buckets = new Map()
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

async function notify(payload) {
  const key = process.env.RESEND_API_KEY
  const to = process.env.INQUIRY_NOTIFICATION_EMAIL || process.env.BOOKING_NOTIFICATION_EMAIL
  if (!key || !to) return
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'Aetheron <onboarding@resend.dev>',
        to: [to],
        reply_to: payload.email,
        subject: `New enquiry — ${payload.name}`,
        text: [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Company: ${payload.company || '—'}`,
          `Service: ${payload.service || '—'}`,
          `Budget: ${payload.budget || '—'}`,
          `Timeline: ${payload.timeline || '—'}`,
          `Source: ${payload.source}`,
          '',
          payload.details,
        ].join('\n'),
      }),
    })
  } catch {
    console.error('[inquiry] notification email failed')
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
  const service = typeof body.service === 'string' ? body.service.trim().slice(0, 160) : ''
  const budget = typeof body.budget === 'string' ? body.budget.trim().slice(0, 80) : ''
  const timeline = typeof body.timeline === 'string' ? body.timeline.trim().slice(0, 80) : ''
  const details = typeof body.details === 'string' ? body.details.trim().slice(0, 4000) : ''
  const source = body.source === 'estimator' ? 'estimator' : 'contact'

  if (name.length < 2 || name.length > 120) return send(res, 400, { error: 'invalid_name' })
  if (!emailPattern.test(email) || email.length > 254) return send(res, 400, { error: 'invalid_email' })
  if (details.length < 10) return send(res, 400, { error: 'invalid_details' })

  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/inquiries`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify([{ name, email, company, service, budget, details, source }]),
    })
    if (!response.ok) {
      console.error('[inquiry] storage status', response.status)
      return send(res, 502, { error: 'storage_unavailable' })
    }
    const rows = await response.json().catch(() => [])
    await notify({ name, email, company, service, budget, timeline, details, source })
    res.setHeader('Cache-Control', 'no-store')
    return send(res, 201, { ok: true, reference: rows?.[0]?.id ?? null })
  } catch {
    console.error('[inquiry] request failed')
    return send(res, 502, { error: 'storage_unavailable' })
  }
}
