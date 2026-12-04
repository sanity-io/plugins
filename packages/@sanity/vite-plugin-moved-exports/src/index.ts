import {statSync} from 'node:fs'
import {basename, dirname, join, resolve} from 'node:path'

import type {Plugin, Rolldown} from 'vite'

import {CONFIG_BRIDGE, isCompatModule, loadCompatModule, standIns} from './compat'
import {findPackagesImportingMovedExports} from './findImporters'
import {findSanityPackage, type SanityPackage} from './movedExports'
import {Reporter} from './report'
import {IMPORTS_SANITY, rewriteImports} from './rewriteImports'

/** @public */
export interface SanityMovedExportsOptions {
  /** Set to `false` to leave every import as it is. Defaults to `true`. */
  enabled?: boolean
  /**
   * Print which dependencies are bundled for SSR, every rewritten import and how long the plugin
   * spent, on stderr. Defaults to `false`.
   */
  debug?: boolean
}

interface Scan {
  stamp: string
  sanity: SanityPackage | undefined
  noExternal: string[]
}

const NAME = 'sanity/moved-exports'
const SCRIPT = /\.[cm]?[jt]sx?(?:$|\?)/
const STUDIO_CONFIG = /^sanity\.config\.[cm]?[jt]sx?$/

// One `sanity build` or `sanity dev` resolves the Vite config several times for the same studio
const scans = new Map<string, Scan>()

function stampOf(root: string): string {
  try {
    return String(statSync(join(root, 'package.json')).mtimeMs)
  } catch {
    return ''
  }
}

function scan(root: string, reporter: Reporter): Scan {
  const stamp = stampOf(root)
  const cached = scans.get(root)
  if (cached?.stamp === stamp) return cached

  const start = performance.now()
  const sanity = findSanityPackage(root, standIns)
  const noExternal =
    sanity && sanity.movedExports.size > 0
      ? findPackagesImportingMovedExports(root, sanity.movedExports)
      : []
  const moved = [...(sanity?.movedExports.values() ?? [])].reduce((sum, map) => sum + map.size, 0)
  reporter.debug(
    `${moved} moved exports in ${sanity?.dir ?? 'no installed sanity'}; bundled for SSR: ${noExternal.join(', ') || 'none'} (${Math.round(performance.now() - start)} ms)`,
  )
  const result = {stamp, sanity, noExternal}
  scans.set(root, result)
  return result
}

function toPosix(path: string): string {
  return path.replaceAll('\\', '/')
}

function isSanityEntry(specifier: string): boolean {
  return specifier === 'sanity' || specifier.startsWith('sanity/')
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

  const reporter = new Reporter(options.debug ?? false)
  let root = process.cwd()
  let sanity: SanityPackage | undefined
  let transformed = 0
  let transformMs = 0
  // Packages `sanity` depends on that a rewritten importer now imports, and may not be able to resolve itself
  const borrowedBy = new Map<string, Set<string>>()

  function transform(code: string, id: string) {
    if (!sanity || sanity.movedExports.size === 0) return null
    if (toPosix(id).startsWith(`${toPosix(sanity.dir)}/`)) return null
    const start = performance.now()
    const filename = id.replace(/\?.*$/, '')
    const isStudioConfig =
      toPosix(dirname(filename)) === toPosix(root) && STUDIO_CONFIG.test(basename(filename))
    const result = rewriteImports(code, filename, sanity.movedExports, {
      wrapDefaultExport: isStudioConfig ? {name: 'bridgeConfig', from: CONFIG_BRIDGE} : undefined,
      findConfigOptions: !/[\\/]node_modules[\\/]/.test(filename),
    })
    transformed++
    transformMs += performance.now() - start
    if (!result) return null

    const borrowed = result.rewritten
      .map(({to}) => to)
      .filter((to) => !isSanityEntry(to) && !isCompatModule(to))
    if (borrowed.length > 0) borrowedBy.set(filename, new Set(borrowed))
    if (result.wrapped) reporter.debug(`${basename(filename)} passes through the v7 config bridge`)
    reporter.record(filename, result.rewritten, result.configOptions)
    return result.code === null ? null : {code: result.code, map: result.map}
  }

  function buildEnd() {
    reporter.debug(`parsed ${transformed} modules in ${Math.round(transformMs)} ms`)
    transformed = 0
    transformMs = 0
    reporter.flush()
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
  ): Promise<R | string | null> {
    if (isCompatModule(source)) return `\0${source}`
    if (!sanity || !importer || !borrowedBy.get(importer.replace(/\?.*$/, ''))?.has(source)) {
      return null
    }
    return (
      (await this.resolve(source, importer, {skipSelf: true})) ??
      this.resolve(source, join(sanity.dir, 'package.json'), {skipSelf: true})
    )
  }

  function load(id: string) {
    return id.startsWith('\0') ? (loadCompatModule(id.slice(1)) ?? null) : null
  }

  const filter = {id: SCRIPT, code: IMPORTS_SANITY}
  const optimizeDepsPlugin: Rolldown.Plugin = {
    name: `${NAME}:optimize-deps`,
    transform: {filter, handler: transform},
    resolveId,
    load,
    buildEnd,
  }

  return {
    name: NAME,
    config(config) {
      root = resolve(config.root ?? process.cwd())
      reporter.setRoot(root)
      const result = scan(root, reporter)
      sanity = result.sanity
      if (!sanity || sanity.movedExports.size === 0) return null

      const entries = new Set(
        [...sanity.movedExports.values()].flatMap((moved) =>
          [...moved.values()].filter((to) => isSanityEntry(to) && !to.endsWith('/cli')),
        ),
      )
      return {
        ssr: {noExternal: result.noExternal},
        optimizeDeps: {
          include: [...entries],
          rolldownOptions: {plugins: [optimizeDepsPlugin]},
        },
      }
    },
    transform: {filter, handler: transform},
    resolveId,
    load,
    buildEnd,
  }
}
