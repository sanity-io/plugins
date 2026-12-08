/**
 * Writes `src/v7-export-changes.json`, the data behind the `plugin-kit/studio-v7-exports` lint rule,
 * from the v6 to v7 export changes report in sanity-io/sanity and its snapshot of the first v6
 * release that exports each name:
 *
 *   pnpm --filter @sanity/plugin-kit generate:v7-export-changes [--ref <ref>] [--dry-run] [--changeset]
 *
 * `--ref` takes a branch, tag or commit and defaults to `next-major`; `--sha` is another name for it.
 * The file is left alone when it already has the data at that ref, even if its `source.sha` names
 * an older commit. `--dry-run` only reports whether the data changed, `--changeset` also writes a
 * changeset for `@sanity/plugin-kit` when it did, and `--pending <file>` names another copy of the
 * data (the one on an open pull request) to treat like the file itself. In GitHub Actions it writes
 * `changed` and `sha` to `$GITHUB_OUTPUT`.
 */
import {appendFile} from 'node:fs/promises'
import {relative} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {parseArgs} from 'node:util'

import {regenerate, REPOSITORY} from './v7-export-changes.ts'

const REPO_ROOT = fileURLToPath(new URL('../../../../', import.meta.url))

const {values} = parseArgs({
  options: {
    'ref': {type: 'string'},
    'sha': {type: 'string'},
    'dry-run': {type: 'boolean'},
    'changeset': {type: 'boolean'},
    'pending': {type: 'string'},
  },
})
if (values.ref && values.sha) throw new Error('Pass --ref or --sha, not both')
const ref = values.ref ?? values.sha ?? 'next-major'

const output = new URL('../src/v7-export-changes.json', import.meta.url)
const result = await regenerate({
  ref,
  output,
  pending: values.pending ? pathToFileURL(values.pending) : undefined,
  changeset: values.changeset
    ? new URL('../../../../.changeset/plugin-kit-v7-export-changes.md', import.meta.url)
    : undefined,
  dryRun: values['dry-run'],
  token: process.env.GITHUB_TOKEN || process.env.GH_TOKEN || undefined,
})

const show = (file: URL) => relative(REPO_ROOT, fileURLToPath(file))
const source = `${REPOSITORY}@${result.sha}${ref === result.sha ? '' : ` (${ref})`}`
switch (result.status) {
  case 'unchanged':
    console.log(`${source} has the export changes ${show(output)} has: nothing to write`)
    break
  case 'pending':
    console.log(
      `${source} has the export changes ${values.pending} has (${result.difference} against ${show(output)}): nothing to write`,
    )
    break
  case 'changed':
    console.log(
      `${source} differs from ${show(output)} (${result.difference}): ${values['dry-run'] ? 'dry run, nothing written' : `wrote ${result.written.map(show).join(', ')}`}`,
    )
    break
  default: {
    const unknown: never = result.status
    throw new Error(`Unknown status ${JSON.stringify(unknown)}`)
  }
}

if (process.env.GITHUB_OUTPUT) {
  await appendFile(
    process.env.GITHUB_OUTPUT,
    `changed=${result.status === 'changed'}\nsha=${result.sha}\n`,
  )
}
