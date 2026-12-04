/**
 * Metadata and tags: which document fields become a VocalStack transcription's
 * metadata (`Transcription.metadata`) and tags. Read in the Studio, sent to the
 * handler with Transcribe and again whenever the mapped fields change. No Sanity
 * imports: the server handler and the tests read it too.
 */

/** The eight metadata fields every VocalStack workspace has. */
export const SYSTEM_KEYS = ['recordedAt', 'location', 'event', 'description', 'externalId', 'externalUrl', 'episode', 'license'] as const
export type SystemKey = (typeof SYSTEM_KEYS)[number]

export const SYSTEM_LABELS: Record<SystemKey, string> = {
  description: 'Description',
  episode: 'Episode',
  event: 'Event',
  externalId: 'External ID',
  externalUrl: 'External URL',
  license: 'License',
  location: 'Location',
  recordedAt: 'Recorded',
}

type Doc = Record<string, unknown>

/**
 * Where a value comes from: a field path in the document (`'venue'`, `'venue.name'`,
 * a reference reads as the referenced document's title or name), or a function of the document.
 */
export type MetadataSource = ((document: Doc) => unknown) | string

export type MetadataMapping = Partial<Record<Exclude<SystemKey, 'externalId'>, MetadataSource>> & {
  /** Default: the document's id (without `drafts.`). `false` leaves it unset. */
  externalId?: false | MetadataSource
  /** The workspace's own fields, by key (`metadata.custom.<key>`). An unknown key makes the field in VocalStack. */
  custom?: Record<string, MetadataSource>
}

/** A custom value: what VocalStack keeps under `metadata.custom`. */
export type CustomValue = boolean | null | number | string | string[]

/** What the Studio sends: the mapped keys, `null` for one that is empty (VocalStack clears it). */
export type MetadataPatch = Partial<Record<SystemKey, null | number | string>> & { custom?: Record<string, CustomValue> }

/** A transcription's metadata as VocalStack returns it. */
export type TranscriptionMetadata = Partial<Record<SystemKey, null | number | string>> & { custom?: Record<string, boolean | number | string | string[]> }

/** A tag on a transcription. */
export type TagRef = { color?: string; id: string; name: string }

export type Reference = { _ref: string }
const isRef = (v: unknown): v is Reference => Boolean(v) && typeof v === 'object' && typeof (v as Reference)._ref === 'string'

/** `a.b.c` in a document. */
export function readPath(doc: Doc, path: string): unknown {
  let v: unknown = doc
  for (const part of path.split('.')) {
    if (v === null || v === undefined || typeof v !== 'object') return undefined
    v = (v as Doc)[part]
  }
  return v
}

/** Every reference found in these values (one level into arrays), for one lookup. */
export function referencesIn(values: unknown[]): string[] {
  const out = new Set<string>()
  for (const v of values) for (const x of Array.isArray(v) ? v : [v]) if (isRef(x)) out.add(x._ref.replace(/^drafts\./, ''))
  return [...out]
}

/** Portable Text blocks → plain text; other objects → their title, name, label or value. */
function label(v: unknown, refs: Map<string, string>): string | undefined {
  if (v === null || v === undefined) return undefined
  if (typeof v === 'string') return v.trim() || undefined
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (isRef(v)) return refs.get(v._ref.replace(/^drafts\./, ''))
  if (typeof v === 'object') {
    const o = v as Doc
    if (o._type === 'block' && Array.isArray(o.children)) {
      return (o.children as Doc[]).map((c) => (typeof c.text === 'string' ? c.text : '')).join('').trim() || undefined
    }
    if (o._type === 'slug' && typeof o.current === 'string') return o.current || undefined
    for (const k of ['title', 'name', 'label', 'value']) if (typeof o[k] === 'string' && (o[k] as string).trim()) return (o[k] as string).trim()
  }
  return undefined
}

function text(v: unknown, refs: Map<string, string>): null | string {
  if (Array.isArray(v)) {
    const blocks = v.every((x) => x && typeof x === 'object' && (x as Doc)._type === 'block')
    const parts = v.map((x) => label(x, refs)).filter((s): s is string => Boolean(s))
    return parts.length ? parts.join(blocks ? '\n\n' : ', ') : null
  }
  return label(v, refs) ?? null
}

