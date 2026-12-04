import type { IncomingMessage, ServerResponse } from 'node:http'
import { createClient } from '@supabase/supabase-js'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { resolve } from 'node:path'

// OpenAI-compatible endpoint. Defaults to Google's Gemini compatibility layer;
// override with AI_GATEWAY_BASE_URL to use Vercel's gateway or anything else
// that speaks /chat/completions. Keep in step with api/_lib/aiGuard.js.
const DEFAULT_AI_GATEWAY_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/openai'
const NOTION_API_BASE_URL = 'https://api.notion.com/v1'
const DEFAULT_NOTION_VERSION = '2022-06-28'
const MAX_EMAIL_LENGTH = 254
const INVITE_RATE_LIMIT_WINDOW_MS = 60_000
const INVITE_RATE_LIMIT_MAX = 10
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
let loadedEnv: Record<string, string> = {}
const inviteRateLimits = new Map<string, { count: number; resetAt: number }>()

type JsonBody = Record<string, unknown>
type DevAiHandler = (req: IncomingMessage, res: ServerResponse) => Promise<void>

function getGatewayKey(): string {
  const usingGemini = getGatewayBaseUrl().includes('generativelanguage.googleapis.com')
  // Keep this provider-aware order in step with api/_lib/aiGuard.js. Local
  // development used to prefer an old OpenRouter key even after the base URL
  // had changed to Gemini, which Gemini correctly rejected as invalid.
  const genericGatewayKey = getEnvValue('AI_GATEWAY_API_KEY', 'VITE_AI_GATEWAY_API_KEY')
  const geminiKey = getEnvValue('GEMINI_API_KEY', 'GOOGLE_API_KEY')
  const key = usingGemini
    ? geminiKey || (/^sk-or-/i.test(genericGatewayKey) ? '' : genericGatewayKey)
    : genericGatewayKey || geminiKey
  if (!key || key.trim() === '') {
    throw new Error(usingGemini
      ? 'Gemini is not configured. Add a valid GEMINI_API_KEY; an OpenRouter key cannot be used with Gemini.'
      : 'AI is not configured. Add AI_GATEWAY_API_KEY to your local .env or Vercel Project Settings.')
  }
  return key.trim()
}

function getGatewayBaseUrl(): string {
  const base = getEnvValue('AI_GATEWAY_BASE_URL', 'VITE_AI_GATEWAY_BASE_URL') || DEFAULT_AI_GATEWAY_BASE_URL
  return base.replace(/\/+$/, '')
}

function getSupabaseServiceRoleKey(): string {
  return getEnvValue('SUPABASE_SERVICE_ROLE_KEY', 'SUPABASE_SERVICE_KEY')
}

function getEnvValue(...names: string[]): string {
  for (const name of names) {
    const value = process.env[name] || loadedEnv[name]
    if (value && value.trim() !== '') return stripWrappingQuotes(value.trim())
  }
  return ''
}

function stripWrappingQuotes(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim()
  }
  return value
}

function getBearerToken(req: IncomingMessage): string {
  const header = req.headers.authorization || ''
  const match = /^Bearer\s+(.+)$/i.exec(Array.isArray(header) ? header[0] : header)
  return match?.[1]?.trim() || ''
}

