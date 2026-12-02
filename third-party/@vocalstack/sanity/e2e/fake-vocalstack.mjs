/**
 * A small fake of VocalStack's API: just the five calls the plugin's handler makes
 * through the VocalStack SDK (src/api.ts), answering in the shapes of VocalStack's contract
 * (https://api.vocalstack.com/v1/openapi.json): `MeView`, `Transcription`,
 * `TranscriptionJob`, `TranscriptSnapshot`, `ApiErrorBody`. It hears nothing: every
 * job "transcribes" the words of e2e/fixtures/episode-042.mp3, whatever file it gets.
 *
 *   GET  /v1/me
 *   POST /v1/transcriptions                  JSON { url } or multipart file (+ options)
 *   GET  /v1/transcriptions/{id}/job         queued → fetching → transcribing → done, one step per poll
 *   GET  /v1/transcriptions/{id}/transcript
 *   POST /v1/transcriptions/{id}/stop
 *   GET  /v1/transcriptions/{id}             PATCH it with { metadata } (partial; null clears)
 *   GET  /v1/tags, POST /v1/tags, POST /v1/tags/{id}/transcriptions { add, remove }
 *
 *   node e2e/fake-vocalstack.mjs             # PORT=8714, JOB_POLLS=8
 */
import { randomUUID } from 'node:crypto'
import http from 'node:http'

const PORT = Number(process.env.PORT ?? 8714)
/** The poll of a job that first answers `done`. The Studio polls every 3 s, so 8 is a job of about 20 s. */
const JOB_POLLS = Math.max(4, Number(process.env.JOB_POLLS ?? 8))

const WORKSPACE = { iconUrl: null, id: '0b6f4c1e-5a51-4a1f-9a53-0e2e00000001', name: 'E2E workspace', personal: false }
const LANG = 'en'
/** What the fixture says, with the seconds it says it at. */
const SENTENCES = [
  [0.0, 2.0, 'Welcome to episode forty-two.'],
  [2.45, 7.3, 'Today we talk about how a transcript gets from an audio file into the studio.'],
  [7.7, 11.25, 'The editor uploads the recording and presses transcribe.'],
  [11.65, 17.45, 'A few moments later, the words appear next to the audio, with a time for every sentence.'],
]
const TOTAL_S = 17.89

const log = (...args) => console.log(new Date().toISOString().slice(11, 23), ...args)

/** id → { transcription, polls, stopped, source } */
const transcriptions = new Map()
/** Idempotency-Key → id */
const idempotent = new Map()
/** The account's tags (`Tag`). */
const tags = []
const TAG_COLORS = ['coral', 'amber', 'lime', 'green', 'teal', 'blue', 'violet', 'pink']
const SYSTEM_KEYS = ['recordedAt', 'location', 'event', 'description', 'externalId', 'externalUrl', 'episode', 'license']

class ApiError extends Error {
  constructor(status, code, message) {
    super(message)
    this.status = status
    this.code = code
  }
}

/** A job as far as its polls have brought it. */
function job(t) {
  const base = {
    attempts: 1,
    createdAt: t.createdAt,
    error: null,
    errorCode: null,
    finishedAt: null,
    hasAudio: true,
    hasVideo: false,
    source: t.source,
    startedAt: null,
    transcriptionId: t.id,
  }
  const progress = (pct, more = {}) => ({ pct, processedS: 0, segmentsDone: 0, totalS: null, ...more })
  if (t.stoppedAt) {
    return { ...base, error: 'Stopped.', errorCode: 'stopped', finishedAt: t.stoppedAt, progress: progress(t.pct ?? 0), startedAt: t.createdAt, state: 'failed' }
  }
  if (t.polls <= 1) return { ...base, progress: progress(0), state: 'queued' }
  if (t.polls === 2) return { ...base, progress: progress(0, { fetchTotalBytes: t.source.bytes, fetchedBytes: Math.round((t.source.bytes ?? 0) / 2), phase: 'fetching', phasePct: 50 }), startedAt: t.createdAt, state: 'fetching' }
  if (t.polls < JOB_POLLS) {
    const share = (t.polls - 2) / (JOB_POLLS - 2)
    t.pct = Math.round(share * 100)
    const processedS = Math.round(share * TOTAL_S * 100) / 100
    return {
      ...base,
      progress: progress(t.pct, { phase: 'transcribing', processedS, segmentsDone: heard(processedS).length, totalS: TOTAL_S }),
      startedAt: t.createdAt,
      state: 'transcribing',
    }
  }
  t.finishedAt ??= new Date().toISOString()
  return { ...base, finishedAt: t.finishedAt, progress: progress(100, { processedS: TOTAL_S, segmentsDone: SENTENCES.length, totalS: TOTAL_S }), startedAt: t.createdAt, state: 'done' }
}

