/**
 * Calendar download for a requested booking.
 *
 * GET /api/booking/calendar?token=<id>.<expiry>.<signature>
 *
 * The token is issued by /api/booking only after a request was stored. It is an
 * HMAC over the booking id and expiry, so the endpoint never exposes other
 * bookings and does not need a public booking id guess. The signed event can be
 * added to any calendar application (Google, Apple, Outlook) as an .ics file.
 */

import { createHmac, timingSafeEqual } from 'node:crypto'

function send(res, status, body) {
  res.status(status).json(body)
}

function secret() {
  return process.env.CALENDAR_TOKEN_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || ''
}

function verify(token) {
  const [id, expiry, signature] = (token || '').split('.')
  if (!id || !expiry || !signature) return null
  if (!/^[0-9a-f-]{36}$/i.test(id) || !/^\d{1,14}$/.test(expiry)) return null
  if (Number(expiry) < Date.now()) return null
  const key = secret()
  if (!key) return null
  const expected = createHmac('sha256', key).update(`booking:${id}:${expiry}`).digest('hex')
  if (expected.length !== signature.length) return null
  try {
    if (!timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) return null
  } catch {
    return null
  }
  return id
}

function icsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function escapeText(value) {
  return String(value || '').replace(/[\\;,]/g, (match) => `\\${match}`).replace(/\r?\n/g, '\\n')
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return send(res, 405, { error: 'method_not_allowed' })
  }

  const id = verify(req.query?.token)
  if (!id) return send(res, 403, { error: 'invalid_or_expired_token' })

  const url = process.env.SUPABASE_URL?.replace(/\/$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceKey) return send(res, 503, { error: 'not_configured' })

  let booking
  try {
    const response = await fetch(
      `${url}/rest/v1/bookings?id=eq.${encodeURIComponent(id)}&select=name,email,company,purpose,notes,slot,timezone,status&limit=1`,
      { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } },
    )
    if (!response.ok) return send(res, 502, { error: 'data_unavailable' })
    const rows = await response.json().catch(() => [])
    booking = Array.isArray(rows) ? rows[0] : null
  } catch {
    return send(res, 502, { error: 'data_unavailable' })
  }

  if (!booking) return send(res, 404, { error: 'not_found' })
  if (booking.status === 'cancelled') return send(res, 410, { error: 'booking_cancelled' })

  const start = new Date(booking.slot)
  if (Number.isNaN(start.getTime())) return send(res, 422, { error: 'invalid_slot' })
  const end = new Date(start.getTime() + 30 * 60 * 1000)

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aetheron//Discovery Call//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${id}@aetheron.example`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    'SUMMARY:Aetheron discovery call (requested)',
    `DESCRIPTION:${escapeText(`Requested by ${booking.name} <${booking.email}>. Purpose: ${booking.purpose}. Status: ${booking.status}. ${booking.notes || ''}`)}`,
    `LOCATION:${escapeText('Online · timezone ' + booking.timezone)}`,
    'STATUS:TENTATIVE',
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Aetheron discovery call in 30 minutes',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]

  res.setHeader('Content-Type', 'text/calendar; charset=utf-8')
  res.setHeader('Content-Disposition', `attachment; filename="aetheron-discovery-call.ics"`)
  res.setHeader('Cache-Control', 'no-store')
  res.status(200).send(lines.join('\r\n'))
}
