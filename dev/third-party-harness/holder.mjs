#!/usr/bin/env node
// Writes dev/third-party-deps/<slug>/package.json for each named plugin: the runtime dependencies
// its source imports, so the studio can consume the source without installing the plugin's own
// toolchain or running any of its scripts. Run `pnpm install` afterwards, then `link.mjs`.
//
//   node dev/third-party-harness/holder.mjs <npm name>... [--dry]
import {existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const plugins = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)
const byName = new Map(plugins.map((plugin) => [plugin.name, plugin]))
const byPackageName = new Map(plugins.map((plugin) => [plugin.packageName, plugin]))

// One copy of these per studio: they come from the catalogs, never from the plugin's range, and
// test-studio's `resolve.dedupe` makes the bundle use the studio's own copy
const singletons = {
  'react': 'catalog:',
  'react-dom': 'catalog:',
  'styled-components': 'catalog:',
  'sanity': 'catalog:next',
  '@sanity/types': 'catalog:next',
  '@sanity/util': 'catalog:next',
  '@sanity/schema': 'catalog:next',
  '@sanity/mutator': 'catalog:next',
  'groq': 'catalog:next',
  '@types/react': 'catalog:',
  '@types/react-dom': 'catalog:',
}
const builtins = new Set(
  'assert buffer child_process crypto events fs http https module os path process stream url util zlib'.split(
    ' ',
  ),
)

const workspace = readFileSync(path.join(root, 'pnpm-workspace.yaml'), 'utf8')
const catalogRanges = new Map(
  [
    ...workspace
      .split(/^catalog:\n/m)[1]
      .split(/^\S/m)[0]
      .matchAll(/^\s+'?([^':\s]+)'?:\s*'?([^'\n]+?)'?\s*$/gm),
  ].map((match) => [match[1], match[2]]),
)
const catalog = new Set(catalogRanges.keys())
// The repo has no direct semver dependency; pnpm hoists one into its virtual store
const semver = createRequire(
  path.join(root, 'node_modules/.pnpm/node_modules/semver/package.json'),
)('./index.js')
const sanityPackage = JSON.parse(
  readFileSync(path.join(root, 'dev/test-studio/node_modules/sanity/package.json'), 'utf8'),
)

const importPattern =
  /(?:import|export)\s[^'"]*?from\s+['"]([^'"./][^'"]*)['"]|import\(\s*['"]([^'"./][^'"]*)['"]\s*\)|require\(\s*['"]([^'"./][^'"]*)['"]\s*\)|^\s*import\s+['"]([^'"./][^'"]*)['"]/gm

function sourceFiles(dir) {
  const files = []
  for (const entry of readdirSync(dir)) {
    const file = path.join(dir, entry)
    if (statSync(file).isDirectory()) {
      if (!/^(node_modules|__tests__|test|tests|cli|server)$/.test(entry))
        files.push(...sourceFiles(file))
    } else if (/\.(m?[jt]sx?)$/.test(entry) && !/\.(test|spec|stories)\./.test(entry)) {
      files.push(file)
    }
  }
  return files
}

function packageOf(specifier) {
  const parts = specifier.split('/')
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]
}

const dry = process.argv.includes('--dry')
for (const name of process.argv.slice(2).filter((arg) => !arg.startsWith('--'))) {
  const plugin = byName.get(name)
  if (!plugin) throw new Error(`${name} is not in plugins.json`)
  const manifest = JSON.parse(readFileSync(path.join(root, plugin.dir, 'package.json'), 'utf8'))
  const declaredDependencies = manifest.dependencies ?? {}
  const declaredPeers = manifest.peerDependencies ?? {}

  const used = new Set()
  for (const file of sourceFiles(path.join(root, plugin.dir, 'src'))) {
    for (const match of readFileSync(file, 'utf8').matchAll(importPattern)) {
      const specifier = match.slice(1).find(Boolean)
      if (specifier.startsWith('node:') || specifier.startsWith('@/') || specifier.startsWith('~'))
        continue
      const dependency = packageOf(specifier)
      if (!builtins.has(dependency) && dependency !== manifest.name) used.add(dependency)
    }
  }

  const dependencies = {...singletons}
  const notes = []
  for (const dependency of [...used].toSorted()) {
    if (dependency in singletons) continue
    const companion = byPackageName.get(dependency)
    if (companion?.aliased) {
      notes.push(`${dependency}: imported source in ${companion.dir} (aliased, not installed)`)
    } else if (dependency in declaredDependencies) {
      dependencies[dependency] = declaredDependencies[dependency]
    } else if (dependency in declaredPeers) {
      // A studio installs the peer the plugin asks for, so the catalog only wins when it satisfies it
      const catalogRange = catalogRanges.get(dependency)
      dependencies[dependency] =
        catalogRange && semver.intersects(catalogRange, declaredPeers[dependency])
          ? 'catalog:'
          : declaredPeers[dependency]
      notes.push(`${dependency}: peer, ${dependencies[dependency]}`)
    } else if (sanityPackage.dependencies?.[dependency]) {
      dependencies[dependency] = sanityPackage.dependencies[dependency]
      notes.push(`${dependency}: undeclared, resolved like a hoisted dependency of sanity`)
    } else if (catalog.has(dependency)) {
      dependencies[dependency] = 'catalog:'
      notes.push(`${dependency}: undeclared, catalog version`)
    } else {
      notes.push(`${dependency}: undeclared and not provided by sanity: left out`)
    }
  }

  // Vite's transform resolves each source file's tsconfig chain and fails on a missing `extends`
  const tsconfigPackages = []
  const pending = [path.join(root, plugin.dir, 'tsconfig.json')]
  for (let file = pending.shift(); file; file = pending.shift()) {
    if (!existsSync(file)) continue
    const extendsField =
      readFileSync(file, 'utf8').match(/"extends"\s*:\s*(\[[^\]]*\]|"[^"]*")/)?.[1] ?? ''
    for (const [, target] of extendsField.matchAll(/"([^"]+)"/g)) {
      if (target.startsWith('.')) {
        const next = path.resolve(path.dirname(file), target)
        pending.push(next.endsWith('.json') ? next : `${next}.json`)
      } else {
        tsconfigPackages.push(packageOf(target))
      }
    }
  }
  for (const dependency of tsconfigPackages) {
    if (dependency in dependencies) continue
    const range = manifest.devDependencies?.[dependency]
    dependencies[dependency] = catalog.has(dependency) ? 'catalog:' : (range ?? 'latest')
    notes.push(`${dependency}: tsconfig preset, ${dependencies[dependency]}`)
  }

  const holder = {
    name: `third-party-deps-${plugin.slug}`,
    version: '0.0.0',
    private: true,
    description: `Runtime dependencies of ${plugin.dir} (SAPP-5002 rehearsal)`,
    dependencies,
  }
  console.log(
    `${name}: ${Object.keys(dependencies).length - Object.keys(singletons).length} dependencies`,
  )
  for (const note of notes) console.log(`  ${note}`)
  if (dry) continue
  const holderDir = path.join(root, 'dev/third-party-deps', plugin.slug)
  mkdirSync(holderDir, {recursive: true})
  writeFileSync(path.join(holderDir, 'package.json'), `${JSON.stringify(holder, null, 2)}\n`)
}
