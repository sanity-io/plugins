import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'

import { metadataFor, metadataLines, referencesIn, mappedValues, syncKey, tagsFor } from '../dist/metadata.js'
import { createVocalStackHandler } from '../dist/server/index.js'

const DOC = {
  _id: 'drafts.ep-42',
  _type: 'episode',
  date: '2026-11-30',
  venue: { name: 'Hall A' },
  number: '42',
  summary: [{ _type: 'block', children: [{ _type: 'span', text: 'First part.' }] }, { _type: 'block', children: [{ _type: 'span', text: 'Second.' }] }],
  preacher: { _ref: 'person-1', _type: 'reference' },
  topics: [{ _ref: 'topic-1' }, { _ref: 'drafts.topic-2' }],
  keywords: 'Faith, hope , faith,',
  series: ['Advent', 'Winter'],
  explicit: false,
}

test('mapped fields become metadata; empty ones are null; externalId is the document id', () => {
  const refs = new Map([['person-1', 'John Smith']])
  const m = metadataFor(
    DOC,
    {
      recordedAt: 'date',
      location: 'venue.name',
      episode: 'number',
      description: 'summary',
      event: 'missing',
      custom: { preacher: 'preacher', series: 'series', explicit: 'explicit', empty: 'nothing' },
    },
    refs,
  )
  assert.deepEqual(m, {
    recordedAt: '2026-11-30',
    location: 'Hall A',
    event: null,
    description: 'First part.\n\nSecond.',
    externalId: 'ep-42',
    episode: 42,
    custom: { preacher: 'John Smith', series: ['Advent', 'Winter'], explicit: false, empty: null },
  })
})

test('externalId can be mapped, made by a function, or left out', () => {
  assert.equal(metadataFor(DOC, { externalId: (d) => `sanity-${d._type}` }).externalId, 'sanity-episode')
  assert.equal(metadataFor(DOC, { externalId: 'number' }).externalId, '42')
  assert.equal('externalId' in metadataFor(DOC, { externalId: false }), false)
  assert.deepEqual(metadataFor(DOC), { externalId: 'ep-42' })
})

test('tags from a comma string, a list, references; unique in any case, at most 40 characters', () => {
  assert.deepEqual(tagsFor(DOC, 'keywords'), ['Faith', 'hope'])
  assert.deepEqual(tagsFor(DOC, 'series'), ['Advent', 'Winter'])
  const refs = new Map([['topic-1', 'Grace'], ['topic-2', 'Prayer']])
  assert.deepEqual(tagsFor(DOC, 'topics', refs), ['Grace', 'Prayer'])
  assert.deepEqual(tagsFor({ t: 'x'.repeat(50) }, 't'), ['x'.repeat(40)])
  assert.deepEqual(tagsFor(DOC, undefined), [])
  assert.deepEqual(referencesIn(mappedValues(DOC, { custom: { p: 'preacher' } }, 'topics')).sort(), ['person-1', 'topic-1', 'topic-2'])
})

test('the sync key ignores key order and tag case', () => {
  assert.equal(syncKey({ location: 'A', episode: 1 }, ['B', 'a']), syncKey({ episode: 1, location: 'A' }, ['A', 'b']))
  assert.notEqual(syncKey({ location: 'A' }, []), syncKey({ location: 'B' }, []))
})

test('metadata lines for the field: system fields by label, then custom ones', () => {
  assert.deepEqual(metadataLines({ episode: 3, location: '', custom: { series: ['A', 'B'], explicit: true } }), [
    { key: 'episode', label: 'Episode', value: '3' },
    { key: 'custom.series', label: 'series', value: 'A, B' },
    { key: 'custom.explicit', label: 'explicit', value: 'Yes' },
  ])
})

// The handler: metadata and tags on Transcribe, sent again, and shown.

const API = 'https://api.vocalstack.test'
const SECRET = 's'.repeat(43)
const realFetch = globalThis.fetch
let calls
let tags
let txs
let nextTag