function number(v: unknown): null | number {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null
  if (typeof v === 'string' && v.trim() && Number.isFinite(Number(v))) return Number(v)
  return null
}

function custom(v: unknown, refs: Map<string, string>): CustomValue {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null
  if (typeof v === 'boolean') return v
  if (Array.isArray(v) && !v.every((x) => x && typeof x === 'object' && (x as Doc)._type === 'block')) {
    const list = v.map((x) => label(x, refs)).filter((s): s is string => Boolean(s))
    return list.length ? list : null
  }
  return text(v, refs)
}

const source = (doc: Doc, from: MetadataSource): unknown => (typeof from === 'function' ? from(doc) : readPath(doc, from))

/** The raw values of every mapped field, before references are looked up. */
export function mappedValues(doc: Doc, mapping: MetadataMapping = {}, tags?: MetadataSource): unknown[] {
  const out: unknown[] = []
  for (const key of SYSTEM_KEYS) {
    const from = mapping[key]
    if (from) out.push(source(doc, from))
  }
  for (const from of Object.values(mapping.custom ?? {})) out.push(source(doc, from))
  if (tags) out.push(source(doc, tags))
  return out
}

/**
 * The metadata patch for a document: every mapped key, `null` when its field is empty,
 * so a field cleared in Sanity is cleared in VocalStack. `refs` holds the titles of
 * referenced documents (`referencesIn` + one query).
 */
export function metadataFor(doc: Doc, mapping: MetadataMapping = {}, refs: Map<string, string> = new Map()): MetadataPatch {
  const out: MetadataPatch = {}
  for (const key of SYSTEM_KEYS) {
    let from = mapping[key]
    if (key === 'externalId') {
      if (from === false) continue
      if (from === undefined) {
        const id = typeof doc._id === 'string' ? doc._id.replace(/^drafts\./, '') : ''
        out.externalId = id || null
        continue
      }
    }
    if (!from) continue
    const v = source(doc, from)
    if (key === 'episode') out.episode = number(v)
    else if (key === 'recordedAt') {
      const s = typeof v === 'string' ? v.trim() : v instanceof Date ? v.toISOString() : ''
      out.recordedAt = s || null
    } else out[key] = text(v, refs)
  }
  const customs = Object.entries(mapping.custom ?? {})
  if (customs.length) out.custom = Object.fromEntries(customs.map(([k, from]) => [k, custom(source(doc, from), refs)]))
  return out
}

/** Tag names from the tags source: a comma-separated string, a list of strings, references or objects. Unique, any case, at most 40 characters each. */
export function tagsFor(doc: Doc, from: MetadataSource | undefined, refs: Map<string, string> = new Map()): string[] {
  if (!from) return []
  const v = source(doc, from)
  const raw = typeof v === 'string' ? v.split(',') : Array.isArray(v) ? v.map((x) => label(x, refs)) : [label(v, refs)]
  const seen = new Set<string>()
  const out: string[] = []
  for (const name of raw) {
    const n = typeof name === 'string' ? name.trim().slice(0, 40).trim() : ''
    if (!n || seen.has(n.toLowerCase())) continue
    seen.add(n.toLowerCase())
    out.push(n)
  }
  return out
}

/** A stable fingerprint of what was sent, kept on the document to tell when the mapped fields changed. */
export function syncKey(metadata: MetadataPatch, tags: string[]): string {
  const sort = (v: unknown): unknown =>
    v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v as Doc).sort().map((k) => [k, sort((v as Doc)[k])])) : v
  return JSON.stringify([sort(metadata), [...tags].map((t) => t.toLowerCase()).sort()])
}

/** Metadata as lines to show: label and value, system fields first, empty ones left out. */
export function metadataLines(m: TranscriptionMetadata | undefined | null): { key: string; label: string; value: string }[] {
  if (!m) return []
  const lines: { key: string; label: string; value: string }[] = []
  for (const key of SYSTEM_KEYS) {
    const v = m[key]
    if (v !== null && v !== undefined && v !== '') lines.push({ key, label: SYSTEM_LABELS[key], value: String(v) })
  }
  for (const [key, v] of Object.entries(m.custom ?? {})) {
    if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) continue
    lines.push({ key: `custom.${key}`, label: key, value: Array.isArray(v) ? v.join(', ') : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v) })
  }
  return lines
}
