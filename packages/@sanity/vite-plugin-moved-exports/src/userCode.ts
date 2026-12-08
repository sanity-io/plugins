import {isAbsolute, relative} from 'node:path'

import {findStandIn} from './compat'
import type {RewrittenImport} from './rewriteImports'

/** Where the error sends a studio for help with what Studio v7 moved and removed. */
const MIGRATION_GUIDE_URL = 'https://www.sanity.io/docs/help/v6-to-v7'

export const LAZY_ONLY =
  /\/_dangerously_use_private_internals_that_do_not_follow_semver\/(?:lazy|structure)$/

/**
 * Whether a module is code the studio can change itself: a file on disk outside `node_modules`.
 * Vite resolves symlinks, so a workspace package linked into `node_modules` counts as the studio's
 * own code, while packages installed into `node_modules` and virtual modules do not.
 */
export function isUserCode(id: string): boolean {
  const filename = id.replace(/\?.*$/, '')
  return isAbsolute(filename) && !/[\\/]node_modules[\\/]/.test(filename)
}

function positionOf(code: string, offset: number): string {
  const before = code.slice(0, offset)
  return `${before.split('\n').length}:${offset - before.lastIndexOf('\n')}`
}

/** The error for a module of the studio's own that imports exports Studio v7 moved: it has to change them. */
export function userCodeError(
  root: string,
  filename: string,
  code: string,
  rewritten: RewrittenImport[],
): string {
  const file = relative(root, filename).replaceAll('\\', '/')
  let lazyOnly = false
  const lines = rewritten.map(({statement, name, from, to, start}) => {
    const standIn = findStandIn(to)
    lazyOnly ||= standIn ? standIn.lazy : LAZY_ONLY.test(to)
    const now = standIn
      ? `removed in v7, use ${standIn.replacement}`
      : `${statement} {${name}} from '${to}'`
    return `  ${file}:${positionOf(code, start)}  ${statement} {${name}} from '${from}'  ->  ${now}`
  })
  return [
    `Update these imports in ${file}: Sanity Studio v7 moved the exports they name.`,
    ...lines,
    ...(lazyOnly
      ? ['Import from the internals `/lazy` and `/structure` entries only in lazily loaded code.']
      : []),
    `@sanity/vite-plugin-moved-exports only rewrites these imports in installed dependencies, which you cannot change. See ${MIGRATION_GUIDE_URL}`,
  ].join('\n')
}
