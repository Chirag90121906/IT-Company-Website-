/**
 * Client portal session endpoint.
 *
 * Environment (server-only):
 *   SUPABASE_URL, SUPABASE_ANON_KEY        — authenticate the user
 *   SUPABASE_SERVICE_ROLE_KEY              — read projects for the verified user
 *
 * Security:
 *  - credentials are checked by Supabase Auth, never stored by this app
 *  - the access token lives in an HttpOnly, SameSite=Lax cookie
 *  - projects are queried by the verified user id, never a client-supplied id
 *  - every request is same-origin and rate limited
 */

const WINDOW_MS = 60_000
const MAX_ATTEMPTS = 6
const attempts = new Map()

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
  const entry = attempts.get(key)
  if (!entry || now - entry.start > WINDOW_MS) {
    attempts.set(key, { start: now, count: 1 })
    return false
  }
  entry.count += 1
  if (attempts.size > 5000) attempts.clear()
  return entry.count > MAX_ATTEMPTS
}

function readCookie(req, name) {
  const header = req.headers.cookie || ''
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return ''
}

function cookie(value, maxAge) {
  const secure = process.env.VERCEL ? '; Secure' : ''
  return `aetheron_portal=${value}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${maxAge}${secure}`
}

export default async function handler(req, res) {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, '')
  const anonKey = process.env.SUPABASE_ANON_KEY
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (req.method === 'DELETE') {
    if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })
    res.setHeader('Set-Cookie', cookie('', 0))
    return send(res, 200, { ok: true })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, DELETE')
    return send(res, 405, { error: 'method_not_allowed' })
  }
  if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })
  if (!url || !anonKey || !serviceKey) return send(res, 503, { error: 'not_configured' })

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

  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body?.password === 'string' ? body.password : ''
  if (!emailPattern.test(email) || password.length < 8 || password.length > 200) {
    return send(res, 401, { error: 'invalid_credentials' })
  }

  let auth
  try {
    const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (response.status === 400 || response.status === 401) return send(res, 401, { error: 'invalid_credentials' })
    if (!response.ok) {
      console.error('[portal] auth status', response.status)
      return send(res, 502, { error: 'auth_unavailable' })
    }
    auth = await response.json()
  } catch {
    return send(res, 502, { error: 'auth_unavailable' })
  }

  const accessToken = auth?.access_token
  if (typeof accessToken !== 'string') return send(res, 502, { error: 'auth_unavailable' })

  let user
  try {
    const response = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${accessToken}` },
    })
    if (!response.ok) return send(res, 401, { error: 'invalid_credentials' })
    user = await response.json()
  } catch {
    return send(res, 502, { error: 'auth_unavailable' })
  }

  const userId = user?.id
  if (typeof userId !== 'string') return send(res, 502, { error: 'auth_unavailable' })

  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
  }

  try {
    const projectsResponse = await fetch(
      `${url}/rest/v1/projects?client_id=eq.${encodeURIComponent(userId)}&select=id,name,status,progress,summary,created_at&order=created_at.desc`,
      { headers },
    )
    if (!projectsResponse.ok) throw new Error('projects')
    const projects = await projectsResponse.json()
    const ids = Array.isArray(projects) ? projects.map((project) => project.id) : []

    let milestones = []
    let documents = []
    if (ids.length > 0) {
      const filter = ids.map((id) => encodeURIComponent(id)).join(',')
      const [milestonesResponse, documentsResponse] = await Promise.all([
        fetch(`${url}/rest/v1/milestones?project_id=in.(${filter})&select=id,project_id,title,status,due_date,sort_order&order=sort_order.asc`, { headers }),
        fetch(`${url}/rest/v1/documents?project_id=in.(${filter})&select=id,project_id,name,url,created_at&order=created_at.desc`, { headers }),
      ])
      if (milestonesResponse.ok) milestones = await milestonesResponse.json()
      if (documentsResponse.ok) documents = await documentsResponse.json()
    }

    const shaped = (Array.isArray(projects) ? projects : []).map((project) => ({
      ...project,
      milestones: (Array.isArray(milestones) ? milestones : []).filter((item) => item.project_id === project.id),
      documents: (Array.isArray(documents) ? documents : []).filter((item) => item.project_id === project.id),
    }))

    res.setHeader('Set-Cookie', cookie(accessToken, 3600))
    res.setHeader('Cache-Control', 'no-store')
    return send(res, 200, {
      user: {
        name: user.user_metadata?.full_name || email.split('@')[0],
        email: user.email || email,
      },
      projects: shaped,
    })
  } catch {
    console.error('[portal] data read failed')
    return send(res, 502, { error: 'data_unavailable' })
  }
}
