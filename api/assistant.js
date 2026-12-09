/**
 * Aetheron Guide — server-side AI endpoint (Vercel Node function).
 *
 * Required environment variables:
 *   OPENAI_API_KEY  — server-only key; never exposed to the browser
 *   OPENAI_MODEL    — optional model name (defaults to gpt-4o-mini)
 *
 * The endpoint refuses to serve when the key is absent, so the UI can show an
 * honest "not configured" state instead of inventing answers.
 *
 * Rate limiting is best-effort and per-instance only. For production traffic,
 * replace the in-memory map with a shared store (Upstash Redis, Vercel KV or a
 * database-backed limiter).
 */

const WINDOW_MS = 60_000
const MAX_REQUESTS = 8
const MAX_MESSAGES = 10
const MAX_CONTENT = 1200
const MAX_TOTAL = 6000

const buckets = new Map()

const knowledge = `AETHERON — VERIFIED SITE CONTENT (fictional demonstration brand)

Identity: Aetheron is a fictional independent technology partner created for a demonstration website. Never claim real clients, offices, revenue, awards, certifications or measured outcomes. All projects, metrics, testimonials and locations on the site are explicitly labelled illustrative or fictional.

Capabilities (10): Custom Software Development; Web Development; Mobile App Development; Artificial Intelligence & Machine Learning; Generative AI Solutions; Cloud Computing & DevOps; UI/UX Design; Data Analytics & Business Intelligence; Cybersecurity; IT Consulting & Digital Transformation. Scope and technology choices depend on discovery.

Process (7 stages): Discovery; Research & Strategy; UI/UX Design; Development; Quality Assurance; Deployment; Continuous Improvement. Engagements adapt depth and sequence to the work.

Technology areas: frontend, backend, programming languages, AI/ML, databases, cloud & DevOps, cybersecurity, data analytics, mobile. No tool is claimed as a live client implementation.

Safety and privacy: the site's contact, careers and estimator forms are local previews unless a backend is configured; nothing is transmitted. The project estimator gives an indicative planning range from configurable sample rules — never a quotation.

How to help: explain services, suggest a sensible starting point, describe the process, point to the estimator (/estimate), innovation lab (/lab) or contact page (/contact). Ask one clarifying question when the request is vague. Be concise (max ~150 words), practical and honest about what is not configured. Never invent prices, guarantees, client names or delivery dates.`

function send(res, status, body) {
  res.status(status).json(body)
}

function sameOrigin(req) {
  const origin = req.headers.origin
  if (!origin) return true
  try {
    const host = req.headers['x-forwarded-host'] || req.headers.host
    return new URL(origin).host === host
  } catch {
    return false
  }
}

function clientKey(req) {
  const forwarded = req.headers['x-forwarded-for']
  return (typeof forwarded === 'string' ? forwarded.split(',')[0] : req.socket?.remoteAddress) || 'unknown'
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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return send(res, 405, { error: 'method_not_allowed' })
  }

  if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden_origin' })

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return send(res, 503, { error: 'not_configured' })

  if (limited(clientKey(req))) {
    res.setHeader('Retry-After', '60')
    return send(res, 429, { error: 'rate_limited' })
  }

  let payload
  try {
    payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  } catch {
    return send(res, 400, { error: 'invalid_json' })
  }

  const messages = payload && payload.messages
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return send(res, 400, { error: 'invalid_messages' })
  }

  let total = 0
  const clean = []
  for (const message of messages) {
    if (!message || (message.role !== 'user' && message.role !== 'assistant')) {
      return send(res, 400, { error: 'invalid_message_role' })
    }
    if (typeof message.content !== 'string') return send(res, 400, { error: 'invalid_message' })
    const content = message.content.trim()
    if (!content || content.length > MAX_CONTENT) return send(res, 400, { error: 'invalid_message_length' })
    total += content.length
    clean.push({ role: message.role, content })
  }
  if (total > MAX_TOTAL) return send(res, 400, { error: 'payload_too_large' })
  if (clean[clean.length - 1].role !== 'user') return send(res, 400, { error: 'last_message_must_be_user' })

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 20_000)

  try {
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        temperature: 0.4,
        max_tokens: 450,
        messages: [{ role: 'system', content: knowledge }, ...clean],
      }),
    })

    if (!upstream.ok) {
      // Do not leak provider details or keys to the client.
      console.error('[assistant] provider status', upstream.status)
      return send(res, 502, { error: 'provider_unavailable' })
    }

    const data = await upstream.json()
    const reply = data?.choices?.[0]?.message?.content
    if (typeof reply !== 'string' || !reply.trim()) {
      return send(res, 502, { error: 'empty_response' })
    }

    res.setHeader('Cache-Control', 'no-store')
    return send(res, 200, { reply: reply.trim().slice(0, 4000) })
  } catch (error) {
    console.error('[assistant] request failed', error?.name === 'AbortError' ? 'timeout' : 'network')
    return send(res, 504, { error: 'timeout' })
  } finally {
    clearTimeout(timeout)
  }
}
