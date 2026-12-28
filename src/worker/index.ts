import { Hono, type Context } from 'hono'
import { bodyLimit } from 'hono/body-limit'

// The Worker in front of the static site. It serves the built assets and
// stores contact-form leads as JSON files in a PRIVATE GitHub repository.
// The GitHub token is a Worker secret (GITHUB_TOKEN) and is never logged.
export type Env = {
  ASSETS: Fetcher
  GITHUB_TOKEN?: string
  GITHUB_LEADS_OWNER?: string
  GITHUB_LEADS_REPO?: string
  ALLOWED_ORIGINS?: string
}

type AppContext = Context<{ Bindings: Env }>

type Lead = {
  id: string
  receivedAt: string
  name: string
  email: string
  phone: string
  topic: string
  message: string
  locale: 'de' | 'en'
  source: 'website'
}

const DEFAULT_OWNER = 'baastighgminecraft-ship-it'
const DEFAULT_REPO = 'familien-coaching-leads'
const DEFAULT_ALLOWED_ORIGINS = [
  'https://baastighgminecraft-ship-it.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
]
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_NAME = 80
const MAX_EMAIL = 254
const MAX_TOPIC = 60
const MAX_MESSAGE = 1000
// People need at least a moment to fill in name, email and the checkbox, even
// with autofill. Anything faster is treated as a bot; 400 ms avoids dropping
// real submissions while still catching naive scripts.
const MIN_FILL_TIME_MS = 400
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_RETRY_AFTER = '600'
const rateHits = new Map<string, number[]>()

function allowedOrigins(env: Env): string[] {
  const configured = env.ALLOWED_ORIGINS?.split(',')
    .map((value) => value.trim())
    .filter(Boolean)
  return configured && configured.length > 0 ? configured : DEFAULT_ALLOWED_ORIGINS
}

function isAllowedOrigin(origin: string, env: Env, requestUrl?: string): boolean {
  if (allowedOrigins(env).includes(origin)) return true
  // Same-origin calls (e.g. the app served by this Worker itself) are always fine.
  if (requestUrl) {
    try {
      return origin === new URL(requestUrl).origin
    } catch {
      return false
    }
  }
  return false
}

function clientIp(c: AppContext): string {
  const direct = c.req.header('CF-Connecting-IP')
  if (direct) return direct.trim()
  const forwarded = c.req.header('X-Forwarded-For')
  if (forwarded) return forwarded.split(',')[0].trim()
  return 'unknown'
}

// Best-effort rate limit per address inside one Worker isolate.
function hitRateLimit(key: string): boolean {
  const now = Date.now()
  const active = (rateHits.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS)
  if (active.length >= RATE_LIMIT) {
    rateHits.set(key, active)
    return false
  }
  active.push(now)
  rateHits.set(key, active)
  if (rateHits.size > 2000) {
    for (const [entryKey, times] of rateHits) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) rateHits.delete(entryKey)
    }
  }
  return true
}

