import {existsSync, readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {dirname, join} from 'node:path'

import {findStandIn} from './standIns'

/**
 * What v7 did with an export of a v6 entry, as `sanity` publishes it in `lib/export-changes.json`.
 * Prereleases before 7.0.0 list runtime exports only, without `kind`.
 */
type ExportChange =
  | {movedTo: string; name?: string; kind?: 'runtime' | 'type'; v6Since?: string}
  | {removed: string; kind?: 'runtime' | 'type'}

/**
 * The entry a moved runtime export lives on now, and its name there if v7 renamed it. A removed
 * export with a stand-in moves to the stand-in, and keeps why v7 removed it.
 */
export interface MovedExport {
  movedTo: string
  name?: string
  removed?: string
}

/** The moved runtime exports, keyed by the v6 entry they used to be imported from. */
export type MovedExports = Map<string, Map<string, MovedExport>>

export interface SanityPackage {
  dir: string
  movedExports: MovedExports
}

/**
 * Reads the moved runtime exports from the export changes the `sanity` package publishes. The file
 * has no `exports` entry, so it is read from the package directory, and Studio v6 does not publish
 * it. Types are erased before they reach the bundler, so only runtime exports matter. A removed
 * export has no entry to point to, so it is only included when the plugin has a stand-in for it.
 */
export function readMovedExports(sanityDir: string): MovedExports {
  const file = join(sanityDir, 'lib/export-changes.json')
  if (!existsSync(file)) return new Map()
  const changes: Record<string, Record<string, ExportChange>> = JSON.parse(
    readFileSync(file, 'utf8'),
  )
  const movedExports: MovedExports = new Map()
  for (const [from, exports] of Object.entries(changes)) {
    // `$v6` and `$internal` are not entries
    if (from.startsWith('$')) continue
    const moved = new Map<string, MovedExport>()
    for (const [name, change] of Object.entries(exports)) {
      if (change.kind === 'type') continue
      if ('movedTo' in change) {
        moved.set(name, change)
        continue
      }
      const standIn = findStandIn(from, name)
      if (standIn) moved.set(name, {movedTo: standIn.id, removed: change.removed})
    }
    if (moved.size > 0) movedExports.set(from, moved)
  }
  return movedExports
}

export function findSanityPackage(root: string): SanityPackage | undefined {
  let packageJson: string
  try {
    packageJson = createRequire(join(root, 'package.json')).resolve('sanity/package.json')
  } catch {
    return undefined
  }
  const dir = dirname(packageJson)
  return {dir, movedExports: readMovedExports(dir)}
}
