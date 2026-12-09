/**
 * Administrator data endpoint.
 *
 * Environment (server-only):
 *   ADMIN_SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 *
 * GET returns recent enquiries, bookings and applications. Application resumes
 * are stored privately and exposed only as 10-minute signed URLs generated
 * here, after the administrator session signature is verified.
 *
 * POST updates a booking status; only the values below are accepted.
 */

import { createHmac, timingSafeEqual } from 'node:crypto'

const SESSION_SECONDS = 8 * 60 * 60
const BOOKING_STATUSES = new Set(['requested', 'confirmed', 'cancelled'])
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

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

function readCookie(req, name) {
  const header = req.headers.cookie || ''
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return ''
}

function sign(expiry, secret) {
  return createHmac('sha256', secret).update(`admin:${expiry}`).digest('hex')
}

function authorised(req, secret) {
  const raw = readCookie(req, 'aetheron_admin')
  const [expiry, signature] = raw.split('.')
  if (!expiry || !signature || !/^\d{1,12}$/.test(expiry)) return false
  if (Number(expiry) < Date.now()) return false
  const expected = sign(expiry, secret)
  if (expected.length !== signature.length) return false
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  } catch {
    return false
  }
}

async function signedUrl(base, key, path) {
  if (!path) return null
  try {
    const response = await fetch(`${base}/storage/v1/object/sign/resumes/${path}`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ expiresIn: 600 }),
    })
    if (!response.ok) return null
    const data = await response.json()
    return typeof data?.signedURL === 'string' ? `${base}/storage/v1${data.signedURL}` : null
  } catch {
    return null
  }
}

async function readTable(base, key, table, query) {
  const response = await fetch(`${base}/rest/v1/${table}?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  })
  if (!response.ok) {
    console.error('[admin] read failed', table, response.status)
    return []
  }
  return response.json().catch(() => [])
}

export default async function handler(req, res) {
  const secret = process.env.ADMIN_SESSION_SECRET
  const url = process.env.SUPABASE_URL?.replace(/\/$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!secret || !url || !serviceKey) return send(res, 503, { error: 'not_configured' })
  if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })
  if (!authorised(req, secret)) return send(res, 401, { error: 'unauthorised' })

  if (req.method === 'GET') {
    try {
      const [inquiries, bookings, applications] = await Promise.all([
        readTable(url, serviceKey, 'inquiries', 'select=id,name,email,company,service,budget,details,source,created_at&order=created_at.desc&limit=100'),
        readTable(url, serviceKey, 'bookings', 'select=id,name,email,company,purpose,notes,slot,timezone,status,created_at&order=slot.asc&limit=100'),
        readTable(url, serviceKey, 'applications', 'select=id,name,email,note,role,resume_path,created_at&order=created_at.desc&limit=50'),
      ])

      const withResumes = await Promise.all(
        (Array.isArray(applications) ? applications : []).map(async (application) => ({
          ...application,
          resumeUrl: await signedUrl(url, serviceKey, application.resume_path),
        })),
      )

      res.setHeader('Cache-Control', 'no-store')
      return send(res, 200, {
        inquiries: Array.isArray(inquiries) ? inquiries : [],
        bookings: Array.isArray(bookings) ? bookings : [],
        applications: withResumes,
      })
    } catch {
      console.error('[admin] data request failed')
      return send(res, 502, { error: 'data_unavailable' })
    }
  }

  if (req.method === 'POST') {
    let body
    try {
      body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
    } catch {
      return send(res, 400, { error: 'invalid_json' })
    }
    const id = typeof body?.id === 'string' ? body.id : ''
    const status = typeof body?.status === 'string' ? body.status : ''
    if (!UUID.test(id) || !BOOKING_STATUSES.has(status)) return send(res, 400, { error: 'invalid_request' })

    try {
      const response = await fetch(`${url}/rest/v1/bookings?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({ status }),
      })
      if (!response.ok) {
        console.error('[admin] booking update status', response.status)
        return send(res, 502, { error: 'update_failed' })
      }
      const rows = await response.json().catch(() => [])
      if (!Array.isArray(rows) || rows.length === 0) return send(res, 404, { error: 'not_found' })
      res.setHeader('Cache-Control', 'no-store')
      return send(res, 200, { ok: true })
    } catch {
      return send(res, 502, { error: 'update_failed' })
    }
  }

  res.setHeader('Allow', 'GET, POST')
  return send(res, 405, { error: 'method_not_allowed' })
}
