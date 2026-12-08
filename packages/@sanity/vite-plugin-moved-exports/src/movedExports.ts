import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {dirname, join} from 'node:path'

/** Where each moved runtime export now lives, keyed by the specifier it used to be imported from. */
export type MovedExports = Map<string, Map<string, string>>

export interface SanityPackage {
  dir: string
  movedExports: MovedExports
}

const TOMBSTONE =
  /\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*export declare const ([\p{ID_Start}$_][\p{ID_Continue}$\u200C\u200D]*): (?:never|Tombstone<)/gu
const MOVED_TO = /@deprecated Moved to `([^`]+)`/

/**
 * Reads the tombstones that the `sanity` build appends to each entry's `.d.ts`: every runtime
 * export v7 moved is declared there as `export declare const X: Tombstone<'…'>` (`never` in
 * earlier builds, and still for a few names) with a `@deprecated Moved to \`<specifier>\``
 * notice. Types are erased before they reach the bundler, so only `const` tombstones matter. A
 * removed export with a stand-in maps to the stand-in.
 */
export function parseTombstones(
  dts: string,
  standIns: ReadonlyMap<string, string> = new Map(),
): Map<string, string> {
  const moved = new Map<string, string>()
  for (const [, comment, name] of dts.matchAll(TOMBSTONE)) {
    const target = MOVED_TO.exec(comment!)?.[1] ?? standIns.get(name!)
    if (target) moved.set(name!, target)
  }
  return moved
}

export function readMovedExports(
  sanityDir: string,
  standIns: ReadonlyMap<string, ReadonlyMap<string, string>> = new Map(),
): MovedExports {
  const pkg: {exports?: Record<string, unknown>} = JSON.parse(
    readFileSync(join(sanityDir, 'package.json'), 'utf8'),
  )
  const movedExports: MovedExports = new Map()
  for (const [subpath, target] of Object.entries(pkg.exports ?? {})) {
    if (typeof target !== 'string' || !target.endsWith('.js')) continue
    let dts: string
    try {
      dts = readFileSync(join(sanityDir, target.replace(/\.js$/, '.d.ts')), 'utf8')
    } catch {
      continue
    }
    const from = join('sanity', subpath).replaceAll('\\', '/')
    const moved = parseTombstones(dts, standIns.get(from))
    if (moved.size > 0) movedExports.set(from, moved)
  }
  return movedExports
}

export function findSanityPackage(
  root: string,
  standIns?: ReadonlyMap<string, ReadonlyMap<string, string>>,
): SanityPackage | undefined {
  let packageJson: string
  try {
    packageJson = createRequire(join(root, 'package.json')).resolve('sanity/package.json')
  } catch {
    return undefined
  }
  const dir = dirname(packageJson)
  return {dir, movedExports: readMovedExports(dir, standIns)}
}
