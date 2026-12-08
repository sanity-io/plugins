import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'

import {afterEach, beforeEach, expect, test, vi} from 'vitest'

import {
  type ExportChangesData,
  type Formatter,
  oxfmt,
  regenerate,
} from '../scripts/v7-export-changes'

const COMMITTED = new URL('../src/v7-export-changes.json', import.meta.url)
const committedText = await readFile(COMMITTED, 'utf8')
const committed: ExportChangesData = JSON.parse(committedText)
const HEAD = 'a'.repeat(40)

/** The upstream reports that `data` is generated from, with entries the generator drops. */
function reports(data: ExportChangesData) {
  return {
    'v6-v7-export-changes.json': {
      v6Releases: data.v6Releases,
      changes: [
        ...data.changes.toReversed(),
        {
          name: 'defineType',
          from: 'sanity',
          kind: 'runtime',
          fate: 'kept',
          tags: {v6: 'public', v7: 'public'},
        },
      ],
    },
    'v6-first-available.json': {
      firstAvailable: {...data.internalsFirstAvailable, sanity: {'6.0.0': ['defineType']}},
    },
  }
}

function fakeGitHub(files: Record<string, unknown>) {
  return vi.fn(async (url: string, _init?: RequestInit) => {
    if (url.startsWith('https://api.github.com/')) return new Response(HEAD)
    const prefix = `https://raw.githubusercontent.com/sanity-io/sanity/${HEAD}/packages/@repo/test-dts-exports/export-changes/`
    const file = url.startsWith(prefix) ? files[url.slice(prefix.length)] : undefined
    return file ? Response.json(file) : new Response('Not Found', {status: 404})
  })
}

const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)
const removedInV7: ExportChangesData['changes'][number] = {
  name: 'ZzzRemovedInV7',
  from: 'sanity',
  kind: 'type',
  fate: 'removed',
  note: 'Removed in v7.',
}
const updated: ExportChangesData = {
  ...committed,
  source: {...committed.source, sha: HEAD},
  changes: [...committed.changes, removedInV7].toSorted(
    (a, b) => compare(a.from, b.from) || compare(a.name, b.name),
  ),
}

let dir: string
let output: URL
let changeset: URL
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'v7-export-changes-'))
  output = pathToFileURL(join(dir, 'v7-export-changes.json'))
  changeset = pathToFileURL(join(dir, 'plugin-kit-v7-export-changes.md'))
})
afterEach(() => rm(dir, {recursive: true, force: true}))

const neverFormat = vi.fn<Formatter>(() => {
  throw new Error('Nothing should be formatted')
})

test.each([
  ['the committed, formatted file', committedText],
  ['the generator output before formatting', `${JSON.stringify(committed, null, 2)}\n`],
])('leaves %s alone when only the commit differs', async (_, text) => {
  await writeFile(output, text)
  const result = await regenerate({
    ref: 'next-major',
    output,
    changeset,
    fetch: fakeGitHub(reports(committed)),
    format: neverFormat,
  })

  expect(result).toEqual({status: 'unchanged', sha: HEAD, difference: 'none', written: []})
  expect(await readFile(output, 'utf8')).toBe(text)
  await expect(readFile(changeset)).rejects.toThrow('ENOENT')
})

test('writes changed data formatted, with a changeset', {timeout: 30_000}, async () => {
  await writeFile(output, committedText)
  const upstream = reports(committed)
  upstream['v6-v7-export-changes.json'].changes.push({
    name: 'ZzzRemovedInV7',
    from: 'sanity',
    kind: 'type',
    fate: 'removed',
  })

  const result = await regenerate({
    ref: 'next-major',
    output,
    changeset,
    fetch: fakeGitHub(upstream),
  })

  expect(result).toEqual({
    status: 'changed',
    sha: HEAD,
    difference: `0 updated, 1 new and 0 gone of ${updated.changes.length} export changes`,
    written: [output, changeset],
  })
  const written = await readFile(output, 'utf8')
  expect(JSON.parse(written)).toEqual(updated)
  expect(written).toBe(await oxfmt(written, fileURLToPath(COMMITTED)))
  expect(await readFile(changeset, 'utf8')).toBe(`---
'@sanity/plugin-kit': patch
---

Update the Studio v7 export changes that \`plugin-kit/studio-v7-exports\` checks imports against
`)

  const again = await regenerate({
    ref: 'next-major',
    output,
    changeset,
    fetch: fakeGitHub(upstream),
  })
  expect(again.status).toBe('unchanged')
})

test('a dry run reports a change without writing', async () => {
  await writeFile(output, committedText)
  const result = await regenerate({
    ref: 'next-major',
    output,
    changeset,
    dryRun: true,
    fetch: fakeGitHub(reports(updated)),
    format: neverFormat,
  })

  expect(result).toMatchObject({status: 'changed', sha: HEAD, written: []})
  expect(await readFile(output, 'utf8')).toBe(committedText)
  await expect(readFile(changeset)).rejects.toThrow('ENOENT')
})

test('writes nothing when the pending copy already has the data', async () => {
  await writeFile(output, committedText)
  const pending = pathToFileURL(join(dir, 'pending.json'))
  await writeFile(
    pending,
    JSON.stringify({...updated, source: {...updated.source, sha: 'b'.repeat(40)}}),
  )
  const result = await regenerate({
    ref: 'next-major',
    output,
    pending,
    changeset,
    fetch: fakeGitHub(reports(updated)),
    format: neverFormat,
  })

  expect(result).toMatchObject({status: 'pending', sha: HEAD, written: []})
  expect(await readFile(output, 'utf8')).toBe(committedText)
})

test('writes the data when the file is missing or the pending copy differs', async () => {
  const pending = pathToFileURL(join(dir, 'pending.json'))
  await writeFile(pending, committedText)
  const format = vi.fn<Formatter>(async (text) => text)
  const result = await regenerate({
    ref: 'next-major',
    output,
    pending,
    fetch: fakeGitHub(reports(updated)),
    format,
  })

  expect(result).toMatchObject({
    status: 'changed',
    difference: `${updated.changes.length} export changes, none before`,
    written: [output],
  })
  expect(format).toHaveBeenCalledWith(expect.any(String), fileURLToPath(output))
  expect(JSON.parse(await readFile(output, 'utf8'))).toEqual(updated)
})

test('resolves the ref through the GitHub API', async () => {
  await writeFile(output, committedText)
  const fetch = fakeGitHub(reports(committed))
  await regenerate({ref: 'release/v7.0.0', output, token: 'token', fetch, format: neverFormat})

  expect(fetch).toHaveBeenCalledWith(
    'https://api.github.com/repos/sanity-io/sanity/commits/release/v7.0.0',
    {headers: {accept: 'application/vnd.github.sha', authorization: 'Bearer token'}},
  )

  await expect(
    regenerate({ref: 'nope', output, fetch: async () => new Response('{"message":"No commit"}')}),
  ).rejects.toThrow('Could not resolve "nope" to a commit of sanity-io/sanity')
  await expect(
    regenerate({ref: 'gone', output, fetch: async () => new Response('', {status: 404})}),
  ).rejects.toThrow('answered 404')
})