const heard = (processedS) => SENTENCES.filter(([, end]) => end <= processedS)

function transcription(t) {
  const j = job(t)
  const over = j.state === 'done' || j.state === 'failed'
  return {
    code: t.code,
    createdAt: t.createdAt,
    durationS: over ? TOTAL_S : null,
    id: t.id,
    job: j,
    kind: 'transcription',
    lifecycle: 'active',
    live: false,
    locked: false,
    name: t.name,
    origin: t.origin,
    ownerPrincipalId: WORKSPACE.id,
    settings: { spokenLanguage: t.spokenLanguage ?? null },
    shareUrl: `http://127.0.0.1:${PORT}/t/${t.code}`,
    // A file or link transcription says `mic`; its source is the job's.
    source: { kind: 'mic' },
    spokenLanguage: t.spokenLanguage ?? null,
    state: j.state === 'done' ? 'finalized' : j.state === 'failed' ? 'ended' : 'processing',
    metadata: t.metadata ?? {},
    tags: (t.tags ?? []).map((id) => tags.find((g) => g.id === id)).filter(Boolean).map(({ color, id, name }) => ({ color, id, name })),
    updatedAt: new Date().toISOString(),
  }
}

function transcript(t) {
  const j = job(t)
  const sentences = j.state === 'done' ? SENTENCES : heard(j.progress.processedS)
  return {
    lang: sentences.length ? LANG : null,
    lastSeq: sentences.length - 1,
    segments: sentences.map(([start, end, text], seq) => ({ catchup: false, corrected: false, end, language: LANG, seq, settled: true, speaker: 0, start, text: ` ${text}`, wallStart: start })),
    sentences: sentences.map(([start, end, text], sentenceId) => ({ end, language: LANG, sentenceId, seqs: [sentenceId], settled: true, speaker: 0, start, status: 'settled', text, wallStart: start })),
    spans: [],
    speakers: [{ name: 'Speaker 1', speaker: 0 }],
    state: j.state === 'done' ? 'finalized' : j.state === 'failed' ? 'ended' : 'processing',
    transcriptionId: t.id,
  }
}

/** `CreateTranscription`: the JSON body, or the multipart `options` part. It takes no other properties. */
const CREATE_PROPERTIES = ['crop', 'durationS', 'endS', 'metadata', 'name', 'settings', 'shareLink', 'startS', 'uploadId', 'url']

/** `MetadataPatch` on top of `current`: only the keys given; null or empty clears. 409 for an externalId another transcription has. */
function patchMetadata(current, patch, self) {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) throw new ApiError(400, 'invalid_options', 'metadata must be an object.')
  const next = { ...current, custom: { ...current.custom } }
  for (const [k, v] of Object.entries(patch)) {
    if (k === 'custom') {
      for (const [ck, cv] of Object.entries(v ?? {})) {
        if (cv === null || cv === '' || (Array.isArray(cv) && !cv.length)) delete next.custom[ck]
        else next.custom[ck] = cv
      }
    } else if (!SYSTEM_KEYS.includes(k)) throw new ApiError(400, 'invalid_options', `Unknown property ${k}.`)
    else if (v === null || v === '') delete next[k]
    else if (k === 'episode' && typeof v !== 'number') throw new ApiError(400, 'invalid_options', 'episode must be a number')
    else next[k] = v
  }
  if (!Object.keys(next.custom).length) delete next.custom
  if (next.externalId && [...transcriptions.values()].some((o) => o !== self && o.metadata?.externalId === next.externalId)) {
    throw new ApiError(409, 'conflict', 'another transcription in this workspace has that externalId')
  }
  return next
}
function createOptions(raw) {
  let options
  try {
    options = raw ? JSON.parse(raw) : {}
  } catch {
    throw new ApiError(400, 'invalid_body', 'The options are not JSON.')
  }
  if (!options || typeof options !== 'object' || Array.isArray(options)) throw new ApiError(400, 'invalid_body', 'The options are not an object.')
  const unknown = Object.keys(options).find((k) => !CREATE_PROPERTIES.includes(k))
  if (unknown) throw new ApiError(400, 'invalid_options', `Unknown property ${unknown}.`)
  return options
}

