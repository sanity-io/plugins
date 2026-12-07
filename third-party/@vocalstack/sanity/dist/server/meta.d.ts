import type { MetadataPatch, TagRef, TranscriptionMetadata } from '../metadata.js';
import { type Transcription, type VocalStackAPI } from '../api.js';
/** What the field shows and keeps after a send: VocalStack's metadata and tags, and the tag names the plugin put on. */
export type Synced = {
    metadata: TranscriptionMetadata;
    sentTags: string[];
    tags: TagRef[];
    warning?: string;
};
export declare const clashMessage: (externalId: unknown) => string;
/** Leave out what a new transcription has nothing to clear: empty keys. */
export declare function forCreate(metadata: MetadataPatch | undefined): MetadataPatch | undefined;
/**
 * Make the transcription with its metadata. An external ID another transcription has:
 * when that is this field's previous transcription (Transcribe again), the ID moves to
 * the new one; otherwise the new one is made without it, and the answer says so.
 */
export declare function createWithMetadata(make: (metadata: MetadataPatch | undefined, attempt: number) => Promise<Transcription>, api: VocalStackAPI, metadata: MetadataPatch | undefined, previousTranscriptionId?: string): Promise<{
    tx: Transcription;
    warning?: string;
}>;
/** Change the metadata; an external ID that clashes is left out (and said). */
export declare function updateMetadata(api: VocalStackAPI, transcriptionId: string, metadata: MetadataPatch): Promise<{
    tx: Transcription;
    warning?: string;
}>;
/** The account's tag for each name (any case), made when there is none. */
export declare function resolveTags(api: VocalStackAPI, names: string[]): Promise<TagRef[]>;
/**
 * Put the document's tags on the transcription and take off the ones the plugin put on
 * before that the document no longer has. Tags added in VocalStack stay.
 */
export declare function syncTags(api: VocalStackAPI, tx: Transcription, wanted: string[], previouslySent?: string[]): Promise<TagRef[]>;
