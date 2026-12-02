import type { ObjectInputProps, Path, SanityDocument } from 'sanity'

import { Badge, Box, Button, Card, Flex, Text, TextArea } from '@sanity/ui'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { set, setIfMissing, unset, useFormValue } from 'sanity'

import type { AudioAsset, TranscriptFieldOptions, TranscriptSentence, VocalStackPluginOptions, VocalStackTranscript } from '../types.js'

import type { DetailsResponse, JobOutcome, StartRequest, StartResponse, SyncRequest } from '../wire.js'

import { desiredFor, findAudio, jobName, POLL_MS, restored, siblingFileRefs, TRANSCRIPT_TYPE } from '../core.js'
import { metadataLines } from '../metadata.js'
import { HandlerError, useConnection, useHandler } from '../handler.js'
import { transcriptText } from '../text.js'
import { NOT_IN_WORKSPACE } from '../wire.js'
import { Logo, useAccent } from './Brand.js'
import { WorkspaceMark } from './WorkspaceMark.js'

/** 2433.0 → "40:33", 4000 → "1:06:40". */
const clock = (s: number) => {
  const t = Math.floor(s)
  const [h, m, sec] = [Math.floor(t / 3600), Math.floor((t % 3600) / 60), t % 60]
  return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(sec).padStart(2, '0')}`
}

/** How long the mapped fields must stay unchanged before they are sent to VocalStack again. */
export const METADATA_SYNC_MS = 1500

const PHASES: Record<string, string> = {
  extracting: 'Extracting audio',
  fetching: 'Fetching the file',
  queued: 'Queued',
  transcribing: 'Transcribing',
}

/** `['body', { _key: 'a1' }, 'transcript']` → `body[_key=="a1"].transcript`, for the job's idempotency key. */
export const pathString = (path: Path) =>
  path
    .map((p, i) => (typeof p === 'string' ? (i ? `.${p}` : p) : typeof p === 'number' ? `[${p}]` : Array.isArray(p) ? `[${p.join(':')}]` : `[_key=="${p._key}"]`))
    .join('')

type Progress = Extract<JobOutcome, { kind: 'processing' }>

export function TranscriptInput(props: ObjectInputProps<VocalStackTranscript> & { pluginOptions: VocalStackPluginOptions }) {
  const { onChange, path, pluginOptions: options, readOnly, schemaType, value } = props
  const accent = useAccent()
  const { call, client } = useHandler(options)
  const connection = useConnection(call)

  const document = useFormValue([]) as SanityDocument
  // The object holding this field: the document itself, or an object field inside it.
  const parent = useFormValue(path.slice(0, -1)) as Record<string, unknown> | undefined
  const fieldOptions = schemaType.options as TranscriptFieldOptions | undefined
  const audioField = fieldOptions?.audioField
  const refs = siblingFileRefs(parent, audioField)
  const refsKey = refs.join(',')

  const [asset, setAsset] = useState<AudioAsset | null>()
  useEffect(() => {
    let live = true
    setAsset(undefined)
    findAudio(client, refsKey ? refsKey.split(',') : []).then(
      (a) => live && setAsset(a ?? null),
      () => live && setAsset(null),
    )
    return () => {
      live = false
    }
  }, [client, refsKey])

  const [starting, setStarting] = useState(false)
  const [stopping, setStopping] = useState(false)
  const [progress, setProgress] = useState<Partial<Progress>>({})
  const [error, setError] = useState<string>()
  // The transcription this field was following, when the connected workspace does not have it:
  // VOCALSTACK_API_KEY now belongs to another workspace. The field offers Transcribe again.
  const [lost, setLost] = useState<string>()
  const [changing, setChanging] = useState(false)
  // A short note after a job ends. Inline rather than a toast: Sanity UI moved its toasts between versions.
  const [notice, setNotice] = useState<string>()
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(undefined), 5000)
    return () => clearTimeout(t)
  }, [notice])
  const valueRef = useRef(value)
  valueRef.current = value
  // What VocalStack has as this transcription's metadata and tags, and a note about what was left out.
  const [details, setDetails] = useState<DetailsResponse>()
  const [warning, setWarning] = useState<string>()
  const [sending, setSending] = useState(false)
  const sendingRef = useRef(false)

  /** Write fields of the transcript object (null removes one). */
  const apply = useCallback(
    (fields: VocalStackTranscript) => {
      if (readOnly) return
      onChange([
        setIfMissing({ _type: TRANSCRIPT_TYPE }),
        ...Object.entries(fields).map(([k, v]) => (v === null || v === undefined ? unset([k]) : set(v, [k]))),
      ])
    },
    [onChange, readOnly],
  )

  const finish = useCallback(
    (outcome: Exclude<JobOutcome, Progress>) => {
      apply(outcome.kind === 'stopped' ? restored(valueRef.current) : outcome.save)
      setProgress({})
      if (outcome.kind === 'stopped') setNotice('Transcription stopped.')
      else if (outcome.kind === 'done') setNotice('Transcript ready.')
    },
    [apply],
  )

  // Follow a running job, also one started before a reload or from the document action:
  // transcriptionId and status are saved on the document.
  const status = value?.status ?? 'idle'
  const transcriptionId = value?.transcriptionId
  useEffect(() => {
    if (status !== 'processing' || !transcriptionId) return
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const tick = async () => {
      try {
        const outcome = await call<JobOutcome>(`/transcriptions/${encodeURIComponent(transcriptionId)}/job`)
        if (cancelled) return
        setError(undefined)
        if (outcome.kind === 'processing') {
          setProgress(outcome)
          timer = setTimeout(tick, POLL_MS)
        } else finish(outcome)
      } catch (err) {
        if (cancelled) return
        if (err instanceof HandlerError && err.code === NOT_IN_WORKSPACE) setLost(transcriptionId)
        // A network blip or a server hiccup should not end the wait; anything refused should.
        if (err instanceof HandlerError && err.status && err.status < 500) return setError(err.message)
        if (err instanceof HandlerError && err.status) setError(err.message)
        timer = setTimeout(tick, POLL_MS * 2)
      }
    }
    void tick()
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [call, finish, status, transcriptionId])

  const transcribe = async () => {
    if (!asset) return
    setError(undefined)
    setNotice(undefined)
    setStarting(true)
    setProgress({})
    try {
      const desired = await desiredFor(client, document, fieldOptions)
      const body: StartRequest = {
        assetId: asset._id,
        documentId: document._id,
        fieldPath: pathString(path),
        metadata: desired.metadata,
        name: jobName(document, asset),
        previousTranscriptionId: transcriptionId ?? undefined,
        tags: desired.tags,
      }
      const started = await call<StartResponse>('/transcriptions', { body, method: 'POST' })
      setWarning(started.warning)
      setDetails(undefined)
      apply({
        error: null,
        metadataSync: desired.key,
        recordingId: null,
        sentTags: started.sentTags ?? [],
        status: started.status,
        transcriptionId: started.transcriptionId,
      })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setStarting(false)
    }
  }

  /** Stop the job. The field goes back to how it was; VocalStack keeps what it heard so far. */
  const stop = async () => {
    if (!transcriptionId) return
    if (!window.confirm('Stop transcribing? What VocalStack has transcribed so far stays in your VocalStack dashboard.')) return
    setStopping(true)
    try {
      const outcome = await call<JobOutcome>(`/transcriptions/${encodeURIComponent(transcriptionId)}/stop`, { method: 'POST' })
      if (outcome.kind !== 'processing') finish(outcome)
    } catch (err) {
      if (err instanceof HandlerError && err.code === NOT_IN_WORKSPACE) setLost(transcriptionId)
      setError((err as Error).message)
    } finally {
      setStopping(false)
    }
  }

  const connected = Boolean(connection?.connected)
  const followable = Boolean(transcriptionId) && lost !== transcriptionId

  /** Send the document's metadata and tags to VocalStack again. */
  const send = useCallback(
    async (desired: Awaited<ReturnType<typeof desiredFor>>) => {
      if (!transcriptionId || sendingRef.current) return
      sendingRef.current = true
      setSending(true)
      try {
        const body: SyncRequest = { metadata: desired.metadata, previousTags: valueRef.current?.sentTags ?? [], tags: desired.tags }
        const answer = await call<DetailsResponse>(`/transcriptions/${encodeURIComponent(transcriptionId)}/metadata`, { body, method: 'POST' })
        setDetails(answer)
        setWarning(answer.warning)
        apply({ metadataSync: desired.key, sentTags: answer.sentTags ?? desired.tags })
      } catch (err) {
        if (err instanceof HandlerError && err.code === NOT_IN_WORKSPACE) setLost(transcriptionId)
        else setWarning(`The metadata was not sent to VocalStack: ${(err as Error).message}`)
      } finally {
        sendingRef.current = false
        setSending(false)
      }
    },
    [apply, call, transcriptionId],
  )

  // What VocalStack has now, to show under the transcript.
  useEffect(() => {
    if (!connected || !followable || !transcriptionId) return
    let live = true
    call<DetailsResponse>(`/transcriptions/${encodeURIComponent(transcriptionId)}`).then(
      (d) => live && setDetails(d),
      (err) => live && err instanceof HandlerError && err.code === NOT_IN_WORKSPACE && setLost(transcriptionId),
    )
    return () => {
      live = false
    }
  }, [call, connected, followable, transcriptionId])

  // The mapped fields changed since they were last sent: send them again once the editor pauses.
  // A transcript made before metadata (no metadataSync) waits for "Send metadata".
  const synced = value?.metadataSync
  useEffect(() => {
    if (!connected || !followable || readOnly || !synced) return
    let live = true
    const timer = setTimeout(() => {
      desiredFor(client, document, fieldOptions).then(
        (desired) => {
          if (live && desired.key !== valueRef.current?.metadataSync) void send(desired)
        },
        () => undefined,
      )
    }, METADATA_SYNC_MS)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [client, connected, document, fieldOptions, followable, readOnly, send, synced])

  // A job saved without a transcription id cannot be followed: offer Transcribe again.
  const isLost = status === 'processing' && (!transcriptionId || lost === transcriptionId)
  const busy = status === 'processing' && !isLost
  const workspace = connection?.connected ? connection.workspace : undefined
  const shownError = error ?? (status === 'failed' ? (value?.error ?? undefined) : undefined)
  const partialText = useMemo(() => (busy && progress.partial?.length ? transcriptText(progress.partial as TranscriptSentence[]) : undefined), [busy, progress.partial])
  const muted = { muted: true, size: 1 } as const

  let action: React.ReactNode
  if (!connection) action = <Text {...muted}>Checking the VocalStack connection…</Text>
  else if (!connection.connected) {
    action = (
      <Card padding={2} radius={2} tone="caution">
        <Text size={1}>{connection.error ?? 'VocalStack is not connected.'}</Text>
      </Card>
    )
  } else if (asset === undefined && refs.length) action = <Text {...muted}>Looking for the audio file…</Text>
  else if (!asset && !busy) action = <Text {...muted}>{refs.length ? 'Only audio files can be transcribed.' : 'Add an audio file, then transcribe.'}</Text>
  else {
    action = (
      <Flex gap={2} wrap="wrap">
        <Button
          disabled={busy || starting || readOnly || !asset}
          onClick={transcribe}
          text={busy || starting ? 'Transcribing…' : status === 'done' || isLost ? 'Transcribe again' : 'Transcribe'}
          tone="primary"
        />
        {busy && <Button disabled={stopping || readOnly} mode="ghost" onClick={stop} text={stopping ? 'Stopping…' : 'Stop'} />}
      </Flex>
    )
  }

  return (
    <Card border padding={3} radius={2}>
      <Flex direction="column" gap={3}>
        <Flex align="center" gap={3} justify="space-between" wrap="wrap">
          <Logo height={14} />
          {workspace && (
            <Flex align="center" data-testid="vocalstack-workspace" gap={2} style={{ minWidth: 0 }}>
              <Text {...muted}>Workspace</Text>
              <WorkspaceMark size={18} workspace={workspace} />
              <Text size={1} textOverflow="ellipsis" weight="medium">
                {workspace.name}
              </Text>
              <Button aria-expanded={changing} fontSize={1} mode="bleed" onClick={() => setChanging((c) => !c)} padding={2} text="Change" />
            </Flex>
          )}
        </Flex>
        {workspace && changing && (
          <Card border padding={2} radius={2}>
            <Text {...muted}>
              Transcriptions made here go to the workspace this Studio’s VocalStack API key was made in. To use another workspace, set <code>VOCALSTACK_API_KEY</code>{' '}
              where the VocalStack handler runs to a key made in that workspace: in the VocalStack Dashboard, switch to the workspace, then Developers → API keys.
            </Text>
          </Card>
        )}
        {action}
        {busy && (
          <Flex direction="column" gap={2}>
            <Text {...muted}>
              {PHASES[progress.phase ?? 'queued'] ?? progress.phase}
              {progress.progress ? ` · ${progress.progress}%` : '…'}
              {progress.audio?.totalS ? ` · ${clock(progress.audio.processedS)} of ${clock(progress.audio.totalS)}` : ''}
            </Text>
            <Card radius={1} style={{ height: 4, overflow: 'hidden' }} tone="transparent">
              <div style={{ background: accent, height: '100%', transition: 'width .4s', width: `${progress.progress || 2}%` }} />
            </Card>
          </Flex>
        )}
        {notice && (
          <Card padding={2} radius={2} tone="positive">
            <Text size={1}>{notice}</Text>
          </Card>
        )}
        {!busy && status === 'done' && !shownError && (
          <Text {...muted}>
            Transcribed{value?.language ? ` (${value.language})` : ''}
            {value?.sentences?.length ? ` · ${value.sentences.length} sentences with timings` : ''}.
          </Text>
        )}
        {warning && (
          <Card padding={2} radius={2} tone="caution">
            <Text size={1}>{warning}</Text>
          </Card>
        )}
        {followable && connected && (details || !synced) && (
          <Flex data-testid="vocalstack-metadata" direction="column" gap={2}>
            {details?.tags.length ? (
              <Flex gap={1} wrap="wrap">
                {details.tags.map((t) => (
                  <Badge key={t.id}>
                    {t.name}
                  </Badge>
                ))}
              </Flex>
            ) : null}
            {metadataLines(details?.metadata).map((line) => (
              <Text key={line.key} size={1}>
                <span style={{ opacity: 0.65 }}>{line.label}:</span> {line.value}
              </Text>
            ))}
            {!synced && !readOnly && (
              <Flex>
                <Button
                  disabled={sending}
                  fontSize={1}
                  mode="ghost"
                  onClick={() => desiredFor(client, document, fieldOptions).then(send, (err: Error) => setWarning(err.message))}
                  text={sending ? 'Sending…' : 'Send metadata and tags to VocalStack'}
                />
              </Flex>
            )}
          </Flex>
        )}
        {shownError && (
          <Card padding={2} radius={2} tone="critical">
            <Text size={1}>{shownError}</Text>
          </Card>
        )}
        {(partialText || value?.transcript) && (
          <Box>
            <TextArea
              onChange={(e) => {
                const text = e.currentTarget.value
                onChange([setIfMissing({ _type: TRANSCRIPT_TYPE }), text ? set(text, ['transcript']) : unset(['transcript'])])
              }}
              readOnly={readOnly || Boolean(partialText)}
              rows={10}
              value={partialText ?? value?.transcript ?? ''}
            />
          </Box>
        )}
      </Flex>
    </Card>
  )
}
