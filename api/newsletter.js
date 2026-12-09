const WINDOW_MS = 60_000
const MAX_REQUESTS = 5
const buckets = new Map()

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

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return send(res, 405, { error: 'method_not_allowed' })
  }
  if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })

  const url = process.env.SUPABASE_URL?.replace(/\/$/, '')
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
  if (body.website) return send(res, 202, { ok: true })

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : ''
  if (!emailPattern.test(email)) return send(res, 400, { error: 'invalid_email' })

  try {
    const response = await fetch(`${url}/rest/v1/newsletter_subscribers`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ email, source: 'website' }),
    })
    if (!response.ok) {
      if (response.status === 409) return send(res, 200, { ok: true, duplicate: true })
      return send(res, 502, { error: 'storage_failed' })
    }
    return send(res, 201, { ok: true })
  } catch {
    return send(res, 502, { error: 'storage_failed' })
  }
}