function isValidEmail(email: string): boolean {
  return email.length <= MAX_EMAIL_LENGTH && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function escapeHtml(value: unknown): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getRequestBaseUrl(req: IncomingMessage): string {
  const configured = getEnvValue('INVITE_SITE_URL', 'VITE_SITE_URL', 'SITE_URL')
  if (configured && /^https?:\/\//i.test(configured)) return configured.replace(/\/+$/, '')

  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:5173'
  const proto = req.headers['x-forwarded-proto'] || 'http'
  const cleanHost = Array.isArray(host) ? host[0] : host
  const cleanProto = Array.isArray(proto) ? proto[0] : proto
  return `${cleanProto}://${cleanHost}`.replace(/\/+$/, '')
}

function checkInviteRateLimit(key: string): number | null {
  const now = Date.now()
  const current = inviteRateLimits.get(key)
  if (!current || now > current.resetAt) {
    inviteRateLimits.set(key, { count: 1, resetAt: now + INVITE_RATE_LIMIT_WINDOW_MS })
    return null
  }

  current.count += 1
  if (current.count > INVITE_RATE_LIMIT_MAX) {
    return Math.max(1, Math.ceil((current.resetAt - now) / 1000))
  }

  return null
}

// ── AI route guard (mirrors api/_lib/aiGuard.js so dev === prod behavior) ──
const AI_RATE_LIMIT_WINDOW_MS = 60_000
/* Must stay in step with RATE_LIMITS in api/_lib/aiGuard.js, including the
   phase buckets: a Create turn is a plan call plus one body call per artifact
   plus a verify call, so a flat `text: 30` here would 429 after about three
   Smart turns in development while production allowed them. The two ends of
   this pair have drifted before, and the failure is always silent. */
const AI_RATE_LIMITS: Record<string, number> = {
  text: 30,
  plan: 12,
  body: 90,
  verify: 12,
  image: 10,
}
const AI_TOTAL_TEXT_LIMIT = 120
const AI_PHASE_BUCKETS = new Set(['plan', 'body', 'verify'])
const aiRateLimits = new Map<string, { count: number; resetAt: number }>()

type AiAccessResult =
  | { ok: true; userId: string }
  | { ok: false; status: number; message: string; retryAfter?: number }

/** Dev twin of api/_lib/aiGuard.js — keep the two in step. */
const DEFAULT_TEXT_MODEL_ALLOWLIST = [
  'gemini-3.7-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
]
// Matches GATEWAY_TIMEOUT_MS in api/ai/text.js and api/ai/stream.js.
const AI_GATEWAY_TIMEOUT_MS = 55_000

function textModelAllowlist(): string[] {
  const configured = getEnvValue('AI_GATEWAY_TEXT_MODELS')
  const list = configured
    ? configured.split(',').map((m) => m.trim()).filter(Boolean)
    : DEFAULT_TEXT_MODEL_ALLOWLIST
  const fallback = getEnvValue('AI_GATEWAY_TEXT_MODEL', 'VITE_AI_GATEWAY_TEXT_MODEL')
  return fallback && !list.includes(fallback) ? [...list, fallback] : list
}

function getServerAiModel(kind: 'text' | 'image', requested?: string): string {
  if (kind === 'image') {
    return getEnvValue('AI_GATEWAY_IMAGE_MODEL', 'VITE_AI_GATEWAY_IMAGE_MODEL') || 'gemini-3.1-flash-image'
  }
  const fallback = getEnvValue('AI_GATEWAY_TEXT_MODEL', 'VITE_AI_GATEWAY_TEXT_MODEL') || 'gemini-3.7-flash'
  if (!requested?.trim()) return fallback
  return textModelAllowlist().includes(requested.trim()) ? requested.trim() : fallback
}

/**
 * Whether this dev server should serve /api/ai/* without a Supabase session.
 *
 * Off unless VITE_AI_ALLOW_ANONYMOUS=true. This plugin only ever runs under
 * `vite dev`, so the flag cannot reach a deployed build — production keeps
 * requireAiAccess in api/_lib/aiGuard.js unchanged, and that is the one place
 * this bypass must never be copied to: those routes proxy a paid Gemini key.
 *
 * Note this is the ONE place the dev twin is allowed to diverge from its
 * production counterpart, so the "keep the two in step" rule above does not
 * apply to it.
 */
function allowAnonymousDevAi(): boolean {
  return getEnvValue('VITE_AI_ALLOW_ANONYMOUS', 'AI_ALLOW_ANONYMOUS') === 'true'
}

async function requireDevAiAccess(req: IncomingMessage, kind: 'text' | 'image'): Promise<AiAccessResult> {
  const anonymous = allowAnonymousDevAi()
  const token = getBearerToken(req)
  if (!token && !anonymous) {
    return { ok: false, status: 401, message: 'Sign in to use AI features.' }
  }

  let userId: string
  if (anonymous) {
    /* Skip verification outright rather than merely tolerating a missing
       token. A token left in localStorage from before the Supabase project was
       restricted still gets sent, and auth.getUser() fails for a STALE token
       exactly as it does for none — so checking first would 401 the very case
       this flag exists to unblock.

       Every anonymous caller shares one identity, which means the buckets
       below still apply; they are the only spend ceiling left once the
       per-user check is gone. */
    userId = 'anonymous-dev'
  } else {
    const url = getEnvValue('SUPABASE_URL', 'VITE_SUPABASE_URL')
    const key = getEnvValue('SUPABASE_ANON_KEY', 'SUPABASE_PUBLISHABLE_KEY', 'VITE_SUPABASE_ANON_KEY', 'VITE_SUPABASE_PUBLISHABLE_KEY')
    if (!url || !key) {
      return { ok: false, status: 500, message: 'Supabase environment is missing SUPABASE_URL and SUPABASE_ANON_KEY.' }
    }

    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
    const { data, error } = await supabase.auth.getUser(token)
    if (error || !data?.user) {
      return { ok: false, status: 401, message: 'Your session expired. Sign in again to use AI features.' }
    }
    userId = data.user.id
  }

  const now = Date.now()

  const hit = (bucketKey: string, limit: number): number => {
    const current = aiRateLimits.get(bucketKey)
    if (!current || now >= current.resetAt) {
      aiRateLimits.set(bucketKey, { count: 1, resetAt: now + AI_RATE_LIMIT_WINDOW_MS })
      // A bucket of 0 means disabled, including its first request — matches
      // hitBucket in api/_lib/aiGuard.js.
      return limit >= 1 ? 0 : Math.ceil(AI_RATE_LIMIT_WINDOW_MS / 1000)
    }
    current.count += 1
    if (current.count > limit) return Math.max(1, Math.ceil((current.resetAt - now) / 1000))
    return 0
  }

  if (kind === 'image') {
    const retryAfter = hit(`${userId}:image`, AI_RATE_LIMITS.image)
    if (retryAfter) {
      return { ok: false, status: 429, message: `Too many image requests. Try again in ${retryAfter} seconds.`, retryAfter }
    }
    return { ok: true, userId }
  }

  // Phase rides on a header so this runs before the body is parsed; an absent
  // or unrecognised value falls back to the strictest bucket.
  const claimed = String(req.headers['x-ai-phase'] ?? '').toLowerCase()
  const bucket = AI_PHASE_BUCKETS.has(claimed) ? claimed : 'text'

  const totalRetry = hit(`${userId}:total`, AI_TOTAL_TEXT_LIMIT)
  if (totalRetry) {
    return { ok: false, status: 429, message: `You have hit this minute's AI limit. Try again in ${totalRetry} seconds.`, retryAfter: totalRetry }
  }

  const retryAfter = hit(`${userId}:${bucket}`, AI_RATE_LIMITS[bucket])
  if (retryAfter) {
    return {
      ok: false,
      status: 429,
      message: bucket === 'body'
        ? `That turn needed more writing than one minute allows. What was already made is on your canvas — try again in ${retryAfter} seconds, or lower the effort.`
        : `Too many AI requests. Try again in ${retryAfter} seconds.`,
      retryAfter,
    }
  }

  return { ok: true, userId }
}

async function guardDevAiRoute(req: IncomingMessage, res: ServerResponse, kind: 'text' | 'image'): Promise<boolean> {
  const access = await requireDevAiAccess(req, kind)
  if (!access.ok) {
    if (access.retryAfter) res.setHeader('Retry-After', String(access.retryAfter))
    sendError(res, access.status, access.message)
    return false
  }
  return true
}

async function readJsonBody(req: IncomingMessage): Promise<JsonBody> {
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }

  const raw = Buffer.concat(chunks).toString('utf8')
  if (!raw) return {}

  const parsed = JSON.parse(raw)
  return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as JsonBody : {}
}

function getBodyString(body: JsonBody, key: string): string {
  const value = body[key]
  return typeof value === 'string' ? value.trim() : ''
}

function sendJson(res: ServerResponse, status: number, payload: JsonBody): void {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

function sendError(res: ServerResponse, status: number, error: unknown): void {
  sendJson(res, status, {
    error: error instanceof Error ? error.message : String(error),
  })
}

function buildNotionHeaders(accessToken: string, notionVersion?: string): Record<string, string> {
  return {
    Authorization: `Bearer ${accessToken}`,
    'Notion-Version': notionVersion || DEFAULT_NOTION_VERSION,
    'Content-Type': 'application/json',
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function recordValue(source: unknown, key: string): Record<string, unknown> | null {
  if (!isRecord(source)) return null
  const value = source[key]
  return isRecord(value) ? value : null
}

function arrayValue(source: unknown, key: string): unknown[] {
  if (!isRecord(source)) return []
  const value = source[key]
  return Array.isArray(value) ? value : []
}

function stringValue(source: unknown, key: string): string {
  if (!isRecord(source)) return ''
  const value = source[key]
  return typeof value === 'string' ? value.trim() : ''
}

function firstChoiceMessage(data: unknown): Record<string, unknown> | null {
  const choice = arrayValue(data, 'choices').find(isRecord)
  return recordValue(choice, 'message')
}

/** Keep development text extraction aligned with api/ai/text.js. */
function visibleGatewayText(value: unknown, depth = 0): string {
  if (depth > 4 || value == null) return ''
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map((part) => visibleGatewayText(part, depth + 1)).join('')
  if (!isRecord(value)) return ''

  const text = value.text
  if (typeof text === 'string') return text
  if (text && typeof text === 'object') return visibleGatewayText(text, depth + 1)
  if (typeof value.value === 'string') return value.value
  const content = value.content
  if (typeof content === 'string' || Array.isArray(content) || (content && typeof content === 'object')) return visibleGatewayText(content, depth + 1)
  if (Array.isArray(value.parts)) return visibleGatewayText(value.parts, depth + 1)
  if (value.delta && typeof value.delta === 'object') return visibleGatewayText(value.delta, depth + 1)
  if (typeof value.output_text === 'string') return value.output_text
  return ''
}

/** Dev twin of extractFinishReason in api/ai/text.js — keep the two in step. */
function extractDevFinishReason(data: unknown): string | null {
  const root = data as {
    choices?: { finish_reason?: unknown; finishReason?: unknown }[]
    candidates?: { finishReason?: unknown }[]
  } | null
  const choice = root?.choices?.[0]
  const reason = choice?.finish_reason ?? choice?.finishReason ?? root?.candidates?.[0]?.finishReason
  return typeof reason === 'string' && reason ? reason : null
}

/** Keep in step with extractGatewayText in api/ai/text.js, including `preserveWhitespace`. */
function extractTextContent(data: unknown, preserveWhitespace = false): string {
  const choice = arrayValue(data, 'choices').find(isRecord)
  const message = recordValue(choice, 'message')
  const candidates = [
    message?.content,
    message?.output_text,
    choice?.text,
    isRecord(data) ? data.output_text : undefined,
    isRecord(data) ? data.text : undefined,
    isRecord(data) ? data.output : undefined,
    recordValue(arrayValue(data, 'candidates').find(isRecord), 'content')?.parts,
  ]
  for (const candidate of candidates) {
    const output = visibleGatewayText(candidate)
    if (output.trim()) return preserveWhitespace ? output : output.trim()
  }
  return ''
}

function extractStreamText(data: unknown): string {
  const choice = arrayValue(data, 'choices').find(isRecord)
  const delta = recordValue(choice, 'delta')
  /* NOT stringValue(): that trims, and a stream delta's edge whitespace is the
     space between two words. Trimming every chunk glued the answer together at
     each chunk boundary — "Manywritersmake", "1.Students". api/ai/stream.js
     has always written the raw delta. */
  const content = delta?.content
  return typeof content === 'string' ? content : ''
}

function extractImageUrl(data: unknown): string | null {
  const image = arrayValue(data, 'data').find(isRecord)
  const base64Image = stringValue(image, 'b64_json')
  if (base64Image) return `data:image/png;base64,${base64Image}`

  const imageUrl = stringValue(image, 'url')
  if (imageUrl) return imageUrl

  const message = firstChoiceMessage(data)
  const chatImage = arrayValue(message, 'images').find(isRecord)
  const chatImageUrl = stringValue(recordValue(chatImage, 'image_url'), 'url')
  if (chatImageUrl) return chatImageUrl

  const content = message?.content
  if (Array.isArray(content)) {
    for (const item of content) {
      const nestedImageUrl = stringValue(recordValue(item, 'image_url'), 'url')
      if (nestedImageUrl) return nestedImageUrl
    }
  }

  return null
}

function joinNotionRichText(value: unknown): string {
  if (!Array.isArray(value)) return ''
  return value.map((item) => stringValue(item, 'plain_text') || stringValue(recordValue(item, 'text'), 'content')).join('').trim()
}

function getNotionPageTitle(properties: unknown): string {
  if (!isRecord(properties)) return 'Untitled page'
  for (const prop of Object.values(properties)) {
    if (isRecord(prop) && prop.type === 'title') {
      return joinNotionRichText(prop.title) || 'Untitled page'
    }
  }
  return 'Untitled page'
}

function normalizeNotionSearchItem(item: unknown): JsonBody | null {
  if (!isRecord(item)) return null
  const id = stringValue(item, 'id')
  if (!id) return null

  if (item.object === 'database') {
    return {
      id,
      kind: 'database',
      title: joinNotionRichText(item.title) || 'Untitled database',
      url: stringValue(item, 'url') || null,
      lastEditedTime: stringValue(item, 'last_edited_time') || null,
    }
  }

  if (item.object === 'page') {
    return {
      id,
      kind: 'page',
      title: getNotionPageTitle(item.properties),
      url: stringValue(item, 'url') || null,
      lastEditedTime: stringValue(item, 'last_edited_time') || null,
    }
  }

  return null
}

async function callGateway(path: string, payload: JsonBody): Promise<unknown> {
  const response = await fetch(`${getGatewayBaseUrl()}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getGatewayKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(AI_GATEWAY_TIMEOUT_MS),
  })

  const text = await response.text()
  const data: unknown = text ? JSON.parse(text) : {}
  if (!response.ok) {
    const gatewayError = recordValue(data, 'error')
    const message = stringValue(gatewayError, 'message') || stringValue(data, 'message') || text || `AI Gateway request failed with HTTP ${response.status}`
    const error = new Error(message) as Error & { status?: number }
    error.status = response.status
    throw error
  }
  return data
}

async function readNotionResponse(response: Response): Promise<unknown> {
  const text = await response.text()
  const data: unknown = text ? JSON.parse(text) : {}
  if (!response.ok) {
    throw new Error(stringValue(data, 'message') || text || `Notion API failed with HTTP ${response.status}`)
  }
  return data
}

async function fetchNotionBlockChildren(id: string, headers: Record<string, string>, depth = 0): Promise<unknown[]> {
  const all: unknown[] = []
  let cursor = ''

  do {
    const url =
      `${NOTION_API_BASE_URL}/blocks/${encodeURIComponent(id)}/children?page_size=100` +
      (cursor ? `&start_cursor=${encodeURIComponent(cursor)}` : '')
    const data = await readNotionResponse(await fetch(url, { method: 'GET', headers }))
    for (const rawBlock of arrayValue(data, 'results')) {
      if (!isRecord(rawBlock)) {
        all.push(rawBlock)
        continue
      }

      const block: Record<string, unknown> = { ...rawBlock }
      if (block.has_children === true && typeof block.id === 'string' && depth < 8) {
        try {
          block.children = await fetchNotionBlockChildren(block.id, headers, depth + 1)
        } catch (error) {
          block.children_fetch_error = error instanceof Error ? error.message : String(error)
        }
      }
      all.push(block)
    }
    cursor = isRecord(data) && data.has_more ? stringValue(data, 'next_cursor') : ''
  } while (cursor)

  return all
}

async function fetchNotionPageBlocks(id: string, headers: Record<string, string>): Promise<unknown[]> {
  return fetchNotionBlockChildren(id, headers, 0)
}

async function queryNotionDatabaseRows(id: string, headers: Record<string, string>): Promise<unknown[]> {
  const all: unknown[] = []
  let cursor = ''

  do {
    const data = await readNotionResponse(await fetch(`${NOTION_API_BASE_URL}/databases/${encodeURIComponent(id)}/query`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        page_size: 100,
        ...(cursor ? { start_cursor: cursor } : {}),
      }),
    }))
    all.push(...arrayValue(data, 'results'))
    cursor = isRecord(data) && data.has_more ? stringValue(data, 'next_cursor') : ''
  } while (cursor)

  return all
}

async function queryNotionDatabaseRowsWithBlocks(id: string, headers: Record<string, string>): Promise<unknown[]> {
  const pages = await queryNotionDatabaseRows(id, headers)
  const hydrated: unknown[] = []

  for (const page of pages) {
    if (!isRecord(page) || typeof page.id !== 'string') {
      hydrated.push(page)
      continue
    }

    try {
      hydrated.push({
        ...page,
        children: await fetchNotionBlockChildren(page.id, headers, 0),
      })
    } catch (error) {
      hydrated.push({
        ...page,
        children: [],
        children_fetch_error: error instanceof Error ? error.message : String(error),
      })
    }
  }

  return hydrated
}

async function handleDevNotionSearch(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendError(res, 405, 'Method not allowed')
    return
  }

  const body = await readJsonBody(req)
  const accessToken = getBodyString(body, 'accessToken')
  if (!accessToken) {
    sendError(res, 401, 'Connect Notion before importing workspace content.')
    return
  }

  const query = getBodyString(body, 'query')
  const notionVersion = getBodyString(body, 'notionVersion')
  const data = await readNotionResponse(await fetch(`${NOTION_API_BASE_URL}/search`, {
    method: 'POST',
    headers: buildNotionHeaders(accessToken, notionVersion),
    body: JSON.stringify({
      page_size: 25,
      ...(query ? { query } : {}),
      sort: {
        direction: 'descending',
        timestamp: 'last_edited_time',
      },
    }),
  }))

  sendJson(res, 200, {
    items: arrayValue(data, 'results').map(normalizeNotionSearchItem).filter(isRecord),
    hasMore: Boolean(isRecord(data) && data.has_more),
    nextCursor: stringValue(data, 'next_cursor') || null,
  })
}

async function fetchNotionPage(id: string, headers: Record<string, string>): Promise<unknown> {
  const url = `${NOTION_API_BASE_URL}/pages/${encodeURIComponent(id)}`
  return await readNotionResponse(await fetch(url, { method: 'GET', headers }))
}

async function handleDevNotionFetch(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendError(res, 405, 'Method not allowed')
    return
  }

  const body = await readJsonBody(req)
  const accessToken = getBodyString(body, 'accessToken')
  const id = getBodyString(body, 'id')
  const kind = getBodyString(body, 'kind') === 'database' ? 'database' : 'page'
  const notionVersion = getBodyString(body, 'notionVersion')

  if (!accessToken) {
    sendError(res, 401, 'Connect Notion before importing workspace content.')
    return
  }
  if (!id) {
    sendError(res, 400, 'Missing Notion page or database id.')
    return
  }

  const headers = buildNotionHeaders(accessToken, notionVersion)
  let results: unknown[] = []
  let page: unknown = undefined

  if (kind === 'database') {
    results = await queryNotionDatabaseRowsWithBlocks(id, headers)
  } else {
    results = await fetchNotionPageBlocks(id, headers)
    try {
      page = await fetchNotionPage(id, headers)
    } catch (e) {
      console.error('[Notion] Failed to fetch page metadata:', e)
    }
  }

  sendJson(res, 200, { kind, results, page })
}

async function sendDevInviteEmail(options: {
  supabaseUrl?: string
  to: string
  acceptUrl: string
  workspaceName: string
  inviterName: string
  role: string
}): Promise<unknown> {
  const resendKey = getEnvValue('RESEND_API_KEY')
  if (!resendKey) {
    throw new Error('Email delivery is not configured. Add RESEND_API_KEY to your local environment or Vercel Project Settings.')
  }

  const from = getEnvValue('INVITE_FROM_EMAIL', 'RESEND_FROM_EMAIL') || 'Infonote <onboarding@resend.dev>'
  const safeWorkspace = escapeHtml(options.workspaceName)
  const safeInviter = escapeHtml(options.inviterName)
  const safeRole = escapeHtml(options.role)
  const safeUrl = escapeHtml(options.acceptUrl)

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: options.to,
      subject: `${options.inviterName} invited you to ${options.workspaceName}`,
      text:
        `${options.inviterName} invited you to join "${options.workspaceName}" as ${options.role}.\n\n` +
        `Accept the invitation: ${options.acceptUrl}\n\n` +
        'If this was not expected, you can ignore this email.',
      html: `
        <div style="font-family:Inter,Arial,sans-serif;line-height:1.55;color:#111827">
          <h1 style="margin:0 0 12px;font-size:22px">You have been invited to Infonote</h1>
          <p style="margin:0 0 14px">${safeInviter} invited you to collaborate on <strong>${safeWorkspace}</strong> as <strong>${safeRole}</strong>.</p>
          <p style="margin:24px 0">
            <a href="${safeUrl}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:700">Accept invitation</a>
          </p>
          <p style="margin:0;color:#6b7280;font-size:13px">If the button does not work, open this link:<br>${safeUrl}</p>
        </div>
      `,
    }),
  })

  const text = await response.text()
  const data: unknown = text ? JSON.parse(text) : {}
  if (!response.ok) {
    throw new Error(stringValue(data, 'message') || stringValue(data, 'error') || text || `Resend failed with HTTP ${response.status}`)
  }
  return data
}

async function sendDevSupabaseInviteEmail(options: {
  supabaseUrl: string
  to: string
  acceptUrl: string
  workspaceName: string
  inviterName: string
  role: string
}): Promise<unknown> {
  const serviceRoleKey = getSupabaseServiceRoleKey()
  if (!serviceRoleKey) {
    throw new Error('Supabase email fallback is not configured. Add SUPABASE_SERVICE_ROLE_KEY server-side to enable Auth invite fallback.')
  }

  const admin = createClient(options.supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await admin.auth.admin.inviteUserByEmail(options.to, {
    redirectTo: options.acceptUrl,
    data: {
      workspace_invite_url: options.acceptUrl,
      workspace_name: options.workspaceName,
      invited_by: options.inviterName,
      workspace_role: options.role,
    },
  })

  if (error) throw error
  return data
}

async function deliverDevInviteEmail(options: {
  supabaseUrl: string
  to: string
  acceptUrl: string
  workspaceName: string
  inviterName: string
  role: string
}): Promise<{
  ok: boolean
  provider: 'resend' | 'supabase-auth' | null
  id: string | null
  error: string | null
}> {
  const failures: string[] = []

  try {
    const data = await sendDevInviteEmail(options)
    return {
      ok: true,
      provider: 'resend',
      id: isRecord(data) ? stringValue(data, 'id') || null : null,
      error: null,
    }
  } catch (error) {
    failures.push(`Resend: ${error instanceof Error ? error.message : String(error)}`)
  }

  try {
    const data = await sendDevSupabaseInviteEmail(options)
    return {
      ok: true,
      provider: 'supabase-auth',
      id: isRecord(data) ? stringValue(recordValue(data, 'user'), 'id') || null : null,
      error: null,
    }
  } catch (error) {
    failures.push(`Supabase Auth fallback: ${error instanceof Error ? error.message : String(error)}`)
  }

  return {
    ok: false,
    provider: null,
    id: null,
    error: failures.join(' | '),
  }
}

function buildDevInviteHealth(): JsonBody {
  const hasResendApiKey = Boolean(getEnvValue('RESEND_API_KEY'))
  const hasInviteFromEmail = Boolean(getEnvValue('INVITE_FROM_EMAIL', 'RESEND_FROM_EMAIL'))
  const hasSupabaseServiceRoleFallback = Boolean(getSupabaseServiceRoleKey())
  const hasInviteSiteUrl = Boolean(getEnvValue('INVITE_SITE_URL', 'VITE_SITE_URL', 'SITE_URL'))
  const resendConfigured = hasResendApiKey && hasInviteFromEmail
  const emailDeliveryConfigured = resendConfigured || hasSupabaseServiceRoleFallback
  const recommendations: string[] = []

  if (!hasResendApiKey) recommendations.push('Add RESEND_API_KEY in Vercel Project Settings.')
  if (!hasInviteFromEmail) recommendations.push('Add INVITE_FROM_EMAIL using a verified Resend sender/domain.')
  if (!hasInviteSiteUrl) recommendations.push('Add INVITE_SITE_URL=https://chnkit.com so email accept links use the production domain.')
  if (!hasSupabaseServiceRoleFallback) recommendations.push('Optional: add server-only SUPABASE_SERVICE_ROLE_KEY to enable Supabase Auth email fallback.')

  return {
    ok: emailDeliveryConfigured && hasInviteSiteUrl,
    resendConfigured,
    supabaseAuthFallbackConfigured: hasSupabaseServiceRoleFallback,
    inviteSiteUrlConfigured: hasInviteSiteUrl,
    emailDeliveryConfigured,
    recommendations,
  }
}

async function handleDevWorkspaceInviteHealth(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'GET') {
    sendError(res, 405, 'Method not allowed')
    return
  }

  const token = getBearerToken(req)
  if (!token) {
    sendError(res, 401, 'You must be signed in to check invite email configuration.')
    return
  }

  const supabaseUrl = getEnvValue('SUPABASE_URL', 'VITE_SUPABASE_URL')
  const supabaseKey = getEnvValue('SUPABASE_ANON_KEY', 'SUPABASE_PUBLISHABLE_KEY', 'VITE_SUPABASE_ANON_KEY', 'VITE_SUPABASE_PUBLISHABLE_KEY')
  if (!supabaseUrl || !supabaseKey) {
    sendError(res, 500, 'Supabase server environment is missing SUPABASE_URL and SUPABASE_ANON_KEY.')
    return
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await supabase.auth.getUser(token)
  if (error || !data.user) {
    sendError(res, 401, 'Your session expired. Sign in again before checking invite email configuration.')
    return
  }

  sendJson(res, 200, buildDevInviteHealth())
}

async function handleDevWorkspaceInvite(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendError(res, 405, 'Method not allowed')
    return
  }

  const token = getBearerToken(req)
  if (!token) {
    sendError(res, 401, 'You must be signed in to invite collaborators.')
    return
  }

  const body = await readJsonBody(req)
  const workspaceId = getBodyString(body, 'workspaceId')
  const email = getBodyString(body, 'email').toLowerCase()
  const role = getBodyString(body, 'role') === 'viewer' ? 'viewer' : 'editor'

  if (!workspaceId) {
    sendError(res, 400, 'No active workspace selected.')
    return
  }
  if (!UUID_RE.test(workspaceId)) {
    sendError(res, 400, 'Invalid workspace id.')
    return
  }
  if (!email || !isValidEmail(email)) {
    sendError(res, 400, 'Enter a valid email address.')
    return
  }

  const supabaseUrl = getEnvValue('SUPABASE_URL', 'VITE_SUPABASE_URL')
  const supabaseKey = getEnvValue('SUPABASE_ANON_KEY', 'SUPABASE_PUBLISHABLE_KEY', 'VITE_SUPABASE_ANON_KEY', 'VITE_SUPABASE_PUBLISHABLE_KEY')
  if (!supabaseUrl || !supabaseKey) {
    sendError(res, 500, 'Supabase server environment is missing SUPABASE_URL and SUPABASE_ANON_KEY.')
    return
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data: userData, error: userError } = await supabase.auth.getUser(token)
  if (userError || !userData.user) {
    sendError(res, 401, 'Your session expired. Sign in again before inviting collaborators.')
    return
  }

  const retryAfterSeconds = checkInviteRateLimit(`${userData.user.id}:${workspaceId}`)
  if (retryAfterSeconds) {
    res.setHeader('Retry-After', String(retryAfterSeconds))
    sendError(res, 429, `Too many invitations. Try again in ${retryAfterSeconds} seconds.`)
    return
  }

  const { data: invite, error: inviteError } = await supabase.rpc('create_workspace_invitation', {
    _workspace_id: workspaceId,
    _email: email,
    _role: role,
  })
  if (inviteError) throw inviteError
  if (!isRecord(invite) || typeof invite.id !== 'string') {
    throw new Error('Invitation was created without a valid id.')
  }

  const { data: workspace } = await supabase
    .from('workspaces')
    .select('name')
    .eq('id', workspaceId)
    .maybeSingle()

  const workspaceName = isRecord(workspace) && typeof workspace.name === 'string' && workspace.name.trim()
    ? workspace.name.trim()
    : 'Infonote canvas'
  const inviterName =
    stringValue(userData.user.user_metadata, 'display_name') ||
    stringValue(userData.user.user_metadata, 'full_name') ||
    userData.user.email ||
    'An Infonote collaborator'
  const acceptUrl = `${getRequestBaseUrl(req)}/invite/${encodeURIComponent(invite.id)}`
  const delivery = await deliverDevInviteEmail({
    supabaseUrl,
    to: email,
    acceptUrl,
    workspaceName,
    inviterName,
    role,
  })

  sendJson(res, 200, {
    invitation: invite,
    workspaceName,
    acceptUrl,
    emailDelivery: delivery.ok ? 'sent' : 'failed',
    emailProvider: delivery.provider,
    emailError: delivery.error,
    emailId: delivery.id,
    emailFrom: getEnvValue('INVITE_FROM_EMAIL', 'RESEND_FROM_EMAIL') || null,
  })
}

// Build the chat messages array, prepending an optional caller-supplied system
// prompt. Free-form text callers pass a "system" string to control persona,
// formatting and adaptive length; structured (JSON) callers omit it so their
// strict "respond ONLY with JSON" instructions aren't diluted.
type ChatContent = string | Array<Record<string, unknown>>

function buildChatMessages(body: JsonBody, prompt: string): Array<{ role: string; content: ChatContent }> {
  const system = getBodyString(body, 'system')
  const messages: Array<{ role: string; content: ChatContent }> = []
  if (system) messages.push({ role: 'system', content: system })

  /* Prior turns as real messages rather than folded into `prompt`
     (ai-Plan.md §2.3 A2). Must stay in step with `buildMessages` in
     api/_lib/aiGuard.js — including the 16-turn cap and the same validation:
     these two have drifted before, and the failure mode is silent, working
     locally and dropping the history in production. */
  const history = body['history']
  if (Array.isArray(history)) {
    for (const turn of history.slice(-16)) {
      if (!turn || typeof turn !== 'object') continue
      const { role, content } = turn as { role?: unknown; content?: unknown }
      if (role !== 'user' && role !== 'assistant') continue
      if (typeof content !== 'string' || !content.trim()) continue
      messages.push({ role, content })
    }
  }

  // Images ride as data URLs in the OpenAI `image_url` shape; text-only calls
  // keep plain-string content so nothing changes for models that never see one.
  const raw = body['images']
  const images = Array.isArray(raw)
    ? raw.filter((url): url is string => typeof url === 'string' && url.startsWith('data:image/')).slice(0, 4)
    : []

  messages.push({
    role: 'user',
    content: images.length === 0
      ? prompt
      : [
          { type: 'text', text: prompt },
          ...images.map((url) => ({ type: 'image_url', image_url: { url } })),
        ],
  })
  return messages
}

// A generous ceiling so long answers aren't truncated. Actual length is steered
// by the system prompt (short for simple asks), not capped here. Callers may
// override via "maxTokens".
function getMaxTokens(body: JsonBody): number {
  const raw = body['maxTokens']
  const value = typeof raw === 'number' ? raw : 0
  if (value > 0 && value <= 8192) return Math.floor(value)
  return 4096
}

/**
 * The dev twins' upstream call.
 *
 * Imports api/_lib/aiUpstream.js instead of copying it — the pattern
 * handleDevGrounded already uses — so thinking control, per-model level
 * negotiation and model fallback are one implementation for localhost and
 * production. The import happens before any header is written, so a failure
 * here is an ordinary 500 rather than a destroyed stream.
 */
async function postDevChatCompletion(body: JsonBody, prompt: string, stream: boolean) {
  const upstream = await import('./api/_lib/aiUpstream.js')
  const primary = getServerAiModel('text', getBodyString(body, 'model'))
  const fallbacks = getEnvValue('AI_GATEWAY_FALLBACK_MODELS').split(',').map((m) => m.trim()).filter(Boolean)
  return upstream.postChatCompletion({
    baseUrl: getGatewayBaseUrl(),
    apiKey: getGatewayKey(),
    models: upstream.modelChain(primary, textModelAllowlist(), fallbacks),
    payload: {
      messages: buildChatMessages(body, prompt),
      temperature: upstream.normalizeTemperature(body['temperature']),
      ...(stream ? { stream: true } : {}),
    },
    maxTokens: getMaxTokens(body),
    thinking: upstream.normalizeThinking(body['thinking']),
    timeoutMs: AI_GATEWAY_TIMEOUT_MS,
  })
}

async function handleDevText(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendError(res, 405, 'Method not allowed')
    return
  }
  if (!(await guardDevAiRoute(req, res, 'text'))) return

  const body = await readJsonBody(req)
  const prompt = getBodyString(body, 'prompt')
  if (!prompt) {
    sendError(res, 400, 'Prompt is required.')
    return
  }

  const upstream = await postDevChatCompletion(body, prompt, false)
  if (!upstream.ok) {
    sendError(res, upstream.status, upstream.message)
    return
  }
  const model = upstream.model
  const raw = await upstream.response.text()
  const data: unknown = raw ? JSON.parse(raw) : {}

  const output = extractTextContent(data, body['preserveWhitespace'] === true)
  const finishReason = extractDevFinishReason(data)

  if (!output) {
    // Same two causes as api/ai/text.js — keep the pair in step.
    const truncated = /^(length|max_tokens)$/i.test(String(finishReason ?? '').trim())
    sendError(
      res,
      502,
      truncated
        ? 'The model used its whole token budget before writing an answer. Raise maxTokens or ask for less.'
        : 'The configured AI model produced an empty response. Choose a text-capable model and try again.',
    )
    return
  }

  res.setHeader('X-AI-Model', model)
  sendJson(res, 200, { text: output, finishReason })
}

async function handleDevImage(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendError(res, 405, 'Method not allowed')
    return
  }
  if (!(await guardDevAiRoute(req, res, 'image'))) return

  const body = await readJsonBody(req)
  const prompt = getBodyString(body, 'prompt')
  if (!prompt) {
    sendError(res, 400, 'Prompt is required.')
    return
  }

  const model = getServerAiModel('image')
  const isOpenRouter = getGatewayBaseUrl().includes('openrouter.ai')
  let data: unknown
  try {
    data = await callGateway(isOpenRouter ? '/images' : '/images/generations', {
      model,
      prompt,
      n: 1,
      ...(isOpenRouter ? { output_format: 'png' } : { response_format: 'b64_json' }),
    })
  } catch (error) {
    if (isOpenRouter) throw error
    data = await callGateway('/chat/completions', {
      model,
      messages: [{ role: 'user', content: prompt }],
    })
  }

  const imageUrl = extractImageUrl(data)
  if (!imageUrl) {
    sendError(res, 502, 'AI Gateway returned no image data.')
    return
  }

  sendJson(res, 200, { imageUrl })
}

async function handleDevStream(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendError(res, 405, 'Method not allowed')
    return
  }
  if (!(await guardDevAiRoute(req, res, 'text'))) return

  const body = await readJsonBody(req)
  const prompt = getBodyString(body, 'prompt')
  if (!prompt) {
    sendError(res, 400, 'Prompt is required.')
    return
  }

  const upstream = await postDevChatCompletion(body, prompt, true)
  if (!upstream.ok) {
    sendError(res, upstream.status, upstream.message)
    return
  }
  const gatewayRes = upstream.response
  const model = upstream.model
  if (!gatewayRes.body) {
    sendError(res, 502, 'AI Gateway stream request failed.')
    return
  }

  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-AI-Model': model,
  })

  // The answer has started; from here only a stall may end it early.
  // Matches api/ai/stream.js, including the 30s stall guard.
  upstream.release()

  const reader = gatewayRes.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let finishReason: string | null = null

  let stallTimer: ReturnType<typeof setTimeout> | undefined
  const armStallGuard = () => {
    clearTimeout(stallTimer)
    stallTimer = setTimeout(() => upstream.abort(), 30_000)
  }
  armStallGuard()

  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      armStallGuard()

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed.startsWith('data:')) continue
        const payload = trimmed.slice(5).trim()
        if (!payload || payload === '[DONE]') continue

        // One malformed frame is worth skipping, not throwing away an answer
        // that was streaming fine until now. Matches api/ai/stream.js.
        let parsed: unknown
        try {
          parsed = JSON.parse(payload)
        } catch {
          continue
        }

        const reason = (parsed as { choices?: Array<{ finish_reason?: unknown }> })?.choices?.[0]?.finish_reason
        if (typeof reason === 'string' && reason) finishReason = reason

        const text = extractStreamText(parsed)
        if (text) res.write(text)
      }
    }
  } catch {
    // Stalled or dropped mid-answer: say so, so the client can continue it.
    finishReason = finishReason ?? 'interrupted'
  } finally {
    clearTimeout(stallTimer)
  }

  /* Terminal trailer, so the client can tell "finished" from "hit the ceiling".
     Keep the marker in step with STREAM_TRAILER_MARK in api/_lib/aiGuard.js.

     Deliberately NOT a dynamic import of that module, tempting as it is for
     avoiding drift: this runs after `res.writeHead`, so anything that throws
     here can destroy the socket before the buffered answer flushes, and the
     client sees an empty response for a request that actually succeeded. One
     control character is worth duplicating to keep that impossible. */
  try {
    res.write(`\u001E${JSON.stringify({ finishReason })}`)
  } catch {
    // finishReason is simply unknown to the client; the answer stands.
  }
  res.end()
}

/**
 * Dev twin of api/ai/grounded.js.
 *
 * Note what this does NOT do: re-implement grounding. Every other handler in
 * this file is a hand-copied twin of its api/ route, and that duplication has
 * already shipped two prod-only bugs. This imports the same
 * api/_lib/geminiSearch.js the route uses, so the two cannot drift — only the
 * transport differs.
 *
 * The env bridge matters: Vite reads .env itself into `loadedEnv`, while the
 * shared module reads process.env the way the deployed route does. Copying the
 * value across is what lets one implementation serve both.
 */
async function handleDevGrounded(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendError(res, 405, 'Method not allowed')
    return
  }
  if (!(await guardDevAiRoute(req, res, 'text'))) return

  const body = await readJsonBody(req)
  const prompt = getBodyString(body, 'prompt')
  if (!prompt) {
    sendError(res, 400, 'Prompt is required.')
    return
  }

  for (const name of ['AI_GATEWAY_API_KEY', 'GEMINI_API_KEY', 'GOOGLE_API_KEY', 'AI_GROUNDING_MODEL', 'AI_GATEWAY_TEXT_MODEL']) {
    if (!process.env[name]) {
      const fromEnvFile = getEnvValue(name)
      if (fromEnvFile) process.env[name] = fromEnvFile
    }
  }

  const { groundedAnswer } = await import('./api/_lib/geminiSearch.js')
  sendJson(res, 200, await groundedAnswer(prompt, {
    model: getBodyString(body, 'model') || undefined,
    system: getBodyString(body, 'system') || undefined,
    maxTokens: typeof body['maxTokens'] === 'number' ? body['maxTokens'] : undefined,
  }) as unknown as JsonBody)
}

/** Run the exact production transcript route in dev so provider normalization,
 * auth, polling, and sanitized errors cannot drift between environments. */
async function handleDevYoutubeTranscript(req: IncomingMessage, res: ServerResponse): Promise<void> {
  for (const name of [
    'SUPADATA_API_KEY',
    'SUPABASE_URL',
    'SUPABASE_ANON_KEY',
    'SUPABASE_PUBLISHABLE_KEY',
    'VITE_SUPABASE_URL',
    'VITE_SUPABASE_ANON_KEY',
    'VITE_SUPABASE_PUBLISHABLE_KEY',
  ]) {
    if (!process.env[name]) {
      const fromEnvFile = getEnvValue(name)
      if (fromEnvFile) process.env[name] = fromEnvFile
    }
  }
  // The deployed API route is plain JavaScript by design; importing it here is
  // the dev/prod parity bridge and it has no TypeScript declaration surface.
  // @ts-expect-error JavaScript Vercel route intentionally has no .d.ts file.
  const { default: handler } = await import('./api/youtube/transcript.js')
  await handler(req, res)
}

function aiGatewayDevPlugin(): Plugin {
  const routes: Record<string, DevAiHandler> = {
    '/api/ai/text': handleDevText,
    '/api/ai/image': handleDevImage,
    '/api/ai/stream': handleDevStream,
    '/api/ai/grounded': handleDevGrounded,
    '/api/youtube/transcript': handleDevYoutubeTranscript,
    '/api/notion/search': handleDevNotionSearch,
    '/api/notion/fetch': handleDevNotionFetch,
    '/api/workspace/invite': handleDevWorkspaceInvite,
    '/api/workspace/invite-health': handleDevWorkspaceInviteHealth,
  }

  return {
    name: 'infonote-ai-gateway-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0] || ''
        const handler = routes[path]
        if (!handler) {
          next()
          return
        }

        try {
          await handler(req, res)
        } catch (error) {
          if (!res.headersSent) {
            sendError(res, (error as { status?: number })?.status || 500, error)
          } else {
            res.end()
          }
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const workspaceEnvDir = resolve(process.cwd(), '../..')
  loadedEnv = mode === 'qa' ? {} : {
    ...loadEnv(mode, workspaceEnvDir, ''),
    ...loadEnv(mode, process.cwd(), ''),
  }

  return {
    // QA must never inherit credentials or production URLs from local env files.
    envDir: mode === 'qa' ? false : workspaceEnvDir,
    plugins: [react(), aiGatewayDevPlugin()],
    // Strip debug logging from production bundles. The tree carries ~110
    // console.log calls used while developing; without this they ship, and a
    // per-node/per-drop log on a busy canvas is both noise in a user's console
    // and real serialization cost. console.error/warn are kept — the error
    // boundary and telemetry paths use them deliberately.
    esbuild: {
      drop: mode === 'production' ? ['debugger'] : [],
      pure: mode === 'production' ? ['console.log', 'console.debug', 'console.trace'] : [],
    },
    build: {
      // Our largest deliberate chunks are the split vendors (pdf ~462kB) and the
      // canvas feature entry (BottomMenu ~500kB); 700 keeps the warning meaningful
      // without flagging these intentional bundles.
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        input: {
          app: 'index.html',
          research: 'website3test/index.html',
        },
        output: {
          // Split heavy third-party libs into their own cacheable chunks so the
          // app entry / feature chunks (BottomMenu pulled the whole AI SDK stack,
          // ~928kB) stay lean and vendors cache independently across deploys.
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return
            if (/node_modules\/(ai|@ai-sdk|openai|@google\/genai|@huggingface)\//.test(id)) return 'vendor-ai'
            if (id.includes('pdfjs-dist') || id.includes('react-pdf')) return 'vendor-pdf'
            if (id.includes('@xyflow')) return 'vendor-xyflow'
            if (id.includes('@supabase')) return 'vendor-supabase'
            if (id.includes('/motion/') || id.includes('framer-motion')) return 'vendor-motion'
            if (id.includes('lucide-react')) return 'vendor-icons'
            if (id.includes('@dnd-kit')) return 'vendor-dnd'
            if (id.includes('html2canvas')) return 'vendor-html2canvas'
            if (id.includes('react-dom') || id.includes('/react/') || id.includes('/scheduler/')) return 'vendor-react'
          },
        },
      },
    },
    server: {
      host: 'localhost',
      port: 5173,
      strictPort: true,
      watch: {
        // graphify-out is a code-navigation index rewritten by tooling hooks;
        // watching it makes every index refresh full-reload the app mid-work.
        // beta/ is a separate app with its own dev server on 5174.
        ignored: ['**/graphify-out/**', '**/beta/**'],
      },
    },
    preview: {
      host: 'localhost',
      port: 5173,
      strictPort: true,
    },
  }
})
