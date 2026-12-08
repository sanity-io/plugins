import {existsSync, readdirSync, readFileSync, realpathSync} from 'node:fs'
import {dirname, join} from 'node:path'

import type {MovedExports} from './movedExports'
import {findMovedImports, IMPORTS_SANITY} from './rewriteImports'

interface PackageJson {
  name?: string
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  optionalDependencies?: Record<string, string>
}

function readPackageJson(dir: string): PackageJson | undefined {
  try {
    const pkg: PackageJson = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
    return pkg
  } catch {
    return undefined
  }
}

function findPackageDir(name: string, fromDir: string): string | undefined {
  for (let dir = fromDir; ; dir = dirname(dir)) {
    const candidate = join(dir, 'node_modules', name)
    if (existsSync(join(candidate, 'package.json'))) return realpathSync(candidate)
    if (dirname(dir) === dir) return undefined
  }
}

function* scripts(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    if (entry.name === 'node_modules') continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* scripts(path)
    else if (/\.[cm]?[jt]sx?$/.test(entry.name) && !/\.d\.[cm]?ts$/.test(entry.name)) yield path
  }
}

function importsMovedExport(dir: string, movedExports: MovedExports): boolean {
  for (const file of scripts(dir)) {
    const code = readFileSync(file, 'utf8')
    if (!IMPORTS_SANITY.test(code)) continue
    try {
      if (findMovedImports(code, file, movedExports)) return true
    } catch {
      // Not parseable as an ES module, so the transform would skip it too
    }
  }
  return false
}

/**
 * Names of the installed packages that depend on `sanity` and import an export it moved. Vite
 * externalizes dependencies during SSR, such as the schema extraction pass, so Node loads them
 * without the transform; these packages have to be bundled instead.
 */
export function findPackagesImportingMovedExports(
  root: string,
  movedExports: MovedExports,
): string[] {
  const found = new Set<string>()
  const visited = new Set<string>()
  const visit = (pkg: PackageJson, dir: string, isRoot: boolean) => {
    // npm installs peers without listing them anywhere else, so a peer can be the only path to a plugin
    const names = Object.keys({
      ...pkg.dependencies,
      ...pkg.optionalDependencies,
      ...pkg.peerDependencies,
      ...(isRoot ? pkg.devDependencies : {}),
    })
    for (const name of names) {
      const depDir = findPackageDir(name, dir)
      if (!depDir || visited.has(depDir)) continue
      visited.add(depDir)
      const dep = readPackageJson(depDir)
      if (!dep || name === 'sanity') continue
      const dependsOnSanity = dep.dependencies?.['sanity'] || dep.peerDependencies?.['sanity']
      if (dependsOnSanity && importsMovedExport(depDir, movedExports)) found.add(name)
      visit(dep, depDir, false)
    }
  }
  const pkg = readPackageJson(root)
  if (pkg) visit(pkg, root, true)
  return [...found].toSorted()
}
