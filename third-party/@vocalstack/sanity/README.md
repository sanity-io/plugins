# @vocalstack/sanity

VocalStack for [Sanity](https://www.sanity.io) Studio 3 and later: a **Transcribe** button next to every audio file. The transcript is saved on the document as text plus timed sentences.

Read more about the [VocalStack transcription plugin for Sanity](https://vocalstack.com/sanity-transcription-plugin/) on the [VocalStack website](https://vocalstack.com/).

## Install

```sh
npm i @vocalstack/sanity
```

VocalStack API keys are for servers: the API refuses a key sent from a web page. So the plugin has two halves, the Studio plugin and a small server handler that holds the key.

**1. The handler.** A Web-standard `(Request) => Promise<Response>`. In a Next.js app (most Sanity sites have one):

```ts
// app/api/vocalstack/[...path]/route.ts
import { createVocalStackHandler } from '@vocalstack/sanity/server'

const handler = createVocalStackHandler({
  apiKey: process.env.VOCALSTACK_API_KEY, // the default; a vs_key_… key with Read and Write
  sanity: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
    token: process.env.SANITY_API_READ_TOKEN!, // a Viewer token is enough
  },
})

export { handler as GET, handler as OPTIONS, handler as POST }
```

Any other host works the same way: Remix, Hono, Bun, Deno, Cloudflare Workers, a Node server with a Fetch adapter. The handler matches the end of the path, so mount it under any prefix.

**2. The Studio plugin.**

```ts
// sanity.config.ts
import { vocalstack } from '@vocalstack/sanity'

export default defineConfig({
  // …
  plugins: [
    vocalstack({
      handlerURL: 'https://www.example.com/api/vocalstack', // or '/api/vocalstack' for a Studio embedded in the same Next.js app
    }),
  ],
})
```

Then add a transcript field next to the audio:

```ts
defineType({
  name: 'episode',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'audio', type: 'file', options: { accept: 'audio/*' } }),
    defineField({ name: 'transcript', type: 'vocalstack.transcript' }),
  ],
})
```

## What it adds

- **A `vocalstack.transcript` field type**, to put next to a `file` field (at the top level of a document, or inside an object). Its input has:
  - the **workspace** the Studio is connected to, with its icon, at the top of the field (see [Workspace](#workspace));
  - a **Transcribe** button, shown when the sibling file is `audio/*`. It shows progress and survives a reload mid-job, because `transcriptionId` and `status` are saved on the document. **Stop** ends a job you no longer want: the field goes back to how it was (an earlier transcript stays), and VocalStack keeps what it transcribed before the stop.
  - the stored value:
    - `transcript`: text you can edit; paragraphs break on a speaker change or a pause.
    - `sentences`: `[{ start, end, speaker, text }]` in seconds.
    - `status` (`idle`, `processing`, `done` or `failed`), `language`, `error`, `transcriptionId` and `transcribedAt`. Documents saved by 0.2.x also carry a hidden `recordingId`, which is no longer read: a job left running under it is followed by its `transcriptionId`, and one with no `transcriptionId` offers Transcribe again.
- **Metadata and tags** in VocalStack, from the document's own fields (see [Metadata and tags](#metadata-and-tags)): sent with Transcribe, sent again a moment after a mapped field changes, and shown in the field under the transcript.
- **A "Transcribe audio" document action** on every document type with a transcript field. It starts a job for each transcript field next to an audio file; the field follows the job from there.
- **The handler** (`@vocalstack/sanity/server`): `GET …/connection` (`{ connected, account, workspace: { id, name, personal, iconUrl } }`), `POST …/transcriptions`, `GET …/transcriptions/:id` (its metadata and tags), `GET …/transcriptions/:id/job`, `POST …/transcriptions/:id/stop` and `POST …/transcriptions/:id/metadata`.

Like any edit in the Studio, the transcript lands in the draft; publish to make it public. Transcripts are plain fields, so GROQ reads them like any other:

```groq
*[_type == "episode"]{ title, "text": transcript.transcript, "captions": transcript.sentences }
```

## Options

The Studio plugin, `vocalstack({ … })`:

| Option | Default | |
|---|---|---|
| `handlerURL` | required | Where the handler is mounted. The Studio calls only this URL. |

A transcript field, `options: { … }`:

| Option | Default | |
|---|---|---|
| `audioField` | the first sibling `file` field holding `audio/*` | The name of the sibling file field to transcribe. |
| `metadata` | `{}` (only `externalId`) | Which document fields become the transcription's metadata in VocalStack. See [Metadata and tags](#metadata-and-tags). |
| `tags` | none | The field whose values become the transcription's tags. |

The handler, `createVocalStackHandler({ … })`:

| Option | Default | |
|---|---|---|
| `apiKey` | `process.env.VOCALSTACK_API_KEY` | A `vs_key_…` key with Read and Write. |
| `sanity` | required | `{ projectId, dataset, token, apiVersion?, apiHost?, useProjectHostname? }`: the Studio's dataset, and a token that can read it. `apiHost` and `useProjectHostname` work as in `@sanity/client`, for a custom API domain. |
| `spokenLanguage` | auto-detect | A Whisper language code (`en`, `ro`, …). |
| `fileURL` | the asset's URL on Sanity's CDN | `(asset) => string`: the audio's address. Return a signed URL if your assets are private. |
| `allowedOrigins` | any | The Studio origins allowed to call the handler (CORS), e.g. `['https://example.sanity.studio']`. |
| `apiURL` | `https://api.vocalstack.com` | |

**How the audio reaches VocalStack.** The Studio sends the handler the file's asset id; the handler reads the asset from your dataset, checks that it is `audio/*`, and VocalStack fetches it from Sanity's CDN (`POST /v1/transcriptions { url }`). VocalStack does not fetch loopback or private addresses, so for those the handler reads the file and uploads it. The handler calls VocalStack through the [VocalStack JS SDK](https://www.npmjs.com/package/@vocalstack/js-sdk), which installs with the plugin; the Studio's bundle does not include it. The job runs on VocalStack, and the Studio polls the handler every 3 s. The key's workspace is billed per second, with a 5-minute minimum per transcription.

## How the handler knows the caller

The handler only answers someone signed in to the Studio with permission to edit the dataset:

1. The Studio makes a random secret and, with the editor's own Sanity login, creates a document `vocalstack-session.<sha256 of the secret>` (type `vocalstack.session`).
2. Every call to the handler carries `Authorization: Bearer <secret>`. The handler hashes it and looks the document up with its own token; a session is good for 12 hours from the document's `_updatedAt`.

Only someone who can write to the dataset can create a session. The id has a dot in it, so Sanity never serves it to unauthenticated requests, even from a public dataset; project members who can read the dataset see the hash, never the secret. Expired sessions are swept by the Studio. The handler keeps no cookies, so CORS from any origin is safe; `allowedOrigins` narrows it further.

The VocalStack key never reaches a browser: it lives in the handler's environment only. Anyone who can edit the dataset can start, follow and stop transcriptions in that key's workspace.

## Metadata and tags

A VocalStack transcription carries metadata (eight fields every workspace has, and the workspace's own) and tags. Map the document's fields to them on the transcript field:

```ts
defineField({
  name: 'transcript',
  type: 'vocalstack.transcript',
  options: {
    metadata: {
      recordedAt: 'date',            // a date or datetime field
      location: 'venue.name',        // a dotted path
      event: 'event',                // a reference reads as the document's title or name
      description: 'summary',        // Portable Text reads as plain text
      episode: 'number',             // a number
      externalUrl: (doc) => `https://www.example.com/episodes/${doc.slug?.current}`,
      license: 'license',
      // externalId: the document's id by default; a path, a function, or false
      custom: { preacher: 'preacher', series: 'series' }, // the workspace's own fields, by key
    },
    tags: 'topics', // a list of strings or references, or a comma-separated string
  },
})
```

- A value is a field path in the document or a function of the document. References (and lists of them) read as the referenced document's `title`, `name`, `label` or `heading`.
- `externalId` is the document's id (without `drafts.`) unless mapped; VocalStack keeps it unique in the workspace, so the transcription can be found again (`metadata[externalId]=<id>` on VocalStack's list). **Transcribe again** moves it from the field's previous transcription to the new one. When another transcription already has it (the same document id in two datasets on one key, say), the transcription is made without it and the field says so; map `externalId` to something else, or `false`.
- `custom` keys are the workspace's own fields (VocalStack → Settings → Metadata). A key the workspace has no field for makes one, typed by its first value: text, number, yes/no or, for a list, multiple choice.
- **Sent with Transcribe** (the button and the document action), **and sent again** about 1.5 s after a mapped field changes while the document is open in the Studio: every mapped key, an empty field as cleared. Edits made outside the Studio (a script, the API) are sent the next time the document is opened and changed.
- **Tags** are matched by name in any case, and made in VocalStack when the account has none of that name. A tag the document drops comes off the transcription only if the plugin put it on; tags added in VocalStack stay.
- The field shows the transcription's metadata and tags, as VocalStack has them, under the transcript. A transcript made before 0.5.0 shows **Send metadata and tags to VocalStack**; after that it is kept in step like the others.
- The transcript value keeps `metadataSync` (a fingerprint of what was sent) and `sentTags` (the tags the plugin put on), both hidden.

## Workspace

A VocalStack API key belongs to one workspace: every transcription the plugin makes lands in that workspace and is billed there. The transcript field shows which one, as the VocalStack Dashboard does: **Workspace**, its icon (its own picture, a person for the personal workspace, or its initials on its colour) and its name. The handler reads it from `GET /v1/me` and keeps it for five minutes, so a new name or icon shows up in the Studio without a redeploy.

There is no workspace switch in the Studio, because the key lives in the handler's environment. To use another workspace, set `VOCALSTACK_API_KEY` where the handler runs to a key made in that workspace: in the [Dashboard](https://app.vocalstack.com), switch to the workspace, then Developers → API keys. **Change**, next to the workspace's name, says the same.

After the key moves to another workspace, transcripts already saved on documents stay as they are. A job that was still running under the old key cannot be followed any more: its field says that the transcription is not in the connected workspace and offers **Transcribe again**, which makes a new one in the new workspace.

## Testing

`pnpm test` builds `dist/` and runs the unit tests in `test/` (the workspace mark, the handler's `…/connection` answer, the metadata mapping, and metadata and tags on Transcribe and when sent again). `e2e/run.sh` runs a real Studio on a fake Content Lake against the handler and a real VocalStack, in Chromium; see [e2e/README.md](e2e/README.md).

## One-click connect

Not in this version. The handler has no storage of its own to keep a connected key in, and the Studio cannot redeem a connect code (the API refuses it from a web page), so the key goes in `VOCALSTACK_API_KEY`. Create one with Read and Write permissions under [Developers → API keys](https://app.vocalstack.com/developers/keys).
