import { afterEach, expect, test } from 'bun:test'
import app, { type Env } from '../src/worker/index'

const ORIGIN = 'https://baastighgminecraft-ship-it.github.io'
const originalFetch = globalThis.fetch
let ipCounter = 10

afterEach(() => {
  globalThis.fetch = originalFetch
})

function makeEnv(overrides: Partial<Env> = {}): Env {
  return {
    ASSETS: { fetch: async () => new Response('asset') } as unknown as Fetcher,
    GITHUB_TOKEN: 'test-token',
    ...overrides,
  }
}

function nextIp(): string {
  ipCounter += 1
  return `203.0.113.${ipCounter}`
}

type FetchCall = { url: string; init: RequestInit }

function mockGitHub(status = 201): FetchCall[] {
  const calls: FetchCall[] = []
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), init: init ?? {} })
    const payload = status >= 400 ? { message: 'error' } : { content: { path: 'leads/file.json' } }
    return new Response(JSON.stringify(payload), { status, headers: { 'Content-Type': 'application/json' } })
  }) as unknown as typeof fetch
  return calls
}

function post(
  path: string,
  payload: unknown,
  options: { env?: Env; origin?: string | null; ip?: string; raw?: string } = {},
) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'CF-Connecting-IP': options.ip ?? nextIp(),
  }
  const origin = options.origin === undefined ? ORIGIN : options.origin
  if (origin !== null) headers.Origin = origin
  return app.request(
    `https://example.test${path}`,
    { method: 'POST', headers, body: options.raw ?? JSON.stringify(payload) },
    options.env ?? makeEnv(),
  )
}

function validLead(overrides: Record<string, unknown> = {}) {
  return {
    name: 'Lena Muster',
    email: 'lena@example.de',
    phone: '0151 23456789',
    topic: 'Erstgespräch',
    message: 'Hallo & Grüße – Ümlaute',
    locale: 'de',
    website: '',
    elapsedMs: 4200,
    ...overrides,
  }
}

function decodeBase64(value: string): string {
  const binary = atob(value)
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

test('malformed public form input is rejected with JSON rather than a server error', async () => {
  for (const raw of ['null', '[]', '{}', '{', '{"email": {}}']) {
    const response = await post('/api/leads', null, { raw })
    expect(response.status).toBeGreaterThanOrEqual(400)
    expect(response.status).toBeLessThan(500)
    expect((await response.json()).error).toBeString()
  }
})

test('oversized requests, the removed legacy route and unknown API routes never fall through to HTML', async () => {
  const oversized = await post('/api/leads', null, { raw: 'x'.repeat(20_000) })
  expect(oversized.status).toBe(413)
  expect((await oversized.json()).code).toBe('too_large')
  const legacy = await post('/api/subscribe', { email: 'only@example.de' })
  expect(legacy.status).toBe(404)
  expect((await legacy.json()).code).toBe('not_found')
  const missing = await app.request('https://example.test/api/missing')
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()
})

test('health endpoint answers', async () => {
  const response = await app.request('https://example.test/api/health')
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ ok: true })
})

test('valid lead is stored as a JSON file in leads/YYYY/MM via the GitHub Contents API', async () => {
  const calls = mockGitHub(201)
  const message = 'Hallo & Grüße – Ümlaute sorgen für Spaß.'
  const response = await post('/api/leads', validLead({ message }))
  expect(response.status).toBe(201)
  expect(await response.json()).toEqual({ ok: true })
  expect(response.headers.get('Access-Control-Allow-Origin')).toBe(ORIGIN)

  expect(calls).toHaveLength(1)
  const call = calls[0]
  expect(call.url).toMatch(
    /^https:\/\/api\.github\.com\/repos\/baastighgminecraft-ship-it\/familien-coaching-leads\/contents\/leads\/\d{4}\/\d{2}\/[0-9T-]+-[0-9a-f]{8}\.json$/,
  )
  expect(call.init.method).toBe('PUT')
  const sentHeaders = new Headers(call.init.headers)
  expect(sentHeaders.get('Authorization')).toBe('Bearer test-token')
  expect(sentHeaders.get('X-GitHub-Api-Version')).toBe('2022-11-28')
  expect(sentHeaders.get('User-Agent')).toBe('herzfaden-leads-worker')

  const body = JSON.parse(String(call.init.body)) as { message: string; content: string; branch: string }
  expect(body.branch).toBe('main')
  expect(body.message).toBeString()
  const lead = JSON.parse(decodeBase64(body.content)) as Record<string, unknown>
  expect(lead.name).toBe('Lena Muster')
  expect(lead.email).toBe('lena@example.de')
  expect(lead.phone).toBe('0151 23456789')
  expect(lead.topic).toBe('Erstgespräch')
  expect(lead.message).toBe(message)
  expect(lead.locale).toBe('de')
  expect(lead.source).toBe('website')
  expect(lead.id).toBeString()
  expect(lead.receivedAt).toBeString()
})

