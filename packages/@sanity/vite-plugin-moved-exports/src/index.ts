import {isAbsolute, join, relative, resolve, sep} from 'node:path'

import type {Plugin, Rolldown} from 'vite'

import {findPackagesImportingMovedExports} from './findImporters'
import {findSanityPackage, type SanityPackage} from './movedExports'
import {rewriteImports} from './rewriteImports'

/** @public */
export interface SanityMovedExportsOptions {
  /** Set to `false` to leave every import as it is. Defaults to `true`. */
  enabled?: boolean
}

const NAME = 'sanity/moved-exports'
const SCRIPT = /\.[cm]?[jt]sx?(?:$|\?)/

function isSanityEntry(specifier: string): boolean {
  return specifier === 'sanity' || specifier.startsWith('sanity/')
}

function isInside(dir: string, file: string): boolean {
  if (!isAbsolute(file)) return false
  const rel = relative(dir, file)
  return rel === '' || (rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel))
}

/**
 * Keeps `import {X} from 'sanity'` working when Studio v7 moved `X` to another entry, such as
 * `sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy`. Each import or
 * re-export statement that names a moved export is split so only the moved names come from their
 * new entry; every other import is left alone. The map of moved exports is read from the tombstones
 * in the installed `sanity` package, so on a Studio without tombstones the plugin does nothing.
 *
 * @public
 */
export function sanityMovedExports(options: SanityMovedExportsOptions = {}): Plugin {
  if (options.enabled === false) return {name: NAME}

  let root = process.cwd()
  let sanity: SanityPackage | undefined
  const warned = new Set<string>()
  // Importers that now import a package `sanity` depends on, which they may not be able to resolve themselves.
  const borrowsSanityDependencies = new Set<string>()

  function transform(this: {warn: (message: string) => void}, code: string, id: string) {
    if (!sanity || sanity.movedExports.size === 0) return null
    const filename = id.replace(/\?.*$/, '')
    if (isInside(sanity.dir, filename)) return null
    const result = rewriteImports(code, filename, sanity.movedExports)
    if (!result) return null

    if (result.rewritten.some(({to}) => !isSanityEntry(to))) borrowsSanityDependencies.add(filename)
    if (!warned.has(filename)) {
      warned.add(filename)
      const lazy = result.rewritten.some(({to}) => /\/(?:lazy|structure)$/.test(to))
      this.warn(
        [
          `${relative(root, filename)} imports exports that Studio v7 moved. They were rewritten to their new entry:`,
          ...result.rewritten.map(({name, from, to}) => `  ${name}: '${from}' -> '${to}'`),
          'Update these imports in the source.',
          ...(lazy
            ? [
                'The internals `/lazy` and `/structure` entries are meant for lazily loaded code only.',
              ]
            : []),
        ].join('\n'),
      )
    }
    return {code: result.code, map: result.map}
  }

  async function resolveId<R>(
    this: {
      resolve: (
        source: string,
        importer?: string,
        options?: {skipSelf?: boolean},
      ) => Promise<R | null>
    },
    source: string,
    importer: string | undefined,
  ): Promise<R | null> {
    if (
      !sanity ||
      !importer ||
      isSanityEntry(source) ||
      !borrowsSanityDependencies.has(importer.replace(/\?.*$/, ''))
    ) {
      return null
    }
    return (
      (await this.resolve(source, importer, {skipSelf: true})) ??
      this.resolve(source, join(sanity.dir, 'package.json'), {skipSelf: true})
    )
  }

  const filter = {id: SCRIPT, code: 'sanity'}
  const optimizeDepsPlugin: Rolldown.Plugin = {
    name: `${NAME}:optimize-deps`,
    transform: {filter, handler: transform},
    resolveId,
  }

  return {
    name: NAME,
    config(config) {
      root = resolve(config.root ?? root)
      sanity = findSanityPackage(root)
      if (!sanity || sanity.movedExports.size === 0) return null

      const entries = new Set(
        [...sanity.movedExports.values()].flatMap((moved) =>
          [...moved.values()].filter((to) => isSanityEntry(to) && !to.endsWith('/cli')),
        ),
      )
      return {
        ssr: {noExternal: findPackagesImportingMovedExports(root, sanity.movedExports)},
        optimizeDeps: {
          include: [...entries],
          rolldownOptions: {plugins: [optimizeDepsPlugin]},
        },
      }
    },
    transform: {filter, handler: transform},
    resolveId,
  }
}