const refusal = (status, code, message) => Response.json({ code, data: { retryable: false }, defined: true, message, requestId: 'req-1', status }, { status })
const job = { state: 'queued', progress: { pct: 0 }, transcriptionId: 'tx-new' }

beforeEach(() => {
  calls = []
  tags = [{ id: 'tag-1', name: 'Faith', color: 'coral', createdAt: '2026-11-01T00:00:00Z' }]
  nextTag = 2
  txs = { 'tx-old': { id: 'tx-old', name: 'Old', metadata: { externalId: 'ep-42' }, tags: [{ id: 'tag-1', name: 'Faith', color: 'coral' }] } }
  globalThis.fetch = async (input, init) => {
    const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url)
    if (url.pathname.includes('/data/query/')) {
      const q = url.searchParams.get('query')
      if (q.includes('_updatedAt')) return Response.json({ result: new Date().toISOString() })
      return Response.json({ result: { _id: 'file-1', mimeType: 'audio/mpeg', originalFilename: 'ep.mp3', url: 'https://cdn.sanity.io/files/p1/production/ep.mp3' } })
    }
    const method = init?.method ?? 'GET'
    const body = init?.body && typeof init.body === 'string' ? JSON.parse(init.body) : undefined
    calls.push({ body, method, path: url.pathname })
    if (url.pathname === '/v1/transcriptions' && method === 'POST') {
      const ext = body.metadata?.externalId
      if (ext && Object.values(txs).some((t) => t.metadata.externalId === ext)) return refusal(409, 'conflict', 'another transcription in this workspace has that externalId')
      txs['tx-new'] = { id: 'tx-new', name: body.name, job, metadata: body.metadata ?? {}, tags: [] }
      return Response.json(txs['tx-new'], { status: 201 })
    }
    const one = url.pathname.match(/^\/v1\/transcriptions\/([^/]+)$/)
    if (one) {
      const tx = txs[one[1]]
      if (!tx) return refusal(404, 'not_found', 'transcription not found')
      if (method === 'PATCH') {
        const m = { ...tx.metadata }
        const ext = body.metadata.externalId
        if (ext && Object.values(txs).some((t) => t !== tx && t.metadata.externalId === ext)) return refusal(409, 'conflict', 'another transcription in this workspace has that externalId')
        for (const [k, v] of Object.entries(body.metadata)) {
          if (k === 'custom') m.custom = { ...m.custom, ...v }
          else if (v === null) delete m[k]
          else m[k] = v
        }
        tx.metadata = m
      }
      return Response.json(tx)
    }
    if (url.pathname === '/v1/tags' && method === 'GET') return Response.json({ tags })
    if (url.pathname === '/v1/tags' && method === 'POST') {
      const tag = { id: `tag-${nextTag++}`, name: body.name, color: 'teal', createdAt: '2026-12-01T00:00:00Z' }
      tags.push(tag)
      return Response.json(tag, { status: 201 })
    }
    const tagging = url.pathname.match(/^\/v1\/tags\/([^/]+)\/transcriptions$/)
    if (tagging) {
      const tag = tags.find((t) => t.id === tagging[1])
      for (const id of body.add ?? []) txs[id].tags.push({ id: tag.id, name: tag.name, color: tag.color })
      for (const id of body.remove ?? []) txs[id].tags = txs[id].tags.filter((t) => t.id !== tag.id)
      return Response.json(tag)
    }
    return refusal(404, 'not_found', 'no such route')
  }
})

afterEach(() => {
  globalThis.fetch = realFetch
})

const handler = () => createVocalStackHandler({ apiKey: 'vs_key_test', apiURL: API, sanity: { dataset: 'production', projectId: 'p1', token: 'robot' } })
const ask = async (path, method = 'GET', body) => {
  const res = await handler()(
    new Request(`https://www.example.com/api/vocalstack${path}`, {
      body: body ? JSON.stringify(body) : undefined,
      headers: { authorization: `Bearer ${SECRET}`, 'content-type': 'application/json' },
      method,
    }),
  )
  return { body: await res.json(), status: res.status }
}
const start = (extra) => ask('/transcriptions', 'POST', { assetId: 'file-1', documentId: 'drafts.ep-43', fieldPath: 'transcript', name: 'Episode 43', ...extra })

