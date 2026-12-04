/**
 * Metadata and tags: which document fields become a VocalStack transcription's
 * metadata (`Transcription.metadata`) and tags. Read in the Studio, sent to the
 * handler with Transcribe and again whenever the mapped fields change. No Sanity
 * imports: the server handler and the tests read it too.
 */
/** The eight metadata fields every VocalStack workspace has. */
export const SYSTEM_KEYS = ['recordedAt', 'location', 'event', 'description', 'externalId', 'externalUrl', 'episode', 'license'];
export const SYSTEM_LABELS = {
    description: 'Description',
    episode: 'Episode',
    event: 'Event',
    externalId: 'External ID',
    externalUrl: 'External URL',
    license: 'License',
    location: 'Location',
    recordedAt: 'Recorded',
};
const isRef = (v) => Boolean(v) && typeof v === 'object' && typeof v._ref === 'string';
/** `a.b.c` in a document. */
export function readPath(doc, path) {
    let v = doc;
    for (const part of path.split('.')) {
        if (v === null || v === undefined || typeof v !== 'object')
            return undefined;
        v = v[part];
    }
    return v;
}
/** Every reference found in these values (one level into arrays), for one lookup. */
export function referencesIn(values) {
    const out = new Set();
    for (const v of values)
        for (const x of Array.isArray(v) ? v : [v])
            if (isRef(x))
                out.add(x._ref.replace(/^drafts\./, ''));
    return [...out];
}
/** Portable Text blocks → plain text; other objects → their title, name, label or value. */
function label(v, refs) {
    if (v === null || v === undefined)
        return undefined;
    if (typeof v === 'string')
        return v.trim() || undefined;
    if (typeof v === 'number' || typeof v === 'boolean')
        return String(v);
    if (isRef(v))
        return refs.get(v._ref.replace(/^drafts\./, ''));
    if (typeof v === 'object') {
        const o = v;
        if (o._type === 'block' && Array.isArray(o.children)) {
            return o.children.map((c) => (typeof c.text === 'string' ? c.text : '')).join('').trim() || undefined;
        }
        if (o._type === 'slug' && typeof o.current === 'string')
            return o.current || undefined;
        for (const k of ['title', 'name', 'label', 'value'])
            if (typeof o[k] === 'string' && o[k].trim())
                return o[k].trim();
    }
    return undefined;
}
function text(v, refs) {
    if (Array.isArray(v)) {
        const blocks = v.every((x) => x && typeof x === 'object' && x._type === 'block');
        const parts = v.map((x) => label(x, refs)).filter((s) => Boolean(s));
        return parts.length ? parts.join(blocks ? '\n\n' : ', ') : null;
    }
    return label(v, refs) ?? null;
}
function number(v) {
    if (typeof v === 'number')
        return Number.isFinite(v) ? v : null;
    if (typeof v === 'string' && v.trim() && Number.isFinite(Number(v)))
        return Number(v);
    return null;
}
function custom(v, refs) {
    if (typeof v === 'number')
        return Number.isFinite(v) ? v : null;
    if (typeof v === 'boolean')
        return v;
    if (Array.isArray(v) && !v.every((x) => x && typeof x === 'object' && x._type === 'block')) {
        const list = v.map((x) => label(x, refs)).filter((s) => Boolean(s));
        return list.length ? list : null;
    }
    return text(v, refs);
}
const source = (doc, from) => (typeof from === 'function' ? from(doc) : readPath(doc, from));
/** The raw values of every mapped field, before references are looked up. */
export function mappedValues(doc, mapping = {}, tags) {
    const out = [];
    for (const key of SYSTEM_KEYS) {
        const from = mapping[key];
        if (from)
            out.push(source(doc, from));
    }
    for (const from of Object.values(mapping.custom ?? {}))
        out.push(source(doc, from));
    if (tags)
        out.push(source(doc, tags));
    return out;
}
/**
 * The metadata patch for a document: every mapped key, `null` when its field is empty,
 * so a field cleared in Sanity is cleared in VocalStack. `refs` holds the titles of
 * referenced documents (`referencesIn` + one query).
 */
export function metadataFor(doc, mapping = {}, refs = new Map()) {
    const out = {};
    for (const key of SYSTEM_KEYS) {
        let from = mapping[key];
        if (key === 'externalId') {
            if (from === false)
                continue;
            if (from === undefined) {
                const id = typeof doc._id === 'string' ? doc._id.replace(/^drafts\./, '') : '';
                out.externalId = id || null;
                continue;
            }
        }
        if (!from)
            continue;
        const v = source(doc, from);
        if (key === 'episode')
            out.episode = number(v);
        else if (key === 'recordedAt') {
            const s = typeof v === 'string' ? v.trim() : v instanceof Date ? v.toISOString() : '';
            out.recordedAt = s || null;
        }
        else
            out[key] = text(v, refs);
    }
    const customs = Object.entries(mapping.custom ?? {});
    if (customs.length)
        out.custom = Object.fromEntries(customs.map(([k, from]) => [k, custom(source(doc, from), refs)]));
    return out;
}
/** Tag names from the tags source: a comma-separated string, a list of strings, references or objects. Unique, any case, at most 40 characters each. */
export function tagsFor(doc, from, refs = new Map()) {
    if (!from)
        return [];
    const v = source(doc, from);
    const raw = typeof v === 'string' ? v.split(',') : Array.isArray(v) ? v.map((x) => label(x, refs)) : [label(v, refs)];
    const seen = new Set();
    const out = [];
    for (const name of raw) {
        const n = typeof name === 'string' ? name.trim().slice(0, 40).trim() : '';
        if (!n || seen.has(n.toLowerCase()))
            continue;
        seen.add(n.toLowerCase());
        out.push(n);
    }
    return out;
}
/** A stable fingerprint of what was sent, kept on the document to tell when the mapped fields changed. */
export function syncKey(metadata, tags) {
    const sort = (v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort(v[k])])) : v;
    return JSON.stringify([sort(metadata), [...tags].map((t) => t.toLowerCase()).sort()]);
}
/** Metadata as lines to show: label and value, system fields first, empty ones left out. */
export function metadataLines(m) {
    if (!m)
        return [];
    const lines = [];
    for (const key of SYSTEM_KEYS) {
        const v = m[key];
        if (v !== null && v !== undefined && v !== '')
            lines.push({ key, label: SYSTEM_LABELS[key], value: String(v) });
    }
    for (const [key, v] of Object.entries(m.custom ?? {})) {
        if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length))
            continue;
        lines.push({ key: `custom.${key}`, label: key, value: Array.isArray(v) ? v.join(', ') : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v) });
    }
    return lines;
}
