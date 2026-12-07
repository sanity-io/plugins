# End-to-end test

A real Sanity Studio, in Chromium, transcribing an audio file through the plugin's
real handler. No Sanity account is needed, and no one has to click anything.

```sh
e2e/run.sh                                                    # on a fake VocalStack: no key, nothing billed
VOCALSTACK_API_KEY=vs_key_… AUDIO=~/speech.mp3 e2e/run.sh     # on the real VocalStack
```

Before the first run: `pnpm install` and `pnpm exec playwright-core install chromium`.

- `VOCALSTACK_API_KEY`: with a key the handler calls the real VocalStack. Without one the script starts `fake-vocalstack.mjs` and points the handler at it.
- `AUDIO`: a short speech recording (about 20 s is enough; any audio type). Default: `fixtures/episode-042.mp3`, 18 s of synthesized speech.
- `VOCALSTACK_API_URL`: with a key; default `https://api.vocalstack.com`. A local VocalStack works too (`http://127.0.0.1:8090`).
- `CHROME_PATH`: a Chromium or Chrome binary. Default: Playwright's own Chromium.
- `SHOTS`: where screenshots go (default `e2e/shots/`). Server logs go to `e2e/.logs/`.

On the real VocalStack each run starts **three transcriptions** (Transcribe, the document action, Stop), billed to the key's account. The script exits non-zero if any step fails, and stops every server it started.

GitHub runs it on every push and pull request (`.github/workflows/test.yml`): on the fake always, and on the real VocalStack for pushes to main when the repository has a `VOCALSTACK_API_KEY` secret. The publish workflow runs the fake one before `npm publish`.

## What runs

| Piece | Port | |
|---|---|---|
| `studio/` | 3711 | `sanity dev`, with the plugin from the committed `dist/` and an `episode` type (`title`, `audio`, `transcript`). |
| `fake-lake.mjs` | 8711 (HTTPS, HTTP/2), 8713 (HTTP), 8811 (inspect) | A small fake of Sanity's Content Lake. |
| `handler-server.mjs` | 8712 | `createVocalStackHandler` from `dist/server`, on a Node server. |
| `fake-vocalstack.mjs` | 8714 | Only without a key: a small fake of VocalStack's API. |
| `transcribe.spec.mjs` | | The test (Playwright). |

The Studio reaches the fake through Sanity's own `apiHost` option. Sanity puts the project id in front of the host (`vse2e.localhost`), which browsers resolve to this machine. The fake serves HTTPS with a throwaway self-signed certificate, because the Studio keeps more listeners open than HTTP/1.1 allows per host; real Sanity uses HTTP/2 too. The handler reads the dataset over plain HTTP through its `sanity.apiHost` option.

Sign-in works as after a Sanity login: the Studio gets `#token=…` in the URL and keeps it. The fake knows two tokens, the editor's and the handler's read-only robot.

### The fake Content Lake

It does only what the Studio and the handler use:

- GROQ queries (with [groq-js](https://github.com/sanity-io/groq-js), and the `raw`, `published` and `drafts` perspectives; the lists' `text::query(…)` search is read as a plain `match`);
- `getDocuments`;
- mutations (with `@sanity/mutator`) and the Actions API that the Studio commits through (edit, create, publish, unpublish, discard, delete);
- listeners (SSE, with Mendoza effects);
- file uploads, with the files served on a public path like Sanity's CDN;
- `users/me`, the project, its datasets and ACL;
- empty history.

Presence, comments, tasks, releases and scheduling answer 404 or empty, and the Studio works without them. Anything else it does not know it logs to `.logs/lake.log`.

The asset URLs point at `127.0.0.1`, which VocalStack refuses to fetch, so the handler uploads the bytes itself, as it does for any asset URL that is not public.

### The fake VocalStack

It answers the calls the handler makes through the VocalStack SDK, in the shapes of [VocalStack's contract](https://api.vocalstack.com/v1/openapi.json): `GET /v1/me`, `POST /v1/transcriptions` (the multipart upload, or JSON with a `url`, either with `metadata`), a transcription's `GET`, `PATCH` (its `metadata`, partial; 409 for an `externalId` another one has), `job`, `transcript` and `stop`, and `GET`/`POST /v1/tags` and `POST /v1/tags/{id}/transcriptions`. A job moves one step each time it is asked about (queued, fetching, transcribing with a percentage and the sentences so far) and is done on its eighth poll (`JOB_POLLS`), about 20 s at the Studio's 3 s. It hears nothing: the transcript is always the fixture's four sentences, in English, with their times. A stopped job fails with `errorCode: stopped`, and stopping a finished one is a 409.

## The steps

1. **Sign in**: the Studio opens with the editor's token and lists the episode.
2. **Open the document**: the transcript field reaches the handler (`/connection`) and asks for audio.
3. **Upload the audio** through the Studio's file input; the draft references a `sanity.fileAsset` of type `audio/*`.
4. **Transcribe**: the field shows Stop, and the draft has `status: processing` and a `transcriptionId`.
5. **Progress shows** (phase and percentage).
6. **Reload mid-job**: after a reload the field is still following the same job.
7. **Transcript saved**: the draft has `status: done`, the text (at least five words, the same as the field shows), timed sentences, a language and `transcribedAt`. It also checks the field polled about once every 3 s.
8. **Document action**: "Transcribe audio" in the document's menu starts a new job, and the field follows it to the end.
9. **Stop**: Transcribe again, then Stop. The field goes back to the earlier transcript.
10. **Publish**: the published document carries the transcript, and GROQ reads it.

## What it does not cover

Without a key nothing is transcribed: the run shows that the plugin, its handler and the SDK work together in a Studio, not that VocalStack hears the audio, fetches a URL or bills. The run with a key covers those.

A hosted Sanity project has things the fake Content Lake does not reproduce:

- Sanity's real permission checks: here the editor is an administrator and the robot can only read;
- the real sign-in flow with login providers and cookies;
- the CDN serving a public asset URL that VocalStack fetches itself;
- presence, history and releases;
- Content Lake behaviour under concurrent edits, beyond what the Studio's own optimistic updates exercise.
