/**
 * The server half of VocalStack for Sanity. VocalStack API keys are for servers
 * (the API refuses one sent from a web page), so the Studio calls this handler
 * and the handler calls VocalStack.
 *
 * Web-standard: `(Request) => Promise<Response>`, for a Next.js route handler,
 * any Node server with a Fetch adapter, or an edge function.
 */
import type { ConnectionResponse, DetailsResponse, ErrorResponse, JobOutcome, StartRequest, StartResponse, SyncRequest } from '../wire.js'

import { accountLabel, DEFAULT_API_URL, VocalStackAPI, VocalStackAPIError, workspaceOf } from '../api.js'
import { NOT_IN_WORKSPACE, SESSION_MAX_AGE_MS, SESSION_PREFIX, SESSION_TYPE, sha256Hex } from '../wire.js'
import { checkJob, stopJob } from './jobs.js'
import { createWithMetadata, syncTags, updateMetadata } from './meta.js'

export type { ConnectionResponse, ConnectionWorkspace, DetailsResponse, JobOutcome, StartRequest, StartResponse, SyncRequest } from '../wire.js'

export type VocalStackHandlerOptions = {
  /** A VocalStack API key (`vs_key_…`, Read + Write). Default: `process.env.VOCALSTACK_API_KEY`. */
  apiKey?: string
  /**
   * The dataset the Studio edits, and a token that can read it (a Viewer token is enough).
   * `apiHost` and `useProjectHostname` work as in `@sanity/client`: requests go to
   * `https://<projectId>.api.sanity.io` unless you use a custom API domain.
   */
  sanity: { apiHost?: string; apiVersion?: string; dataset: string; projectId: string; token: string; useProjectHostname?: boolean }
  /** A Whisper language code (`en`, `ro`, …). Leave out to auto-detect. */
  spokenLanguage?: string
  /**
   * The URL of the audio. Default: the asset's URL on Sanity's CDN. Return a signed URL
   * here if your assets are private. VocalStack fetches a public URL itself; for one it
   * cannot reach (localhost, a private network) the handler reads the file and uploads it.
   */
  fileURL?: (asset: SanityFileAsset) => Promise<string | undefined> | string | undefined
  /**
   * Origins allowed to call the handler (the Studio's), e.g. `['https://my.sanity.studio']`.
   * Default: any. Callers prove themselves with a Studio session, not a cookie, so any origin is safe.
   */
  allowedOrigins?: string[]
  /** Default https://api.vocalstack.com */
  apiURL?: string
}

/** `https://<projectId>.api.sanity.io`, or the custom API host, as `@sanity/client` builds it. */
function sanityHost({ apiHost = 'https://api.sanity.io', projectId, useProjectHostname = true }: VocalStackHandlerOptions['sanity']): string {
  const host = new URL(apiHost)
  if (useProjectHostname) host.hostname = `${projectId}.${host.hostname}`
  return host.origin
}

/**
 * Whether VocalStack can fetch this address itself. The API refuses loopback,
 * private and link-local hosts, so for those the handler sends the bytes instead.
 */
function isPublicURL(url: string): boolean {
  const { hostname, protocol } = new URL(url)
  if (protocol !== 'https:' && protocol !== 'http:') return false
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase()
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) return false
  const v4 = host.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/)
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])]
    return !(a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127))
  }
  if (host.includes(':')) return !(host === '::1' || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80'))
  return true
}

