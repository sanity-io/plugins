import type { MetadataPatch, TagRef, TranscriptionMetadata } from '../metadata.js'

import { type Transcription, type VocalStackAPI, VocalStackAPIError } from '../api.js'

/** What the field shows and keeps after a send: VocalStack's metadata and tags, and the tag names the plugin put on. */
export type Synced = { metadata: TranscriptionMetadata; sentTags: string[]; tags: TagRef[]; warning?: string }

const lower = (s: string) => s.toLowerCase()
const isConflict = (err: unknown) => err instanceof VocalStackAPIError && err.status === 409

export const clashMessage = (externalId: unknown) =>
  `Another transcription in this VocalStack workspace already has the external ID “${String(externalId)}”, so it was not set on this one.`

/** Leave out what a new transcription has nothing to clear: empty keys. */
export function forCreate(metadata: MetadataPatch | undefined): MetadataPatch | undefined {
  if (!metadata) return undefined
  const out: MetadataPatch = {}
  for (const [k, v] of Object.entries(metadata)) {
    if (k === 'custom') {
      const custom = Object.fromEntries(Object.entries((v ?? {}) as Record<string, unknown>).filter(([, x]) => x !== null && x !== '' && !(Array.isArray(x) && !x.length)))
      if (Object.keys(custom).length) out.custom = custom as MetadataPatch['custom']
    } else if (v !== null && v !== '') (out as Record<string, unknown>)[k] = v
  }
  return Object.keys(out).length ? out : undefined
}

/**
 * Make the transcription with its metadata. An external ID another transcription has:
 * when that is this field's previous transcription (Transcribe again), the ID moves to
 * the new one; otherwise the new one is made without it, and the answer says so.
 */
export async function createWithMetadata(
  make: (metadata: MetadataPatch | undefined, attempt: number) => Promise<Transcription>,
  api: VocalStackAPI,
  metadata: MetadataPatch | undefined,
  previousTranscriptionId?: string,
): Promise<{ tx: Transcription; warning?: string }> {
  const first = forCreate(metadata)
  try {
    return { tx: await make(first, 0) }
  } catch (err) {
    if (!isConflict(err) || !first?.externalId) throw err
  }
  if (previousTranscriptionId) {
    try {
      const prev = await api.get(previousTranscriptionId)
      if (prev.metadata?.externalId === first.externalId) {
        await api.updateMetadata(previousTranscriptionId, { externalId: null })
        return { tx: await make(first, 1) }
      }
    } catch (err) {
      if (isConflict(err)) throw err
    }
  }
  const { externalId, ...rest } = first
  return { tx: await make(Object.keys(rest).length ? rest : undefined, 2), warning: clashMessage(externalId) }
}

/** Change the metadata; an external ID that clashes is left out (and said). */
export async function updateMetadata(api: VocalStackAPI, transcriptionId: string, metadata: MetadataPatch): Promise<{ tx: Transcription; warning?: string }> {
  try {
    return { tx: await api.updateMetadata(transcriptionId, metadata) }
  } catch (err) {
    if (!isConflict(err) || metadata.externalId === undefined || metadata.externalId === null) throw err
    const { externalId, ...rest } = metadata
    return { tx: Object.keys(rest).length ? await api.updateMetadata(transcriptionId, rest) : await api.get(transcriptionId), warning: clashMessage(externalId) }
  }
}

/** The account's tag for each name (any case), made when there is none. */
export async function resolveTags(api: VocalStackAPI, names: string[]): Promise<TagRef[]> {
  if (!names.length) return []
  let all = await api.tags()
  const out: TagRef[] = []
  for (const name of names) {
    let tag = all.find((t) => lower(t.name) === lower(name))
    if (!tag) {
      try {
        tag = await api.createTag(name)
      } catch (err) {
        // Made meanwhile by someone else: names are unique in the account.
        if (!isConflict(err)) throw err
        all = await api.tags()
        tag = all.find((t) => lower(t.name) === lower(name))
        if (!tag) throw err
      }
      all = [...all, tag]
    }
    out.push(tag)
  }
  return out
}

/**
 * Put the document's tags on the transcription and take off the ones the plugin put on
 * before that the document no longer has. Tags added in VocalStack stay.
 */
export async function syncTags(api: VocalStackAPI, tx: Transcription, wanted: string[], previouslySent: string[] = []): Promise<TagRef[]> {
  const current = tx.tags ?? []
  const has = (name: string) => current.some((t) => lower(t.name) === lower(name))
  const add = await resolveTags(
    api,
    wanted.filter((n) => !has(n)),
  )
  const wantedLower = new Set(wanted.map(lower))
  const remove = current.filter((t) => previouslySent.some((p) => lower(p) === lower(t.name)) && !wantedLower.has(lower(t.name)))
  for (const tag of add) await api.tagTranscriptions(tag.id, { add: [tx.id] })
  for (const tag of remove) await api.tagTranscriptions(tag.id, { remove: [tx.id] })
  const removed = new Set(remove.map((t) => t.id))
  return [...current.filter((t) => !removed.has(t.id)), ...add.filter((t) => !current.some((c) => c.id === t.id))]
}
