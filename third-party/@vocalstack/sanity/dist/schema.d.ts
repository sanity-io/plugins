import type { ObjectDefinition, PreviewConfig } from 'sanity';
import type { VocalStackPluginOptions } from './types.js';
import { TRANSCRIPT_TYPE } from './core.js';
/** Spelled out, so the published types read the same whichever Sanity major built them. */
export type TranscriptTypeDefinition = {
    name: typeof TRANSCRIPT_TYPE;
    type: 'object';
} & Omit<ObjectDefinition, 'preview'> & {
    preview?: PreviewConfig<Record<string, string>, Record<never, any>>;
};
/**
 * `vocalstack.transcript`: an object field to put next to a `file` field. Its input
 * renders the Transcribe button, the progress and the editable transcript; the rest
 * is written by the plugin and readable with GROQ like any field.
 */
export declare const transcriptType: (options: VocalStackPluginOptions) => TranscriptTypeDefinition;