function encodeBase64(value: string): string {
  const bytes = new TextEncoder().encode(value)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

function leadPath(lead: Lead): string {
  const [date] = lead.receivedAt.split('T')
  const [year, month] = date.split('-')
  const stamp = lead.receivedAt.slice(0, 19).replace(/:/g, '-')
  return `leads/${year}/${month}/${stamp}-${lead.id.slice(0, 8)}.json`
}

async function storeLead(env: Env, lead: Lead): Promise<boolean> {
  const token = env.GITHUB_TOKEN?.trim()
  if (!token) return false
  const owner = env.GITHUB_LEADS_OWNER?.trim() || DEFAULT_OWNER
  const repo = env.GITHUB_LEADS_REPO?.trim() || DEFAULT_REPO
  const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${leadPath(lead)}`
  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'herzfaden-leads-worker',
      },
      body: JSON.stringify({
        message: 'Neue Anfrage über die Website',
        content: encodeBase64(JSON.stringify(lead, null, 2)),
        branch: 'main',
      }),
    })
    if (!response.ok) {
      console.error(`Storing lead failed: GitHub responded with ${response.status}.`)
      return false
    }
    return true
  } catch {
    console.error('Storing lead failed: GitHub request did not complete.')
    return false
  }
}

async function readJsonObject(c: AppContext): Promise<Record<string, unknown> | null> {
  try {
    const parsed: unknown = await c.req.json()
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null
  } catch {
    return null
  }
}

async function handleLead(c: AppContext): Promise<Response> {
  const origin = c.req.header('Origin')
  if (origin && !isAllowedOrigin(origin, c.env, c.req.url)) {
    return c.json({ error: 'This origin is not allowed.', code: 'forbidden_origin' }, 403)
  }

  const body = await readJsonObject(c)
  if (!body) {
    return c.json({ error: 'Request body must be a JSON object.', code: 'invalid_request' }, 400)
  }

  // Bots: filled honeypot or submitted faster than a person can type. Accept
  // silently so the bot sees no difference, but never store anything.
  const honeypot = typeof body.website === 'string' ? body.website.trim() : ''
  const elapsed = typeof body.elapsedMs === 'number' && Number.isFinite(body.elapsedMs) ? body.elapsedMs : null
  if (honeypot !== '' || (elapsed !== null && elapsed < MIN_FILL_TIME_MS)) {
    return c.json({ ok: true }, 201)
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  if (name.length < 1 || name.length > MAX_NAME) {
    return c.json({ error: 'Enter your name (1 to 80 characters).', code: 'invalid_name' }, 400)
  }

  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email)) {
    return c.json({ error: 'Enter a valid email address.', code: 'invalid_email' }, 400)
  }

  if (body.message !== undefined && typeof body.message !== 'string') {
    return c.json({ error: 'The message must be text (max. 1000 characters).', code: 'invalid_message' }, 400)
  }
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  if (message.length > MAX_MESSAGE) {
    return c.json({ error: 'The message must be text (max. 1000 characters).', code: 'invalid_message' }, 400)
  }

  const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : ''
  const topic = typeof body.topic === 'string' ? body.topic.trim().slice(0, MAX_TOPIC) : ''
  const locale: Lead['locale'] = body.locale === 'en' ? 'en' : 'de'

  if (!c.env.GITHUB_TOKEN?.trim()) {
    console.warn('Lead storage is not configured: GITHUB_TOKEN is missing.')
    return c.json({ error: 'Lead storage is not available right now.', code: 'storage_unavailable' }, 503)
  }

  if (!hitRateLimit(clientIp(c))) {
    c.header('Retry-After', RATE_RETRY_AFTER)
    return c.json({ error: 'Too many requests. Please try again later.', code: 'rate_limited' }, 429)
  }

  const lead: Lead = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone,
    topic,
    message,
    locale,
    source: 'website',
  }

  if (!(await storeLead(c.env, lead))) {
    return c.json({ error: 'The request could not be saved. Please try again.', code: 'storage_failed' }, 502)
  }
  return c.json({ ok: true }, 201)
}

const app = new Hono<{ Bindings: Env }>()

// CORS headers for the allowlisted website origins, on every /api response.
app.use('/api/*', async (c, next) => {
  await next()
  const origin = c.req.header('Origin')
  c.header('Vary', 'Origin')
  if (origin && isAllowedOrigin(origin, c.env, c.req.url)) {
    c.header('Access-Control-Allow-Origin', origin)
    c.header('Access-Control-Allow-Methods', 'POST, OPTIONS')
    c.header('Access-Control-Allow-Headers', 'Content-Type')
    c.header('Access-Control-Max-Age', '86400')
  }
})

app.use(
  '/api/*',
  bodyLimit({
    maxSize: 16 * 1024,
    onError: (c) => c.json({ error: 'Request is too large.', code: 'too_large' }, 413),
  }),
)

app.options('/api/*', (c) => c.body(null, 204))

app.get('/api/health', (c) => c.json({ ok: true }))

// Contact form: stores the lead in the private GitHub repository.
// If the storage backend changes, update the matching description in
// src/legal/Datenschutz.tsx and README.md as well.
app.post('/api/leads', (c) => handleLead(c))

app.all('/api/*', (c) => c.json({ error: 'Not found.', code: 'not_found' }, 404))

app.all('*', (c) => {
  if (!c.env.ASSETS) return c.text('Not found', 404)
  return c.env.ASSETS.fetch(c.req.raw)
})

export default app
