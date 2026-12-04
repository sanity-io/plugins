/**
 * Metadata and tags: which document fields become a VocalStack transcription's
 * metadata (`Transcription.metadata`) and tags. Read in the Studio, sent to the
 * handler with Transcribe and again whenever the mapped fields change. No Sanity
 * imports: the server handler and the tests read it too.
 */
/** The eight metadata fields every VocalStack workspace has. */
export declare const SYSTEM_KEYS: readonly ["recordedAt", "location", "event", "description", "externalId", "externalUrl", "episode", "license"];
export type SystemKey = (typeof SYSTEM_KEYS)[number];
export declare const SYSTEM_LABELS: Record<SystemKey, string>;
type Doc = Record<string, unknown>;
/**
 * Where a value comes from: a field path in the document (`'venue'`, `'venue.name'`,
 * a reference reads as the referenced document's title or name), or a function of the document.
 */
export type MetadataSource = ((document: Doc) => unknown) | string;
export type MetadataMapping = Partial<Record<Exclude<SystemKey, 'externalId'>, MetadataSource>> & {
    /** Default: the document's id (without `drafts.`). `false` leaves it unset. */
    externalId?: false | MetadataSource;
    /** The workspace's own fields, by key (`metadata.custom.<key>`). An unknown key makes the field in VocalStack. */
    custom?: Record<string, MetadataSource>;
};
/** A custom value: what VocalStack keeps under `metadata.custom`. */
export type CustomValue = boolean | null | number | string | string[];
/** What the Studio sends: the mapped keys, `null` for one that is empty (VocalStack clears it). */
export type MetadataPatch = Partial<Record<SystemKey, null | number | string>> & {
    custom?: Record<string, CustomValue>;
};
/** A transcription's metadata as VocalStack returns it. */
export type TranscriptionMetadata = Partial<Record<SystemKey, null | number | string>> & {
    custom?: Record<string, boolean | number | string | string[]>;
};
/** A tag on a transcription. */
export type TagRef = {
    color?: string;
    id: string;
    name: string;
};
export type Reference = {
    _ref: string;
};
/** `a.b.c` in a document. */
export declare function readPath(doc: Doc, path: string): unknown;
/** Every reference found in these values (one level into arrays), for one lookup. */
export declare function referencesIn(values: unknown[]): string[];
/** The raw values of every mapped field, before references are looked up. */
export declare function mappedValues(doc: Doc, mapping?: MetadataMapping, tags?: MetadataSource): unknown[];
/**
 * The metadata patch for a document: every mapped key, `null` when its field is empty,
 * so a field cleared in Sanity is cleared in VocalStack. `refs` holds the titles of
 * referenced documents (`referencesIn` + one query).
 */
export declare function metadataFor(doc: Doc, mapping?: MetadataMapping, refs?: Map<string, string>): MetadataPatch;
/** Tag names from the tags source: a comma-separated string, a list of strings, references or objects. Unique, any case, at most 40 characters each. */
export declare function tagsFor(doc: Doc, from: MetadataSource | undefined, refs?: Map<string, string>): string[];
/** A stable fingerprint of what was sent, kept on the document to tell when the mapped fields changed. */
export declare function syncKey(metadata: MetadataPatch, tags: string[]): string;
/** Metadata as lines to show: label and value, system fields first, empty ones left out. */
export declare function metadataLines(m: TranscriptionMetadata | undefined | null): {
    key: string;
    label: string;
    value: string;
}[];
export {};
