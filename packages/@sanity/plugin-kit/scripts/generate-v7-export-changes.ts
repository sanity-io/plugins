/**
 * Writes `src/v7-export-changes.json`, the data behind the `plugin-kit/studio-v7-exports` lint rule,
 * from the v6 to v7 export changes report in sanity-io/sanity and its snapshot of the first v6
 * release that exports each name:
 *
 *   pnpm --filter @sanity/plugin-kit generate:v7-export-changes [--sha <commit>]
 *
 * Without `--sha` it pins the current head of `next-major`.
 */
import {writeFile} from 'node:fs/promises'
import {parseArgs} from 'node:util'

const REPOSITORY = 'sanity-io/sanity'
const BRANCH = 'next-major'
const DIRECTORY = 'packages/@repo/test-dts-exports/export-changes'
const OUTPUT = new URL('../src/v7-export-changes.json', import.meta.url)
const INTERNALS = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'

interface ExportChange {
  name: string
  from: string
  kind: 'runtime' | 'type' | 'unknown'
  fate: 'kept' | 'moved' | 'removed'
  to?: string
  toName?: string
  note?: string
  v6Deprecation?: string
  tags?: {v6: string; v7: string}
  /** For a move to a `sanity` entry: the first v6 release that exports it from `to`. */
  v6Since?: string
}

interface V6Releases {
  publishedThrough: string
  planned: string
}

async function fetchOk(url: string, init?: RequestInit): Promise<Response> {
  const response = await globalThis.fetch(url, init)
  if (!response.ok) throw new Error(`${url} answered ${response.status} ${response.statusText}`)
  return response
}

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

const {values} = parseArgs({options: {sha: {type: 'string'}}})
const sha =
  values.sha ??
  (await (
    await fetchOk(`https://api.github.com/repos/${REPOSITORY}/commits/${BRANCH}`, {
      headers: {accept: 'application/vnd.github.sha'},
    })
  ).text())

const fetchJson = async (file: string) =>
  (
    await fetchOk(`https://raw.githubusercontent.com/${REPOSITORY}/${sha}/${DIRECTORY}/${file}`)
  ).json()

const report: {v6Releases: V6Releases; changes: ExportChange[]} = await fetchJson(
  'v6-v7-export-changes.json',
)
const firstAvailable: {firstAvailable: Record<string, Record<string, string[]>>} =
  await fetchJson('v6-first-available.json')

const changes = report.changes
  .filter(
    (change) =>
      change.fate !== 'kept' ||
      (change.tags?.v7 === 'internal' && !change.from.startsWith('sanity/_dangerously_')),
  )
  .map(({name, from, kind, fate, to, toName, note, v6Deprecation, tags, v6Since}) => ({
    name,
    from,
    kind,
    fate,
    ...(to ? {to} : {}),
    ...(toName ? {toName} : {}),
    ...(v6Since ? {v6Since} : {}),
    ...(fate === 'removed' ? {note: note ?? v6Deprecation ?? 'Removed in v7.'} : {}),
    ...(fate === 'kept' ? {tags} : {}),
  }))
  .toSorted((a, b) => compare(a.from, b.from) || compare(a.name, b.name))

const internalsFirstAvailable = Object.fromEntries(
  Object.entries(firstAvailable.firstAvailable)
    .filter(([entry]) => entry === INTERNALS || entry.startsWith(`${INTERNALS}/`))
    .toSorted(([a], [b]) => compare(a, b))
    .map(([entry, releases]) => [
      entry,
      Object.fromEntries(
        Object.entries(releases).map(([release, names]) => [release, names.toSorted(compare)]),
      ),
    ]),
)

await writeFile(
  OUTPUT,
  `${JSON.stringify(
    {
      source: {repository: REPOSITORY, sha, directory: DIRECTORY},
      v6Releases: report.v6Releases,
      changes,
      internalsFirstAvailable,
    },
    null,
    2,
  )}\n`,
)
console.log(`Wrote ${changes.length} export changes from ${REPOSITORY}@${sha}`)
