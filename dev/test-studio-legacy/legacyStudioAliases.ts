import {existsSync, readFileSync, realpathSync} from 'node:fs'
import {createRequire} from 'node:module'
import path from 'node:path'

import type {Alias, ResolverFunction, Rollup} from 'vite'

interface PackageJson {
  version: string
  dependencies?: Record<string, string>
}

function readPackageJson(dir: string): PackageJson {
  const packageJson: PackageJson = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'))
  return packageJson
}

/** Where `name` is installed as seen from the package in `dir`, following Node's lookup */
function dependencyDir(dir: string, name: string): string | undefined {
  const lookup = createRequire(path.join(dir, 'package.json')).resolve.paths(name) ?? []
  const found = lookup.find((nodeModules) =>
    existsSync(path.join(nodeModules, name, 'package.json')),
  )
  return found && realpathSync(path.join(found, name))
}

const sanityDir = realpathSync(
  path.dirname(createRequire(import.meta.url).resolve('sanity/package.json')),
)
const sanityVersion = readPackageJson(sanityDir).version

/**
 * The packages released in lockstep with this studio's `sanity`, mapped to the package in
 * `sanity`'s dependency tree that depends on them. `sanity` pins `@sanity/types` and friends to
 * its own version; `groq` it gets through `@sanity/sdk`.
 */
function lockstepPackages(): Map<string, string> {
  const importers = new Map<string, string>()
  const visited = new Set([sanityDir])
  const queue = [sanityDir]
  for (let dir = queue.shift(); dir; dir = queue.shift()) {
    for (const name of Object.keys(readPackageJson(dir).dependencies ?? {})) {
      if (name !== 'groq' && !name.startsWith('@sanity/')) continue
      const depDir = dependencyDir(dir, name)
      if (!depDir || visited.has(depDir)) continue
      visited.add(depDir)
      queue.push(depDir)
      if (readPackageJson(depDir).version === sanityVersion && !importers.has(name)) {
        importers.set(name, dir)
      }
    }
  }
  return importers
}

const escapeRegExp = (value: string) => value.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Workspace plugins import these from their own node_modules (the default catalog, latest v6).
 * Resolve them, subpaths included, as the package in this studio's `sanity` tree that depends on
 * them would, so the studio runs the versions its `sanity` was released with.
 */
export const legacyStudioAliases: Alias[] = [...lockstepPackages()].map(([name, importerDir]) => {
  const importer = path.join(importerDir, 'package.json')
  async function resolveFromSanity(
    this: Rollup.PluginContext,
    source: string,
    _importer: string | undefined,
    {custom, isEntry}: {custom?: Rollup.CustomPluginOptions; isEntry: boolean},
  ) {
    return this.resolve(source, importer, {custom, isEntry, skipSelf: true})
  }
  return {
    find: new RegExp(`^${escapeRegExp(name)}(?=/|$)`),
    replacement: name,
    // Vite 8's types only allow a synchronous result here, but its alias plugin awaits it, as the
    // Vite 7 that this studio's CLI runs does
    // oxlint-disable-next-line no-unsafe-type-assertion
    customResolver: resolveFromSanity as unknown as ResolverFunction,
  }
})