test('honeypot and too-fast submissions are acknowledged but never stored', async () => {
  const calls = mockGitHub(201)
  const bot = await post('/api/leads', validLead({ website: 'https://spam.example' }))
  expect(bot.status).toBe(201)
  expect(await bot.json()).toEqual({ ok: true })
  const fast = await post('/api/leads', validLead({ elapsedMs: 300 }))
  expect(fast.status).toBe(201)
  expect(await fast.json()).toEqual({ ok: true })
  expect(calls).toHaveLength(0)
})

test('required fields are validated with specific error codes', async () => {
  const calls = mockGitHub(201)
  const missingName = await post('/api/leads', validLead({ name: '   ' }))
  expect(missingName.status).toBe(400)
  expect((await missingName.json()).code).toBe('invalid_name')

  const badEmail = await post('/api/leads', validLead({ email: 'not-an-email' }))
  expect(badEmail.status).toBe(400)
  expect((await badEmail.json()).code).toBe('invalid_email')

  const longEmail = await post('/api/leads', validLead({ email: `a@${'b'.repeat(260)}.de` }))
  expect(longEmail.status).toBe(400)
  expect((await longEmail.json()).code).toBe('invalid_email')

  const longMessage = await post('/api/leads', validLead({ message: 'x'.repeat(1001) }))
  expect(longMessage.status).toBe(400)
  expect((await longMessage.json()).code).toBe('invalid_message')

  expect(calls).toHaveLength(0)
})

test('cross-origin requests are limited to the allowlist and carry CORS headers', async () => {
  const calls = mockGitHub(201)
  const blocked = await post('/api/leads', validLead(), { origin: 'https://evil.example' })
  expect(blocked.status).toBe(403)
  expect((await blocked.json()).code).toBe('forbidden_origin')
  expect(blocked.headers.get('Access-Control-Allow-Origin')).toBeNull()
  expect(calls).toHaveLength(0)

  const allowed = await post('/api/leads', validLead(), { origin: ORIGIN })
  expect(allowed.status).toBe(201)
  expect(allowed.headers.get('Access-Control-Allow-Origin')).toBe(ORIGIN)
  expect(allowed.headers.get('Vary')).toContain('Origin')

  const preflight = await app.request(
    'https://example.test/api/leads',
    { method: 'OPTIONS', headers: { Origin: ORIGIN, 'Access-Control-Request-Method': 'POST' } },
    makeEnv(),
  )
  expect(preflight.status).toBe(204)
  expect(preflight.headers.get('Access-Control-Allow-Origin')).toBe(ORIGIN)
  expect(preflight.headers.get('Access-Control-Allow-Headers')).toContain('Content-Type')

  // Same-origin calls (the app served by the Worker itself) are allowed even
  // when that origin is not in ALLOWED_ORIGINS.
  const sameOriginOrigin = 'https://herzfaden-api.freebuff.site'
  const sameOrigin = await app.request(
    `${sameOriginOrigin}/api/leads`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: sameOriginOrigin, 'CF-Connecting-IP': nextIp() },
      body: JSON.stringify(validLead()),
    },
    makeEnv(),
  )
  expect(sameOrigin.status).toBe(201)
  expect(sameOrigin.headers.get('Access-Control-Allow-Origin')).toBe(sameOriginOrigin)
})

test('missing storage configuration and GitHub failures return clear errors', async () => {
  const calls = mockGitHub(201)
  const unavailable = await post('/api/leads', validLead(), { env: makeEnv({ GITHUB_TOKEN: undefined }) })
  expect(unavailable.status).toBe(503)
  expect((await unavailable.json()).code).toBe('storage_unavailable')
  expect(calls).toHaveLength(0)

  mockGitHub(422)
  const failed = await post('/api/leads', validLead())
  expect(failed.status).toBe(502)
  const failedBody = await failed.json()
  expect(failedBody.code).toBe('storage_failed')
  expect(failedBody.error).toBeString()

  globalThis.fetch = (async () => {
    throw new Error('network down')
  }) as unknown as typeof fetch
  const offline = await post('/api/leads', validLead())
  expect(offline.status).toBe(502)
  expect((await offline.json()).code).toBe('storage_failed')
})

test('more than five requests from one address within ten minutes are rate limited', async () => {
  mockGitHub(201)
  const ip = '198.51.100.77'
  for (let i = 0; i < 5; i += 1) {
    const ok = await post('/api/leads', validLead(), { ip })
    expect(ok.status).toBe(201)
  }
  const blocked = await post('/api/leads', validLead(), { ip })
  expect(blocked.status).toBe(429)
  const body = await blocked.json()
  expect(body.code).toBe('rate_limited')
  expect(body.error).toBeString()
  expect(blocked.headers.get('Retry-After')).toBe('600')
})
