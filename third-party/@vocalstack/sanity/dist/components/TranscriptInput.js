import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge, Box, Button, Card, Flex, Text, TextArea } from '@sanity/ui';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { set, setIfMissing, unset, useFormValue } from 'sanity';
import { desiredFor, findAudio, jobName, POLL_MS, restored, siblingFileRefs, TRANSCRIPT_TYPE } from '../core.js';
import { metadataLines } from '../metadata.js';
import { HandlerError, useConnection, useHandler } from '../handler.js';
import { transcriptText } from '../text.js';
import { NOT_IN_WORKSPACE } from '../wire.js';
import { Logo, useAccent } from './Brand.js';
import { WorkspaceMark } from './WorkspaceMark.js';
/** 2433.0 → "40:33", 4000 → "1:06:40". */
const clock = (s) => {
    const t = Math.floor(s);
    const [h, m, sec] = [Math.floor(t / 3600), Math.floor((t % 3600) / 60), t % 60];
    return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(sec).padStart(2, '0')}`;
};
/** How long the mapped fields must stay unchanged before they are sent to VocalStack again. */
export const METADATA_SYNC_MS = 1500;
const PHASES = {
    extracting: 'Extracting audio',
    fetching: 'Fetching the file',
    queued: 'Queued',
    transcribing: 'Transcribing',
};
/** `['body', { _key: 'a1' }, 'transcript']` → `body[_key=="a1"].transcript`, for the job's idempotency key. */
export const pathString = (path) => path
    .map((p, i) => (typeof p === 'string' ? (i ? `.${p}` : p) : typeof p === 'number' ? `[${p}]` : Array.isArray(p) ? `[${p.join(':')}]` : `[_key=="${p._key}"]`))
    .join('');
export function TranscriptInput(props) {
    const { onChange, path, pluginOptions: options, readOnly, schemaType, value } = props;
    const accent = useAccent();
    const { call, client } = useHandler(options);
    const connection = useConnection(call);
    const document = useFormValue([]);
    // The object holding this field: the document itself, or an object field inside it.
    const parent = useFormValue(path.slice(0, -1));
    const fieldOptions = schemaType.options;
    const audioField = fieldOptions?.audioField;
    const refs = siblingFileRefs(parent, audioField);
    const refsKey = refs.join(',');
    const [asset, setAsset] = useState();
    useEffect(() => {
        let live = true;
        setAsset(undefined);
        findAudio(client, refsKey ? refsKey.split(',') : []).then((a) => live && setAsset(a ?? null), () => live && setAsset(null));
        return () => {
            live = false;
        };
    }, [client, refsKey]);
    const [starting, setStarting] = useState(false);
    const [stopping, setStopping] = useState(false);
    const [progress, setProgress] = useState({});
    const [error, setError] = useState();
    // The transcription this field was following, when the connected workspace does not have it:
    // VOCALSTACK_API_KEY now belongs to another workspace. The field offers Transcribe again.
    const [lost, setLost] = useState();
    const [changing, setChanging] = useState(false);
    // A short note after a job ends. Inline rather than a toast: Sanity UI moved its toasts between versions.
    const [notice, setNotice] = useState();
    useEffect(() => {
        if (!notice)
            return;
        const t = setTimeout(() => setNotice(undefined), 5000);
        return () => clearTimeout(t);
    }, [notice]);
    const valueRef = useRef(value);
    valueRef.current = value;
    // What VocalStack has as this transcription's metadata and tags, and a note about what was left out.
    const [details, setDetails] = useState();
    const [warning, setWarning] = useState();
    const [sending, setSending] = useState(false);
    const sendingRef = useRef(false);
    /** Write fields of the transcript object (null removes one). */
    const apply = useCallback((fields) => {
        if (readOnly)
            return;
        onChange([
            setIfMissing({ _type: TRANSCRIPT_TYPE }),
            ...Object.entries(fields).map(([k, v]) => (v === null || v === undefined ? unset([k]) : set(v, [k]))),
        ]);
    }, [onChange, readOnly]);
    const finish = useCallback((outcome) => {
        apply(outcome.kind === 'stopped' ? restored(valueRef.current) : outcome.save);
        setProgress({});
        if (outcome.kind === 'stopped')
            setNotice('Transcription stopped.');
        else if (outcome.kind === 'done')
            setNotice('Transcript ready.');
    }, [apply]);
    // Follow a running job, also one started before a reload or from the document action:
    // transcriptionId and status are saved on the document.
    const status = value?.status ?? 'idle';
    const transcriptionId = value?.transcriptionId;
    useEffect(() => {
        if (status !== 'processing' || !transcriptionId)
            return;
        let cancelled = false;
        let timer;
        const tick = async () => {
            try {
                const outcome = await call(`/transcriptions/${encodeURIComponent(transcriptionId)}/job`);
                if (cancelled)
                    return;
                setError(undefined);
                if (outcome.kind === 'processing') {
                    setProgress(outcome);
                    timer = setTimeout(tick, POLL_MS);
                }
                else
                    finish(outcome);
            }
            catch (err) {
                if (cancelled)
                    return;
                if (err instanceof HandlerError && err.code === NOT_IN_WORKSPACE)
                    setLost(transcriptionId);
                // A network blip or a server hiccup should not end the wait; anything refused should.
                if (err instanceof HandlerError && err.status && err.status < 500)
                    return setError(err.message);
                if (err instanceof HandlerError && err.status)
                    setError(err.message);
                timer = setTimeout(tick, POLL_MS * 2);
            }
        };
        void tick();
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [call, finish, status, transcriptionId]);
    const transcribe = async () => {
        if (!asset)
            return;
        setError(undefined);
        setNotice(undefined);
        setStarting(true);
        setProgress({});
        try {
            const desired = await desiredFor(client, document, fieldOptions);
            const body = {
                assetId: asset._id,
                documentId: document._id,
                fieldPath: pathString(path),
                metadata: desired.metadata,
                name: jobName(document, asset),
                previousTranscriptionId: transcriptionId ?? undefined,
                tags: desired.tags,
            };
            const started = await call('/transcriptions', { body, method: 'POST' });
            setWarning(started.warning);
            setDetails(undefined);
            apply({
                error: null,
                metadataSync: desired.key,
                recordingId: null,
                sentTags: started.sentTags ?? [],
                status: started.status,
                transcriptionId: started.transcriptionId,
            });
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setStarting(false);
        }
    };
    /** Stop the job. The field goes back to how it was; VocalStack keeps what it heard so far. */
    const stop = async () => {
        if (!transcriptionId)
            return;
        if (!window.confirm('Stop transcribing? What VocalStack has transcribed so far stays in your VocalStack dashboard.'))
            return;
        setStopping(true);
        try {
            const outcome = await call(`/transcriptions/${encodeURIComponent(transcriptionId)}/stop`, { method: 'POST' });
            if (outcome.kind !== 'processing')
                finish(outcome);
        }
        catch (err) {
            if (err instanceof HandlerError && err.code === NOT_IN_WORKSPACE)
                setLost(transcriptionId);
            setError(err.message);
        }
        finally {
            setStopping(false);
        }
    };
    const connected = Boolean(connection?.connected);
    const followable = Boolean(transcriptionId) && lost !== transcriptionId;
    /** Send the document's metadata and tags to VocalStack again. */
    const send = useCallback(async (desired) => {
        if (!transcriptionId || sendingRef.current)
            return;
        sendingRef.current = true;
        setSending(true);
        try {
            const body = { metadata: desired.metadata, previousTags: valueRef.current?.sentTags ?? [], tags: desired.tags };
            const answer = await call(`/transcriptions/${encodeURIComponent(transcriptionId)}/metadata`, { body, method: 'POST' });
            setDetails(answer);
            setWarning(answer.warning);
            apply({ metadataSync: desired.key, sentTags: answer.sentTags ?? desired.tags });
        }
        catch (err) {
            if (err instanceof HandlerError && err.code === NOT_IN_WORKSPACE)
                setLost(transcriptionId);
            else
                setWarning(`The metadata was not sent to VocalStack: ${err.message}`);
        }
        finally {
            sendingRef.current = false;
            setSending(false);
        }
    }, [apply, call, transcriptionId]);
    // What VocalStack has now, to show under the transcript.
    useEffect(() => {
        if (!connected || !followable || !transcriptionId)
            return;
        let live = true;
        call(`/transcriptions/${encodeURIComponent(transcriptionId)}`).then((d) => live && setDetails(d), (err) => live && err instanceof HandlerError && err.code === NOT_IN_WORKSPACE && setLost(transcriptionId));
        return () => {
            live = false;
        };
    }, [call, connected, followable, transcriptionId]);
    // The mapped fields changed since they were last sent: send them again once the editor pauses.
    // A transcript made before metadata (no metadataSync) waits for "Send metadata".
    const synced = value?.metadataSync;
    useEffect(() => {
        if (!connected || !followable || readOnly || !synced)
            return;
        let live = true;
        const timer = setTimeout(() => {
            desiredFor(client, document, fieldOptions).then((desired) => {
                if (live && desired.key !== valueRef.current?.metadataSync)
                    void send(desired);
            }, () => undefined);
        }, METADATA_SYNC_MS);
        return () => {
            live = false;
            clearTimeout(timer);
        };
    }, [client, connected, document, fieldOptions, followable, readOnly, send, synced]);
    // A job saved without a transcription id cannot be followed: offer Transcribe again.
    const isLost = status === 'processing' && (!transcriptionId || lost === transcriptionId);
    const busy = status === 'processing' && !isLost;
    const workspace = connection?.connected ? connection.workspace : undefined;
    const shownError = error ?? (status === 'failed' ? (value?.error ?? undefined) : undefined);
    const partialText = useMemo(() => (busy && progress.partial?.length ? transcriptText(progress.partial) : undefined), [busy, progress.partial]);
    const muted = { muted: true, size: 1 };
    let action;
    if (!connection)
        action = _jsx(Text, { ...muted, children: "Checking the VocalStack connection\u2026" });
    else if (!connection.connected) {
        action = (_jsx(Card, { padding: 2, radius: 2, tone: "caution", children: _jsx(Text, { size: 1, children: connection.error ?? 'VocalStack is not connected.' }) }));
    }
    else if (asset === undefined && refs.length)
        action = _jsx(Text, { ...muted, children: "Looking for the audio file\u2026" });
    else if (!asset && !busy)
        action = _jsx(Text, { ...muted, children: refs.length ? 'Only audio files can be transcribed.' : 'Add an audio file, then transcribe.' });
    else {
        action = (_jsxs(Flex, { gap: 2, wrap: "wrap", children: [_jsx(Button, { disabled: busy || starting || readOnly || !asset, onClick: transcribe, text: busy || starting ? 'Transcribing…' : status === 'done' || isLost ? 'Transcribe again' : 'Transcribe', tone: "primary" }), busy && _jsx(Button, { disabled: stopping || readOnly, mode: "ghost", onClick: stop, text: stopping ? 'Stopping…' : 'Stop' })] }));
    }
    return (_jsx(Card, { border: true, padding: 3, radius: 2, children: _jsxs(Flex, { direction: "column", gap: 3, children: [_jsxs(Flex, { align: "center", gap: 3, justify: "space-between", wrap: "wrap", children: [_jsx(Logo, { height: 14 }), workspace && (_jsxs(Flex, { align: "center", "data-testid": "vocalstack-workspace", gap: 2, style: { minWidth: 0 }, children: [_jsx(Text, { ...muted, children: "Workspace" }), _jsx(WorkspaceMark, { size: 18, workspace: workspace }), _jsx(Text, { size: 1, textOverflow: "ellipsis", weight: "medium", children: workspace.name }), _jsx(Button, { "aria-expanded": changing, fontSize: 1, mode: "bleed", onClick: () => setChanging((c) => !c), padding: 2, text: "Change" })] }))] }), workspace && changing && (_jsx(Card, { border: true, padding: 2, radius: 2, children: _jsxs(Text, { ...muted, children: ["Transcriptions made here go to the workspace this Studio\u2019s VocalStack API key was made in. To use another workspace, set ", _jsx("code", { children: "VOCALSTACK_API_KEY" }), ' ', "where the VocalStack handler runs to a key made in that workspace: in the VocalStack Dashboard, switch to the workspace, then Developers \u2192 API keys."] }) })), action, busy && (_jsxs(Flex, { direction: "column", gap: 2, children: [_jsxs(Text, { ...muted, children: [PHASES[progress.phase ?? 'queued'] ?? progress.phase, progress.progress ? ` · ${progress.progress}%` : '…', progress.audio?.totalS ? ` · ${clock(progress.audio.processedS)} of ${clock(progress.audio.totalS)}` : ''] }), _jsx(Card, { radius: 1, style: { height: 4, overflow: 'hidden' }, tone: "transparent", children: _jsx("div", { style: { background: accent, height: '100%', transition: 'width .4s', width: `${progress.progress || 2}%` } }) })] })), notice && (_jsx(Card, { padding: 2, radius: 2, tone: "positive", children: _jsx(Text, { size: 1, children: notice }) })), !busy && status === 'done' && !shownError && (_jsxs(Text, { ...muted, children: ["Transcribed", value?.language ? ` (${value.language})` : '', value?.sentences?.length ? ` · ${value.sentences.length} sentences with timings` : '', "."] })), warning && (_jsx(Card, { padding: 2, radius: 2, tone: "caution", children: _jsx(Text, { size: 1, children: warning }) })), followable && connected && (details || !synced) && (_jsxs(Flex, { "data-testid": "vocalstack-metadata", direction: "column", gap: 2, children: [details?.tags.length ? (_jsx(Flex, { gap: 1, wrap: "wrap", children: details.tags.map((t) => (_jsx(Badge, { children: t.name }, t.id))) })) : null, metadataLines(details?.metadata).map((line) => (_jsxs(Text, { size: 1, children: [_jsxs("span", { style: { opacity: 0.65 }, children: [line.label, ":"] }), " ", line.value] }, line.key))), !synced && !readOnly && (_jsx(Flex, { children: _jsx(Button, { disabled: sending, fontSize: 1, mode: "ghost", onClick: () => desiredFor(client, document, fieldOptions).then(send, (err) => setWarning(err.message)), text: sending ? 'Sending…' : 'Send metadata and tags to VocalStack' }) }))] })), shownError && (_jsx(Card, { padding: 2, radius: 2, tone: "critical", children: _jsx(Text, { size: 1, children: shownError }) })), (partialText || value?.transcript) && (_jsx(Box, { children: _jsx(TextArea, { onChange: (e) => {
                            const text = e.currentTarget.value;
                            onChange([setIfMissing({ _type: TRANSCRIPT_TYPE }), text ? set(text, ['transcript']) : unset(['transcript'])]);
                        }, readOnly: readOnly || Boolean(partialText), rows: 10, value: partialText ?? value?.transcript ?? '' }) }))] }) }));
}
