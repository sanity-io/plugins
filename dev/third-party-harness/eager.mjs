#!/usr/bin/env node
// Does an imported plugin's entry reach the internals `/lazy` or `/structure` entries through
// static imports? Those may only load from lazily loaded code (`lazy()` or `import()`), the same
// rule `pnpm check:lazy-internals` enforces for this repo's own plugins on their built output.
//
//   node dev/third-party-harness/eager.mjs <npm name>...
import {existsSync, readFileSync, statSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const plugins = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)
const lazyOnly =
  /^sanity\/_dangerously_use_private_internals_that_do_not_follow_semver\/(lazy|structure)$/
// Static `import … from`, `export … from` and side-effect imports; type-only ones are erased
const staticImport =
  /^\s*(?:import|export)\s+(?!type\s)(?:[^'";]*?\sfrom\s+)?['"]([^'"]+)['"]|^\s*import\s+['"]([^'"]+)['"]/gm
const extensions = [
  '',
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '/index.ts',
  '/index.tsx',
  '/index.js',
]

function resolveLocal(from, specifier) {
  const base = path.resolve(path.dirname(from), specifier)
  // TypeScript ESM imports name the emitted `.js` file, which is a `.ts`/`.tsx` source here
  const bases = [base, ...(/\.(m|c)?jsx?$/.test(base) ? [base.replace(/\.(m|c)?jsx?$/, '')] : [])]
  for (const candidate of bases) {
    for (const extension of extensions) {
      const file = candidate + extension
      if (existsSync(file) && statSync(file).isFile()) return file
    }
  }
  return undefined
}

let failed = false
for (const name of process.argv.slice(2)) {
  const plugin = plugins.find((p) => p.name === name)
  if (!plugin) throw new Error(`${name} is not in plugins.json`)
  const entry = path.join(root, plugin.dir, plugin.entry)
  const seen = new Map([[entry, []]])
  const queue = [entry]
  const hits = []
  for (let file = queue.shift(); file; file = queue.shift()) {
    const chain = seen.get(file)
    for (const match of readFileSync(file, 'utf8').matchAll(staticImport)) {
      const specifier = match[1] ?? match[2]
      if (lazyOnly.test(specifier)) {
        hits.push(
          `${[...chain, file].map((f) => path.relative(path.join(root, plugin.dir), f)).join(' → ')} imports ${specifier.split('/').pop()}`,
        )
      } else if (specifier.startsWith('.')) {
        const next = resolveLocal(file, specifier)
        if (next && !seen.has(next)) {
          seen.set(next, [...chain, file])
          queue.push(next)
        }
      }
    }
  }
  console.log(
    `${name}: ${hits.length ? `${hits.length} eager internals imports` : 'no eager internals imports'}`,
  )
  for (const hit of hits) console.log(`  ${hit}`)
  failed ||= hits.length > 0
}
process.exitCode = failed ? 1 : 0