async function create(request, userAgent) {
  const key = request.headers.get('idempotency-key')
  if (key && idempotent.has(key)) return { replayed: true, t: transcriptions.get(idempotent.get(key)) }

  const type = request.headers.get('content-type') ?? ''
  let options
  let source
  if (type.startsWith('multipart/form-data')) {
    const form = await request.formData().catch(() => {
      throw new ApiError(400, 'invalid_body', 'The form could not be read.')
    })
    const file = form.get('file')
    if (!file || typeof file === 'string') throw new ApiError(400, 'invalid_body', 'Send the recording as the `file` part.')
    if (!file.size) throw new ApiError(400, 'invalid_audio', 'The file is empty.')
    options = createOptions(form.get('options'))
    source = { bytes: file.size, kind: 'file', mime: file.type || null, name: file.name || 'audio' }
  } else if (type.startsWith('application/json')) {
    options = createOptions(await request.text())
    if (typeof options.url !== 'string' || !/^https?:\/\//.test(options.url)) throw new ApiError(400, 'invalid_options', 'input.url is not a URL.')
    source = { kind: 'url', name: decodeURIComponent(new URL(options.url).pathname.split('/').pop() || 'audio'), url: options.url }
  } else {
    throw new ApiError(415, 'unsupported_media_type', 'Send multipart/form-data with a file, or JSON with a url.')
  }

  const metadata = options.metadata ? patchMetadata({}, options.metadata, null) : {}
  const id = randomUUID()
  const t = {
    metadata,
    tags: [],
    code: id.slice(0, 8),
    createdAt: new Date().toISOString(),
    id,
    name: (typeof options.name === 'string' && options.name.trim()) || source.name,
    origin: /^VocalStack-Sanity\//.test(userAgent) ? 'sanity' : 'api',
    polls: 0,
    source,
    spokenLanguage: options.settings?.spokenLanguage,
  }
  transcriptions.set(id, t)
  if (key) idempotent.set(key, id)
  return { replayed: false, t }
}

async function answer(request, userAgent) {
  const { pathname } = new URL(request.url)
  const method = request.method
  const key = request.headers.get('authorization')?.match(/^Bearer\s+(\S+)$/)?.[1]
  if (!pathname.startsWith('/v1/')) throw new ApiError(404, 'not_found', 'No such route.')
  if (!key) throw new ApiError(401, 'invalid_token', 'Send an API key: Authorization: Bearer vs_key_…')

  if (pathname === '/v1/me' && method === 'GET') {
    return [200, { apiKeyId: '0b6f4c1e-5a51-4a1f-9a53-0e2e00000002', displayName: 'E2E key', principalId: WORKSPACE.id, principals: [WORKSPACE.id], reach: 'account', scopes: ['read', 'write'], staff: false, userId: null, workspace: WORKSPACE }]
  }
  if (pathname === '/v1/transcriptions' && method === 'POST') {
    const { replayed, t } = await create(request, userAgent)
    return [201, transcription(t), replayed ? { 'idempotent-replayed': 'true' } : {}]
  }

  if (pathname === '/v1/tags' && method === 'GET') return [200, { tags }]
  if (pathname === '/v1/tags' && method === 'POST') {
    const body = JSON.parse((await request.text()) || '{}')
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    if (!name || name.length > 40) throw new ApiError(400, 'invalid_options', 'name must be 1 to 40 characters')
    if (tags.some((g) => g.name.toLowerCase() === name.toLowerCase())) throw new ApiError(409, 'conflict', 'a tag with that name exists')
    const tag = { color: body.color ?? TAG_COLORS[tags.length % TAG_COLORS.length], createdAt: new Date().toISOString(), id: randomUUID(), name }
    tags.push(tag)
    return [201, tag]
  }
  const [, tagId] = pathname.match(/^\/v1\/tags\/([^/]+)\/transcriptions$/) ?? []
  if (tagId && method === 'POST') {
    const tag = tags.find((g) => g.id === decodeURIComponent(tagId))
    if (!tag) throw new ApiError(404, 'not_found', 'tag not found')
    const body = JSON.parse((await request.text()) || '{}')
    const ids = [...(body.add ?? []), ...(body.remove ?? [])]
    if (ids.some((x) => !transcriptions.has(x))) throw new ApiError(404, 'not_found', 'transcription not found')
    for (const x of body.add ?? []) if (!transcriptions.get(x).tags.includes(tag.id)) transcriptions.get(x).tags.push(tag.id)
    for (const x of body.remove ?? []) transcriptions.get(x).tags = transcriptions.get(x).tags.filter((g) => g !== tag.id)
    return [200, tag]
  }
  const [, oneId] = pathname.match(/^\/v1\/transcriptions\/([^/]+)$/) ?? []
  if (oneId) {
    const t = transcriptions.get(decodeURIComponent(oneId))
    if (!t) throw new ApiError(404, 'not_found', 'transcription not found')
    if (method === 'GET') return [200, transcription(t)]
    if (method === 'PATCH') {
      const body = JSON.parse((await request.text()) || '{}')
      const unknown = Object.keys(body).find((k) => k !== 'metadata' && k !== 'name')
      if (unknown) throw new ApiError(400, 'invalid_options', `Unknown property ${unknown}.`)
      if (body.metadata) t.metadata = patchMetadata(t.metadata, body.metadata, t)
      if (typeof body.name === 'string') t.name = body.name
      return [200, transcription(t)]
    }
    throw new ApiError(405, 'method_not_allowed', 'Method not allowed.')
  }

  const [, id, action] = pathname.match(/^\/v1\/transcriptions\/([^/]+)\/(job|transcript|stop)$/) ?? []
  if (!id) throw new ApiError(404, 'not_found', 'No such route.')
  const t = transcriptions.get(decodeURIComponent(id))
  if (!t) throw new ApiError(404, 'not_found', 'transcription not found')

  if (action === 'job' && method === 'GET') {
    if (!t.stoppedAt) t.polls++
    return [200, job(t)]
  }
  if (action === 'transcript' && method === 'GET') return [200, transcript(t)]
  if (action === 'stop' && method === 'POST') {
    const body = await request.text()
    const unknown = Object.keys(body ? JSON.parse(body) : {}).find((k) => k !== 'reason')
    if (unknown) throw new ApiError(400, 'invalid_options', `Unknown property ${unknown}.`)
    // A file transcription stops at any point before its job is done.
    if (job(t).state === 'done' || t.stoppedAt) throw new ApiError(409, 'conflict', 'The transcription has already ended.')
    t.stoppedAt = new Date().toISOString()
    return [200, transcription(t)]
  }
  throw new ApiError(405, 'method_not_allowed', 'Method not allowed.')
}

http
  .createServer(async (req, res) => {
    const requestId = randomUUID()
    const chunks = []
    for await (const c of req) chunks.push(c)
    const request = new Request(new URL(req.url, `http://${req.headers.host}`), {
      body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
      headers: Object.entries(req.headers).flatMap(([k, v]) => (Array.isArray(v) ? v.map((x) => [k, x]) : v === undefined ? [] : [[k, v]])),
      method: req.method,
    })
    const userAgent = req.headers['user-agent'] ?? ''
    let status
    let body
    let headers = {}
    try {
      ;[status, body, headers = {}] = await answer(request, userAgent)
    } catch (err) {
      status = err instanceof ApiError ? err.status : 500
      body = { code: err instanceof ApiError ? err.code : 'internal', data: { retryable: false }, defined: true, message: err.message, requestId, status }
    }
    const said = body.state ? ` ${body.state}${body.progress ? ` ${body.progress.pct}%` : ''}` : body.code && status >= 400 ? ` ${body.code}: ${body.message}` : body.sentences ? ` ${body.sentences.length} sentences` : ''
    log(req.method, req.url, status, `${said.trim()}`, `(${userAgent}${chunks.length ? `, ${Buffer.concat(chunks).length} bytes` : ''})`)
    res.writeHead(status, { 'content-type': 'application/json', 'x-request-id': requestId, ...headers })
    res.end(JSON.stringify(body))
  })
  .listen(PORT, '127.0.0.1', () => log(`Fake VocalStack on http://127.0.0.1:${PORT} (a job is done on its poll ${JOB_POLLS})`))
