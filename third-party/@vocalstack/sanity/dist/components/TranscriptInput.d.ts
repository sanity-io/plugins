import type { ObjectInputProps, Path } from 'sanity';
import type { VocalStackPluginOptions, VocalStackTranscript } from '../types.js';
/** How long the mapped fields must stay unchanged before they are sent to VocalStack again. */
export declare const METADATA_SYNC_MS = 1500;
/** `['body', { _key: 'a1' }, 'transcript']` → `body[_key=="a1"].transcript`, for the job's idempotency key. */
export declare const pathString: (path: Path) => string;
export declare function TranscriptInput(props: ObjectInputProps<VocalStackTranscript> & {
    pluginOptions: VocalStackPluginOptions;
}): import("react").JSX.Element;
