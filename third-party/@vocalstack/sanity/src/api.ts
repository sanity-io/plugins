/**
 * The handful of VocalStack API calls the plugin needs, made through the VocalStack
 * JS SDK (`@vocalstack/js-sdk`). Only the server handler uses this: the API key, and
 * the SDK, stay out of the Studio's bundle.
 * Contract: https://api.vocalstack.com/v1/openapi.json
 */

import { VocalStack, VocalStackError } from '@vocalstack/js-sdk'

import type { MetadataPatch, TagRef, TranscriptionMetadata } from './metadata.js'
import type { ConnectionWorkspace } from './wire.js'

export const DEFAULT_API_URL = 'https://api.vocalstack.com'
/** Sent as the User-Agent of every call to VocalStack (they run in the
 *  handler, on the server): VocalStack lists the transcriptions it makes
 *  as made in Sanity. Keep it to package.json's version. */
export const PLUGIN_VERSION = '0.5.0'
export const USER_AGENT = `VocalStack-Sanity/${PLUGIN_VERSION}`
export const DEFAULT_DASHBOARD_URL = 'https://app.vocalstack.com'

export type JobState = 'cropping' | 'done' | 'failed' | 'fetching' | 'queued' | 'stopped' | 'transcribing'

export type Job = {
  error?: null | string
  /** Why a failed job failed; `stopped` when its owner stopped it. */
  errorCode?: null | string
  progress: { pct: number; phase?: null | string; phasePct?: null | number; processedS?: number; totalS?: null | number }
  state: JobState
  transcriptionId: string
}

export type Transcription = {
  id: string
  job?: Job | null
  metadata?: TranscriptionMetadata
  name: string
  tags?: TagRef[]
}

export type Transcript = {
  lang?: null | string
  segments: { end: number; seq: number; start: number; suppressed?: boolean; words?: { end: number; start: number; text: string }[] | null }[]
  sentences: {
    end: number
    language?: null | string
    sentenceId: number
    speaker: number
    start: number
    suppressed?: boolean
    text: string
  }[]
}

export class VocalStackAPIError extends Error {
  code: string
  status: number
  constructor(status: number, code: string, message: string) {
    super(message)
    this.code = code
    this.status = status
  }
}

/** The SDK's errors as the handler reads them: VocalStack's status, code and message. */
function toAPIError(err: unknown): unknown {
  if (!(err instanceof VocalStackError)) return err
  // VocalStack was not reached: fetch's own error says why.
  if (err.status === undefined) return (err as { cause?: unknown }).cause ?? err
  // An answer that is not VocalStack's error body (a proxy's page, say).
  if (err.code === 'internal' && /^unexpected error \(status \d+\)$/.test(err.message)) return new VocalStackAPIError(err.status, 'http_error', `VocalStack answered ${err.status}`)
  return new VocalStackAPIError(err.status, err.code, err.message)
}

const call = async <T>(run: () => Promise<unknown>): Promise<T> => {
  try {
    return (await run()) as T
  } catch (err) {
    throw toAPIError(err)
  }
}

type JobOptions = { idempotencyKey: string; metadata?: MetadataPatch; name: string; spokenLanguage?: string }
const createOptions = (opts: JobOptions) => ({
  metadata: opts.metadata as never,
  name: opts.name,
  settings: { summary: true, title: true, summaryTranslations: true, ...(opts.spokenLanguage ? { spokenLanguage: opts.spokenLanguage } : {}) },
})

export class VocalStackAPI {
  readonly sdk: VocalStack

  constructor(apiKey: string, baseURL = DEFAULT_API_URL) {
    this.sdk = new VocalStack({
      apiKey,
      baseUrl: baseURL,
      // The Studio asks again by itself (it polls), so a call is made once.
      maxRetries: 0,
      fetch: (input, init) => {
        const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined))
        headers.set('user-agent', USER_AGENT)
        return fetch(input, { ...init, headers })
      },
    })
  }

  me() {
    return call<Record<string, unknown>>(() => this.sdk.me.get())
  }

  transcribeURL(url: string, opts: JobOptions) {
    return call<Transcription>(() => this.sdk.transcriptions.create({ ...createOptions(opts), url }, { idempotencyKey: opts.idempotencyKey }))
  }

  transcribeFile(file: Blob, fileName: string, opts: JobOptions) {
    return call<Transcription>(() => this.sdk.transcriptions.create({ ...createOptions(opts), file, fileName }, { idempotencyKey: opts.idempotencyKey }))
  }

  job(transcriptionId: string) {
    return call<Job>(() => this.sdk.transcriptions.job(transcriptionId))
  }

  /** Stop a job before it is done. Its job fails with `stopped`; what was transcribed so far stays in VocalStack. */
  stop(transcriptionId: string, reason?: string) {
    return call<unknown>(() => this.sdk.transcriptions.stop(transcriptionId, reason))
  }

  get(transcriptionId: string) {
    return call<Transcription>(() => this.sdk.transcriptions.get(transcriptionId))
  }

  /** Change the transcription's metadata: only the keys given; `null` clears one. */
  updateMetadata(transcriptionId: string, metadata: MetadataPatch) {
    return call<Transcription>(() => this.sdk.transcriptions.update(transcriptionId, { metadata } as never))
  }

  tags() {
    return call<TagRef[]>(() => this.sdk.tags.list())
  }

  createTag(name: string) {
    return call<TagRef>(() => this.sdk.tags.create({ name }))
  }

  tagTranscriptions(tagId: string, change: { add?: string[]; remove?: string[] }) {
    return call<TagRef>(() => this.sdk.tags.tagTranscriptions(tagId, change))
  }

  transcript(transcriptionId: string) {
    return call<Transcript>(() => this.sdk.transcriptions.transcript(transcriptionId))
  }
}

/** A short label for the connected account, from whatever `/v1/me` carries. */
export function accountLabel(me: Record<string, unknown>): string | undefined {
  const pick = (o: unknown, ...keys: string[]): string | undefined => {
    if (!o || typeof o !== 'object') return undefined
    for (const k of keys) {
      const v = (o as Record<string, unknown>)[k]
      if (typeof v === 'string' && v) return v
    }
  }
  return pick(me.principal, 'name', 'displayName') ?? pick(me.organization, 'name') ?? pick(me.user, 'email', 'name') ?? pick(me, 'email', 'name', 'displayName')
}

/**
 * The workspace the key belongs to, from `/v1/me` (`workspace: { id, name, personal,
 * iconUrl }`), with the icon's link made absolute against the API's address. Undefined
 * when the API does not say (an older VocalStack).
 */
export function workspaceOf(me: Record<string, unknown>, baseURL = DEFAULT_API_URL): ConnectionWorkspace | undefined {
  const w = me.workspace as Record<string, unknown> | null | undefined
  if (!w || typeof w !== 'object' || typeof w.id !== 'string' || !w.id || typeof w.name !== 'string' || !w.name.trim()) return undefined
  let iconUrl: null | string = null
  if (typeof w.iconUrl === 'string' && w.iconUrl) {
    try {
      const url = new URL(w.iconUrl, baseURL)
      if (url.protocol === 'https:' || url.protocol === 'http:') iconUrl = url.href
    } catch {}
  }
  return { iconUrl, id: w.id, name: w.name, personal: w.personal === true }
}
