/**
 * Administrator session endpoint.
 *
 * Environment (server-only):
 *   ADMIN_PASSWORD          — required; compared server-side, never stored client-side
 *   ADMIN_SESSION_SECRET    — required; signs the HttpOnly session cookie
 *
 * Security:
 *  - constant-time comparison of the submitted password
 *  - the cookie holds an expiring HMAC signature, not the password
 *  - same-origin only, rate limited per IP
 *  - no administrator account exists without the environment variables, so the
 *    console returns 503 instead of inventing a login.
 */

import { createHmac, timingSafeEqual } from 'node:crypto'

const WINDOW_MS = 60_000
const MAX_ATTEMPTS = 6
const attempts = new Map()
const SESSION_SECONDS = 8 * 60 * 60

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
  const entry = attempts.get(key)
  if (!entry || now - entry.start > WINDOW_MS) {
    attempts.set(key, { start: now, count: 1 })
    return false
  }
  entry.count += 1
  if (attempts.size > 2000) attempts.clear()
  return entry.count > MAX_ATTEMPTS
}

function sign(expiry, secret) {
  return createHmac('sha256', secret).update(`admin:${expiry}`).digest('hex')
}

function cookie(value, maxAge) {
  const secure = process.env.VERCEL ? '; Secure' : ''
  return `aetheron_admin=${value}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${maxAge}${secure}`
}

function readCookie(req, name) {
  const header = req.headers.cookie || ''
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return ''
}

function validSession(req, secret) {
  const raw = readCookie(req, 'aetheron_admin')
  const [expiry, signature] = raw.split('.')
  if (!expiry || !signature) return false
  if (!/^\d{1,12}$/.test(expiry) || Number(expiry) < Date.now()) return false
  const expected = sign(expiry, secret)
  if (expected.length !== signature.length) return false
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  } catch {
    return false
  }
}

export default async function handler(req, res) {
  const secret = process.env.ADMIN_SESSION_SECRET
  const password = process.env.ADMIN_PASSWORD

  if (req.method === 'GET') {
    if (!secret || !password) return send(res, 200, { authenticated: false, configured: false })
    return send(res, 200, { authenticated: validSession(req, secret), configured: true })
  }

  if (req.method === 'DELETE') {
    if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })
    res.setHeader('Set-Cookie', cookie('', 0))
    return send(res, 200, { ok: true })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, DELETE')
    return send(res, 405, { error: 'method_not_allowed' })
  }
  if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })
  if (!secret || !password) return send(res, 503, { error: 'not_configured' })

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

  const submitted = typeof body?.password === 'string' ? body.password : ''
  if (submitted.length < 8 || submitted.length > 200) return send(res, 401, { error: 'invalid_credentials' })

  const a = Buffer.from(submitted)
  const b = Buffer.from(password)
  const match = a.length === b.length && timingSafeEqual(a, b)
  if (!match) return send(res, 401, { error: 'invalid_credentials' })

  const expiry = Date.now() + SESSION_SECONDS * 1000
  res.setHeader('Set-Cookie', cookie(`${expiry}.${sign(expiry, secret)}`, SESSION_SECONDS))
  res.setHeader('Cache-Control', 'no-store')
  return send(res, 200, { ok: true })
}