test('Transcribe sends the metadata (empty keys left out) and puts the tags on, making the missing ones', async () => {
  const { body, status } = await start({ metadata: { externalId: 'ep-43', location: 'Hall A', event: null, custom: { preacher: 'John', empty: null } }, tags: ['faith', 'Hope'] })
  assert.equal(status, 202)
  assert.deepEqual(body, { sentTags: ['faith', 'Hope'], status: 'processing', transcriptionId: 'tx-new' })
  const create = calls.find((c) => c.path === '/v1/transcriptions')
  assert.deepEqual(create.body.metadata, { custom: { preacher: 'John' }, externalId: 'ep-43', location: 'Hall A' })
  assert.deepEqual(create.body.settings, { summary: true, title: true, summaryTranslations: true })
  assert.deepEqual(
    txs['tx-new'].tags.map((t) => t.name),
    ['Faith', 'Hope'],
  )
  assert.equal(tags.length, 2)
})

test('Transcribe again moves the external ID from the field’s previous transcription', async () => {
  const { body, status } = await start({ metadata: { externalId: 'ep-42' }, previousTranscriptionId: 'tx-old' })
  assert.equal(status, 202)
  assert.equal(body.warning, undefined)
  assert.equal(txs['tx-old'].metadata.externalId, undefined)
  assert.equal(txs['tx-new'].metadata.externalId, 'ep-42')
})

test('an external ID another transcription has: made without it, and said', async () => {
  const { body, status } = await start({ metadata: { externalId: 'ep-42', location: 'Hall B' } })
  assert.equal(status, 202)
  assert.match(body.warning, /already has the external ID “ep-42”/)
  assert.deepEqual(txs['tx-new'].metadata, { location: 'Hall B' })
  assert.equal(txs['tx-old'].metadata.externalId, 'ep-42')
})

test('sent again: metadata patched, new tags on, tags the plugin put on and the document dropped come off, others stay', async () => {
  txs['tx-old'].tags.push({ id: 'tag-9', name: 'Dashboard tag', color: 'lime' })
  tags.push({ id: 'tag-9', name: 'Dashboard tag', color: 'lime' })
  const { body, status } = await ask('/transcriptions/tx-old/metadata', 'POST', { metadata: { externalId: 'ep-42', location: 'Hall C' }, previousTags: ['Faith'], tags: ['Grace'] })
  assert.equal(status, 200)
  assert.deepEqual(body.metadata, { externalId: 'ep-42', location: 'Hall C' })
  assert.deepEqual(body.sentTags, ['Grace'])
  assert.deepEqual(
    body.tags.map((t) => t.name),
    ['Dashboard tag', 'Grace'],
  )
  assert.deepEqual(
    txs['tx-old'].tags.map((t) => t.name).sort(),
    ['Dashboard tag', 'Grace'],
  )
})

test('sent again with a clashing external ID: the rest is saved, and the clash said', async () => {
  txs['tx-other'] = { id: 'tx-other', metadata: { externalId: 'ep-99' }, name: 'Other', tags: [] }
  const { body, status } = await ask('/transcriptions/tx-old/metadata', 'POST', { metadata: { externalId: 'ep-99', event: 'Retreat' }, tags: [] })
  assert.equal(status, 200)
  assert.match(body.warning, /ep-99/)
  assert.deepEqual(txs['tx-old'].metadata, { event: 'Retreat', externalId: 'ep-42' })
})

test('the field reads the transcription’s metadata and tags; one not in the workspace says so', async () => {
  const { body } = await ask('/transcriptions/tx-old')
  assert.deepEqual(body, { metadata: { externalId: 'ep-42' }, tags: [{ color: 'coral', id: 'tag-1', name: 'Faith' }] })
  const missing = await ask('/transcriptions/tx-gone')
  assert.equal(missing.status, 404)
  assert.equal(missing.body.code, 'not_in_workspace')
})
