import {execFile} from 'node:child_process'
import {readFile, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {isDeepStrictEqual, promisify} from 'node:util'

export const REPOSITORY = 'sanity-io/sanity'
const DIRECTORY = 'packages/@repo/test-dts-exports/export-changes'
const INTERNALS = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
const REPO_ROOT = new URL('../../../../', import.meta.url)

const CHANGESET = `---
'@sanity/plugin-kit': patch
---

Update the Studio v7 export changes that \`plugin-kit/studio-v7-exports\` checks imports against
`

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

/** The contents of `src/v7-export-changes.json`. */
export interface ExportChangesData {
  source: {repository: string; sha: string; directory: string}
  v6Releases: V6Releases
  changes: ExportChange[]
  internalsFirstAvailable: Record<string, Record<string, string[]>>
}

type Fetch = (url: string, init?: RequestInit) => Promise<Response>

/** Returns `text`, the contents of the file at `path`, formatted. */
export type Formatter = (text: string, path: string) => Promise<string>

export interface RegenerateOptions {
  /** A branch, tag or commit of sanity-io/sanity. */
  ref: string
  /** The data file to compare with and regenerate. */
  output: URL
  /**
   * Another copy of the data, such as the one on the branch of an open pull request. When the data
   * at `ref` matches it, nothing is written.
   */
  pending?: URL
  /** Where to write a changeset when the data changes. */
  changeset?: URL
  /** Compare without writing anything. */
  dryRun?: boolean
  /** Authenticates the GitHub API request that resolves `ref`. */
  token?: string
  fetch?: Fetch
  format?: Formatter
}

export interface RegenerateResult {
  /**
   * `unchanged` when `output` already has the data at `ref`, `pending` when only `pending` has it,
   * and `changed` otherwise.
   */
  status: 'changed' | 'pending' | 'unchanged'
  /** The commit `ref` resolved to. */
  sha: string
  /** How the data at `ref` differs from `output`. */
  difference: string
  written: URL[]
}

/** Formats with the repository's oxfmt and its config. */
export const oxfmt: Formatter = async (text, path) => {
  const formatting = promisify(execFile)(
    fileURLToPath(new URL('node_modules/.bin/oxfmt', REPO_ROOT)),
    [`--stdin-filepath=${path}`],
    {cwd: fileURLToPath(REPO_ROOT), maxBuffer: 16 * 1024 * 1024},
  )
  formatting.child.stdin?.end(text)
  return (await formatting).stdout
}

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

async function fetchOk(fetch: Fetch, url: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(url, init)
  if (!response.ok) throw new Error(`${url} answered ${response.status} ${response.statusText}`)
  return response
}

async function resolveCommit(fetch: Fetch, ref: string, token: string | undefined) {
  const response = await fetchOk(
    fetch,
    `https://api.github.com/repos/${REPOSITORY}/commits/${ref.split('/').map(encodeURIComponent).join('/')}`,
    {
      headers: {
        accept: 'application/vnd.github.sha',
        ...(token ? {authorization: `Bearer ${token}`} : {}),
      },
    },
  )
  const sha = (await response.text()).trim()
  if (!/^[0-9a-f]{40}$/.test(sha)) {
    throw new Error(`Could not resolve ${JSON.stringify(ref)} to a commit of ${REPOSITORY}`)
  }
  return sha
}

async function fetchExportChanges(fetch: Fetch, sha: string): Promise<ExportChangesData> {
  const fetchJson = async (file: string) =>
    (
      await fetchOk(
        fetch,
        `https://raw.githubusercontent.com/${REPOSITORY}/${sha}/${DIRECTORY}/${file}`,
      )
    ).json()
  const [report, firstAvailable]: [
    {v6Releases: V6Releases; changes: ExportChange[]},
    {firstAvailable: Record<string, Record<string, string[]>>},
  ] = await Promise.all([
    fetchJson('v6-v7-export-changes.json'),
    fetchJson('v6-first-available.json'),
  ])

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

  return {
    source: {repository: REPOSITORY, sha, directory: DIRECTORY},
    v6Releases: report.v6Releases,
    changes,
    internalsFirstAvailable,
  }
}

async function readData(file: URL): Promise<ExportChangesData | undefined> {
  try {
    return JSON.parse(await readFile(file, 'utf8'))
  } catch (error) {
    if (error instanceof SyntaxError || (error as NodeJS.ErrnoException).code === 'ENOENT') {
      return undefined
    }
    throw error
  }
}

/** Compares the data, not its formatting or the commit it was read at. */
function sameData(a: ExportChangesData, b: ExportChangesData): boolean {
  return isDeepStrictEqual({...a, source: {...a.source, sha: b.source.sha}}, b)
}

function describeDifference(before: ExportChangesData | undefined, after: ExportChangesData) {
  if (!before) return `${after.changes.length} export changes, none before`
  const key = (change: ExportChange) => `${change.from}\n${change.name}`
  const previous = new Map(before.changes.map((change) => [key(change), change]))
  let added = 0
  let updated = 0
  for (const change of after.changes) {
    const old = previous.get(key(change))
    if (!old) added++
    else if (!isDeepStrictEqual(old, change)) updated++
    previous.delete(key(change))
  }
  const parts = [
    `${updated} updated, ${added} new and ${previous.size} gone of ${after.changes.length} export changes`,
  ]
  if (!isDeepStrictEqual(before.v6Releases, after.v6Releases)) parts.push('new v6 releases')
  if (!isDeepStrictEqual(before.internalsFirstAvailable, after.internalsFirstAvailable)) {
    parts.push('new internals releases')
  }
  return parts.join('; ')
}

/**
 * Reads the export changes report at `ref` and rewrites `output` with it, formatted, unless
 * `output` (or `pending`) already has the same data.
 */
export async function regenerate(options: RegenerateOptions): Promise<RegenerateResult> {
  const fetch = options.fetch ?? globalThis.fetch
  const sha = await resolveCommit(fetch, options.ref, options.token)
  const data = await fetchExportChanges(fetch, sha)

  const current = await readData(options.output)
  if (current && sameData(data, current)) {
    return {status: 'unchanged', sha, difference: 'none', written: []}
  }
  const difference = describeDifference(current, data)
  const pending = options.pending && (await readData(options.pending))
  if (pending && sameData(data, pending)) {
    return {status: 'pending', sha, difference, written: []}
  }
  if (options.dryRun) return {status: 'changed', sha, difference, written: []}

  const format = options.format ?? oxfmt
  const files = new Map([[options.output, `${JSON.stringify(data, null, 2)}\n`]])
  if (options.changeset) files.set(options.changeset, CHANGESET)
  const formatted = await Promise.all(
    [...files].map(
      async ([file, text]) => [file, await format(text, fileURLToPath(file))] as const,
    ),
  )
  for (const [file, text] of formatted) await writeFile(file, text)
  return {status: 'changed', sha, difference, written: [...files.keys()]}
}
