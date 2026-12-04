#!/usr/bin/env node
// Does the published plugin, unchanged, build on Studio v7 with only the moved-exports Vite plugin
// (sanity-io/plugins#2493) added? Installs `<npm name>@latest` into a scratch studio outside the
// repo (same `sanity`, React and styled-components versions as the repo), registers it the way
// dev/test-studio/src/third-party/<slug>.tsx does, and runs `sanity build` with a scrubbed
// environment. Writes <out>/<slug>.vite-only.json and leaves the build in <scratch>/dist for
// smoke.mjs.
//
//   SCRATCH=/tmp/sapp5002/vite-only-c node dev/third-party-harness/vite-only.mjs <npm name>
//
// One SCRATCH per parallel worker: pnpm must not run twice in one scratch directory.
import {spawnSync} from 'node:child_process'
import {cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const out = process.env.OUT ?? '/tmp/sapp5002/results'
const scratch = process.env.SCRATCH ?? '/tmp/sapp5002/vite-only'
const tarball =
  process.env.MOVED_EXPORTS_TGZ ??
  '/cursor/stores/bc-b61a659e-c12b-5d83-9bed-fc0f7be90b0d/internal/sapp-5223-vite-plugin/sanity-vite-plugin-moved-exports-0.0.0-41276c18d.tgz'
const plugins = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)
const versionOf = (name) =>
  JSON.parse(
    readFileSync(path.join(root, 'dev/test-studio/node_modules', name, 'package.json'), 'utf8'),
  ).version
const env = {PATH: process.env.PATH, HOME: process.env.HOME, CI: '1'}

function run(command, args, cwd = scratch) {
  const result = spawnSync(command, args, {cwd, env, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024})
  return {ok: result.status === 0, output: `${result.stdout}\n${result.stderr}`}
}

if (!existsSync(path.join(scratch, 'package.json'))) {
  mkdirSync(scratch, {recursive: true})
  const manifest = {
    name: 'sapp-5002-vite-only',
    private: true,
    type: 'module',
    dependencies: {
      'sanity': versionOf('sanity'),
      'react': versionOf('react'),
      'react-dom': versionOf('react-dom'),
      'styled-components': versionOf('styled-components'),
      '@sanity/vite-plugin-moved-exports': `file:${tarball}`,
    },
  }
  writeFileSync(path.join(scratch, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  writeFileSync(
    path.join(scratch, 'sanity.cli.ts'),
    `import {sanityMovedExports} from '@sanity/vite-plugin-moved-exports'
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'ppsg7ml5', dataset: 'plugins'},
  deployment: {autoUpdates: false},
  vite: {plugins: [sanityMovedExports()]},
})
`,
  )
  const install = run('pnpm', ['install'])
  if (!install.ok) throw new Error(install.output)
}

for (const name of process.argv.slice(2)) {
  const plugin = plugins.find((p) => p.name === name)
  if (!plugin) throw new Error(`${name} is not in plugins.json`)
  const example = path.join(root, 'dev/test-studio/src/third-party', `${plugin.slug}.tsx`)
  if (!existsSync(example)) throw new Error(`write ${example} first`)

  const add = run('pnpm', ['add', `${name}@latest`])
  const installed = add.ok
    ? JSON.parse(readFileSync(path.join(scratch, 'node_modules', name, 'package.json'), 'utf8'))
        .version
    : null

  rmSync(path.join(scratch, 'example'), {recursive: true, force: true})
  mkdirSync(path.join(scratch, 'example'))
  cpSync(
    path.join(root, 'dev/test-studio/src/third-party/types.ts'),
    path.join(scratch, 'example/types.ts'),
  )
  const source = readFileSync(example, 'utf8').replaceAll(
    new RegExp(`(['"])\\.\\./\\.\\./\\.\\./\\.\\./${plugin.dir}/src(/[^'"]*)?\\1`, 'g'),
    `$1${name}$1`,
  )
  writeFileSync(path.join(scratch, 'example/example.tsx'), source)
  const exportName = source.match(/export const (\w+): ThirdPartyExample/)[1]
  writeFileSync(
    path.join(scratch, 'sanity.config.ts'),
    `import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {${exportName} as example} from './example/example'

export default defineConfig({
  ...example.config,
  name: 'default',
  projectId: 'ppsg7ml5',
  dataset: 'plugins',
  plugins: [structureTool(), ...(example.config.plugins as [])],
})
`,
  )
  const build = add.ok
    ? run('pnpm', ['exec', 'sanity', 'build', '-y'])
    : {ok: false, output: add.output}
  const rewrites = build.output
    .split('\n')
    .filter((line) => /moved|rewr|\/lazy|internals/i.test(line))
    .slice(0, 40)
  const errors = build.output
    .split('\n')
    .filter((line) => /error|MISSING_EXPORT|is not exported|Cannot find/i.test(line))
    .slice(0, 20)
  const result = {name, installed, builds: build.ok, rewrites, errors}
  mkdirSync(out, {recursive: true})
  writeFileSync(
    path.join(out, `${plugin.slug}.vite-only.json`),
    `${JSON.stringify(result, null, 2)}\n`,
  )
  writeFileSync(path.join(out, `${plugin.slug}.vite-only.log`), build.output)
  console.log(
    `${name}@${installed}: ${build.ok ? 'builds' : 'build FAILS'} (${rewrites.length} rewrite lines)`,
  )
}
