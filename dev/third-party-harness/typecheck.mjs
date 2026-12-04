#!/usr/bin/env node
// Type checks an imported plugin's source against the Studio v7 types its dependency holder
// installs (run holder.mjs, `pnpm install` and link.mjs first). It uses one neutral tsconfig rather
// than the plugin's own, which often extends presets that are not installed; errors from the
// plugin's own strictness choices are expected noise, the ones that matter name `sanity` entries.
//
//   node dev/third-party-harness/typecheck.mjs <npm name>...
import {spawnSync} from 'node:child_process'
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const out = process.env.OUT ?? '/tmp/sapp5002/results'
const plugins = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)
const tsc = path.join(root, 'node_modules/.bin/tsc')

let failed = false
for (const name of process.argv.slice(2)) {
  const plugin = plugins.find((p) => p.name === name)
  if (!plugin) throw new Error(`${name} is not in plugins.json`)
  const dir = path.join(out, 'tsconfig', plugin.slug)
  mkdirSync(dir, {recursive: true})
  const src = path.join(root, plugin.dir, 'src')
  writeFileSync(
    path.join(dir, 'tsconfig.json'),
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          lib: ['ES2023', 'DOM', 'DOM.Iterable'],
          module: 'ESNext',
          moduleResolution: 'Bundler',
          jsx: 'react-jsx',
          strict: true,
          skipLibCheck: true,
          noEmit: true,
          allowJs: true,
          checkJs: false,
          resolveJsonModule: true,
          esModuleInterop: true,
          types: [],
        },
        include: [`${src}/**/*`],
        exclude: [`${src}/**/*.test.*`, `${src}/**/__tests__/**`],
      },
      null,
      2,
    ),
  )
  const result = spawnSync(tsc, ['-p', dir, '--pretty', 'false'], {encoding: 'utf8'})
  const errors = result.stdout.split('\n').filter((line) => /error TS\d+/.test(line))
  const sanity = errors.filter((line) =>
    /['"]sanity(\/[^'"]*)?['"]|_dangerously_use_private_internals/.test(line),
  )
  writeFileSync(
    path.join(out, `${plugin.slug}.typecheck.txt`),
    result.stdout.replaceAll(root + '/', ''),
  )
  console.log(`${name}: ${errors.length} type errors, ${sanity.length} naming a sanity entry`)
  for (const line of sanity) console.log(`  ${line.replaceAll(root + '/', '')}`)
  failed ||= sanity.length > 0
}
process.exitCode = failed ? 1 : 0
