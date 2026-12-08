import {realpathSync} from 'node:fs'
import {isAbsolute, relative, sep} from 'node:path'

import {NAME} from './name'
import type {RewrittenImport} from './rewriteImports'

/** Where the error sends a studio for help with what Studio v7 moved and removed. */
const MIGRATION_GUIDE_URL = 'https://www.sanity.io/docs/help/v6-to-v7'

export const LAZY_ONLY =
  /\/_dangerously_use_private_internals_that_do_not_follow_semver\/(?:lazy|structure)$/

const NODE_MODULES = /(?:^|[\\/])node_modules[\\/]/

/**
 * Where a module comes from, which decides what the plugin does with it:
 *
 * - `node_modules`: a file whose real path is inside a `node_modules` directory, in the studio or
 *   above it, as in a monorepo. These are the only modules the plugin ever rewrites.
 * - `studio`: any other file, such as the studio's `src`, a workspace package it links to (also
 *   with `resolve.preserveSymlinks`, since the real path decides) or code copied into it. An
 *   import there of an export v7 moved fails the build.
 * - `virtual`: a module with no file, such as one another Vite plugin generates. It is left alone.
 *
 * Only the part of the path inside the studio counts, so a studio that is itself inside a
 * `node_modules` directory still owns its code.
 */
export function originOf(realRoot: string, id: string): 'node_modules' | 'studio' | 'virtual' {
  const filename = id.replace(/\?.*$/, '')
  if (!isAbsolute(filename)) return 'virtual'
  let real: string
  try {
    real = realpathSync(filename)
  } catch {
    return 'virtual'
  }
  const inStudio = relative(realRoot, real)
  const outside = inStudio === '..' || inStudio.startsWith(`..${sep}`) || isAbsolute(inStudio)
  return NODE_MODULES.test(outside ? real : inStudio) ? 'node_modules' : 'studio'
}

function positionOf(code: string, offset: number): string {
  const before = code.slice(0, offset)
  return `${before.split('\n').length}:${offset - before.lastIndexOf('\n')}`
}

/** The error for a module of the studio's own that imports exports Studio v7 moved or removed: it has to change them. */
export function userCodeError(
  root: string,
  filename: string,
  code: string,
  rewritten: RewrittenImport[],
): string {
  const file = relative(root, filename).replaceAll('\\', '/')
  let lazyOnly = false
  const lines = rewritten.map(({statement, from, to, specifier, replacement, removed, start}) => {
    lazyOnly ||= LAZY_ONLY.test(to)
    const now = removed ?? `${statement} {${replacement}} from '${to}'`
    return `  ${file}:${positionOf(code, start)}  ${statement} {${specifier}} from '${from}'  ->  ${now}`
  })
  const moved = rewritten.some(({removed}) => !removed)
  const removed = rewritten.some(({removed}) => removed)
  return [
    `Update these imports in ${file}: Sanity Studio v7 ${moved && removed ? 'moved or removed' : moved ? 'moved' : 'removed'} the exports they name.`,
    ...lines,
    ...(lazyOnly
      ? ['Import from the internals `/lazy` and `/structure` entries only in lazily loaded code.']
      : []),
    `${NAME} only rewrites imports inside node_modules, never the studio's own code. See ${MIGRATION_GUIDE_URL}`,
  ].join('\n')
}