async function fetchFile(url: string): Promise<Blob> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Could not read the audio file (${res.status} from ${url}).`)
  return res.blob()
}

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.trim() !== '').map((x) => x.trim()) : [])

export type SanityFileAsset = { _id: string; mimeType?: string; originalFilename?: string; url?: string }

type Handler = (request: Request) => Promise<Response>

/** Verified sessions, briefly, so a poll every 3 s is not a Sanity query every 3 s. */
const SESSION_CACHE_MS = 60_000

/**
 * The connection answer, briefly: a rename or a new icon in the Dashboard, and the
 * icon's re-signed link, reach the Studio within minutes, without a redeploy.
 */
export const CONNECTION_CACHE_MS = 5 * 60_000

export function createVocalStackHandler(options: VocalStackHandlerOptions): Handler {
  const apiKey = options.apiKey ?? (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.VOCALSTACK_API_KEY
  const { dataset, projectId, token } = options.sanity
  const sanityBase = `${sanityHost(options.sanity)}/v${(options.sanity.apiVersion ?? '2024-01-01').replace(/^v/, '')}`
  const sessions = new Map<string, number>()
  let connection: { answer: ConnectionResponse; until: number } | undefined

  async function query<T>(groq: string, params: Record<string, unknown>): Promise<T> {
    const url = new URL(`${sanityBase}/data/query/${encodeURIComponent(dataset)}`)
    url.searchParams.set('query', groq)
    for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v))
    const res = await fetch(url, { headers: { authorization: `Bearer ${token}` } })
    if (!res.ok) throw new Error(`Sanity answered ${res.status} to the handler's query. Check its projectId, dataset and token.`)
    return ((await res.json()) as { result: T }).result
  }

  /**
   * Is the caller signed in to the Studio? The Studio creates a session document whose id
   * is the hash of a random secret and sends the secret. Only someone who may write to the
   * dataset can create one; readers see the hash, never the secret.
   */
  async function signedIn(request: Request): Promise<boolean> {
    const secret = request.headers.get('authorization')?.match(/^Bearer\s+(\S{32,})$/)?.[1]
    if (!secret) return false
    const id = SESSION_PREFIX + (await sha256Hex(secret))
    const cached = sessions.get(id)
    if (cached && cached > Date.now()) return true
    const updatedAt = await query<null | string>('*[_id == $id && _type == $type][0]._updatedAt', { id, type: SESSION_TYPE })
    const expires = updatedAt ? Date.parse(updatedAt) + SESSION_MAX_AGE_MS : 0
    if (expires <= Date.now()) return false
    sessions.set(id, Math.min(expires, Date.now() + SESSION_CACHE_MS))
    return true
  }

  const cors = (request: Request): Record<string, string> => {
    const origin = request.headers.get('origin')
    const allowed = !options.allowedOrigins || (origin !== null && options.allowedOrigins.includes(origin))
    return allowed
      ? {
          'access-control-allow-headers': 'authorization, content-type',
          'access-control-allow-methods': 'GET, POST, OPTIONS',
          'access-control-allow-origin': options.allowedOrigins ? (origin ?? '') : '*',
          'access-control-max-age': '86400',
          vary: 'origin',
        }
      : {}
  }

  return async (request) => {
    const headers = { ...cors(request), 'cache-control': 'no-store' }
    const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { headers: { ...headers, 'content-type': 'application/json' }, status })
    const fail = (status: number, error: string, code?: string) => json({ code, error } satisfies ErrorResponse, status)

    if (request.method === 'OPTIONS') return new Response(null, { headers, status: 204 })

    // The route's tail, wherever the handler is mounted: …/connection, …/transcriptions,
    // …/transcriptions/:id, …/transcriptions/:id/job, …/stop and …/metadata.
    const path = new URL(request.url).pathname.replace(/\/+$/, '')
    const route =
      path.match(/\/(connection|transcriptions)$/)?.[1] ??
      path.match(/\/transcriptions\/([^/]+)\/(job|stop|metadata)$/)?.slice(1).join(' ') ??
      path.match(/\/transcriptions\/([^/]+)$/)?.slice(1).concat('details').join(' ')
    if (!route) return fail(404, 'Not a VocalStack route.')

    try {
      if (!(await signedIn(request))) return fail(401, 'Sign in to the Studio again.', 'session')
    } catch (err) {
      return fail(502, (err as Error).message, 'sanity')
    }
    if (!apiKey) return fail(503, 'VOCALSTACK_API_KEY is not set where the VocalStack handler runs.', 'not_connected')
    const apiURL = options.apiURL ?? DEFAULT_API_URL
    const api = new VocalStackAPI(apiKey, apiURL)
    const jobRoute = route !== 'connection' && route !== 'transcriptions'

    try {
      if (route === 'connection' && request.method === 'GET') {
        if (!connection || connection.until <= Date.now()) {
          const me = await api.me()
          const workspace = workspaceOf(me, apiURL)
          connection = { answer: { account: workspace?.name ?? accountLabel(me), connected: true, workspace }, until: Date.now() + CONNECTION_CACHE_MS }
        }
        return json(connection.answer)
      }

      if (route === 'transcriptions' && request.method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as Partial<StartRequest>
        if (typeof body.assetId !== 'string' || !body.assetId.startsWith('file-') || typeof body.documentId !== 'string') return fail(400, 'Send assetId and documentId.')
        const asset = await query<null | SanityFileAsset>('*[_id == $id][0]{ _id, url, mimeType, originalFilename }', { id: body.assetId })
        if (!asset) return fail(404, 'There is no such file in the dataset.')
        if (!asset.mimeType?.startsWith('audio/')) return fail(400, 'Only audio files can be transcribed.')
        const url = (await options.fileURL?.(asset)) ?? asset.url
        if (!url) return fail(400, 'There is no audio file here.')

        const key = `sanity:${body.documentId.replace(/^drafts\./, '')}:${body.fieldPath ?? ''}:${crypto.randomUUID()}`
        const name = (typeof body.name === 'string' && body.name.trim()) || asset.originalFilename || 'Sanity audio'
        const metadata = body.metadata && typeof body.metadata === 'object' ? body.metadata : undefined
        const make = async (m: typeof metadata, attempt: number) => {
          const job = { idempotencyKey: attempt ? `${key}:${attempt}` : key, metadata: m, name, spokenLanguage: options.spokenLanguage }
          // VocalStack refuses links to loopback and private addresses: send those files' bytes.
          return isPublicURL(url) ? api.transcribeURL(url, job) : api.transcribeFile(await fetchFile(url), asset.originalFilename || 'audio', job)
        }
        const previous = typeof body.previousTranscriptionId === 'string' ? body.previousTranscriptionId : undefined
        const { tx, warning } = await createWithMetadata(make, api, metadata, previous)
        if (!tx.job) return fail(502, 'VocalStack did not start a job for this file.')
        const tags = strings(body.tags)
        let tagWarning: string | undefined
        if (tags.length) {
          // The job has started: a tag that cannot be set is said, not a failure.
          try {
            await syncTags(api, tx, tags)
          } catch (err) {
            tagWarning = `The tags were not set: ${(err as Error).message}`
          }
        }
        const answer: StartResponse = { status: 'processing', transcriptionId: tx.id }
        if (tags.length && !tagWarning) answer.sentTags = tags
        if (warning || tagWarning) answer.warning = [warning, tagWarning].filter(Boolean).join(' ')
        return json(answer, 202)
      }

      const [transcriptionId, action] = route.split(' ')
      if (action === 'job' && request.method === 'GET') return json(await checkJob(api, decodeURIComponent(transcriptionId)) satisfies JobOutcome)
      if (action === 'stop' && request.method === 'POST') return json(await stopJob(api, decodeURIComponent(transcriptionId)) satisfies JobOutcome)
      if (action === 'details' && request.method === 'GET') {
        const tx = await api.get(decodeURIComponent(transcriptionId))
        return json({ metadata: tx.metadata ?? {}, tags: tx.tags ?? [] } satisfies DetailsResponse)
      }
      if (action === 'metadata' && request.method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as Partial<SyncRequest>
        if (!body.metadata || typeof body.metadata !== 'object') return fail(400, 'Send metadata.')
        const id = decodeURIComponent(transcriptionId)
        const { tx, warning } = await updateMetadata(api, id, body.metadata)
        const sentTags = strings(body.tags)
        const tags = await syncTags(api, tx, sentTags, strings(body.previousTags))
        const answer: DetailsResponse = { metadata: tx.metadata ?? {}, sentTags, tags }
        if (warning) answer.warning = warning
        return json(answer)
      }
      return fail(405, 'Method not allowed.')
    } catch (err) {
      if (err instanceof VocalStackAPIError) {
        if (err.status === 401) return fail(502, 'VocalStack refused the API key in VOCALSTACK_API_KEY.', 'not_connected')
        // A key sees only its own workspace: after VOCALSTACK_API_KEY moved to another one, a
        // transcription made with the old key is not found (as is one deleted in VocalStack).
        if (err.status === 404 && jobRoute) {
          return fail(404, 'This transcription is not in the workspace VocalStack is connected to now: it was made in another workspace, or deleted. Transcribe the audio again to make it here.', NOT_IN_WORKSPACE)
        }
        return fail(err.status >= 500 ? 502 : err.status, err.message, err.code)
      }
      return fail(500, err instanceof Error ? err.message : String(err))
    }
  }
}
