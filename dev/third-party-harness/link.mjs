#!/usr/bin/env node
// Points third-party/<name>/node_modules at the installed dependency holder
// dev/third-party-deps/<slug>/node_modules, so the plugin's source resolves its dependencies the
// way it would from its own install. Idempotent; run after `pnpm install` and before the studio
// builds (test-studio's `build` and `dev` scripts do).
import {existsSync, lstatSync, readFileSync, rmSync, symlinkSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const plugins = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)

let linked = 0
for (const plugin of plugins) {
  const target = path.join(root, 'dev/third-party-deps', plugin.slug, 'node_modules')
  if (!existsSync(target)) continue
  const link = path.join(root, plugin.dir, 'node_modules')
  if (existsSync(link) || lstatSync(link, {throwIfNoEntry: false})) rmSync(link, {recursive: true})
  symlinkSync(path.relative(path.dirname(link), target), link, 'dir')
  linked++
}
console.log(`linked ${linked} third-party plugins to their dependency holders`)
