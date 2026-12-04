#!/usr/bin/env node
// Runs the Studio v7 checks of the new @sanity/plugin-kit (sanity-io/plugins#2498) against an
// imported plugin, before it is migrated by hand: its three `plugin-kit/*` oxlint rules without and
// with `--fix`, and `verify-package`. Works on a copy, so the plugin itself is never touched.
//
//   PK2498=/path/to/a/checkout/of/#2498 node dev/third-party-harness/measure.mjs <npm name>
//
// PK2498 defaults to /tmp/sapp5002/pk2498, a worktree of `cody/plugin-kit-studio-v7-519f` whose
// packages/@sanity/plugin-kit is built (`tsdown`). Writes <out>/<slug>.json and <slug>.fix.patch,
// with <out> from OUT (default /tmp/sapp5002/results).
import {spawnSync} from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const pk = path.join(process.env.PK2498 ?? '/tmp/sapp5002/pk2498', 'packages/@sanity/plugin-kit')
const out = process.env.OUT ?? '/tmp/sapp5002/results'
const plugins = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)
const oxlint = path.join(root, 'node_modules/.bin/oxlint')

const config = {
  jsPlugins: [path.join(pk, 'dist/oxlint-plugin.js')],
  plugins: [],
  categories: Object.fromEntries(
    ['correctness', 'suspicious', 'perf', 'pedantic', 'style', 'restriction', 'nursery'].map(
      (c) => [c, 'off'],
    ),
  ),
  rules: {
    'plugin-kit/studio-v7-exports': 'error',
    'plugin-kit/sanity-ui-dependency': 'error',
    'plugin-kit/sanity-ui-styles': 'error',
  },
}
mkdirSync(out, {recursive: true})
const configFile = path.join(out, 'measure.oxlintrc.json')
writeFileSync(configFile, JSON.stringify(config, null, 2))

function copyOf(plugin, label) {
  const dir = path.join(out, 'work', `${plugin.slug}.${label}`)
  rmSync(dir, {recursive: true, force: true})
  cpSync(path.join(root, plugin.dir), dir, {
    recursive: true,
    filter: (src) => !src.split(path.sep).includes('node_modules'),
  })
  const deps = path.join(root, 'dev/third-party-deps', plugin.slug, 'node_modules')
  if (existsSync(deps)) symlinkSync(deps, path.join(dir, 'node_modules'), 'dir')
  return dir
}

function lint(dir, fix) {
  const args = [
    '-c',
    configFile,
    '-f',
    'json',
    ...(fix ? ['--fix', '--fix-suggestions'] : []),
    'src',
  ]
  const result = spawnSync(oxlint, args, {cwd: dir, encoding: 'utf8'})
  const report = JSON.parse(result.stdout || '{"diagnostics":[]}')
  return report.diagnostics.map((d) => ({
    rule: d.code.replace(/^plugin-kit\((.*)\)$/, '$1'),
    file: d.filename,
    line: d.labels?.[0]?.span?.line,
    message: d.message,
  }))
}

for (const name of process.argv.slice(2)) {
  const plugin = plugins.find((p) => p.name === name)
  if (!plugin) throw new Error(`${name} is not in plugins.json`)

  const before = lint(copyOf(plugin, 'lint'), false)
  const fixedDir = copyOf(plugin, 'fix')
  lint(fixedDir, true)
  const after = lint(fixedDir, false)
  const diff = spawnSync(
    'git',
    [
      'diff',
      '--no-index',
      '--no-color',
      path.join(root, plugin.dir, 'src'),
      path.join(fixedDir, 'src'),
    ],
    {encoding: 'utf8'},
  )
    .stdout.replaceAll(path.join(root, plugin.dir) + '/', '')
    .replaceAll(fixedDir + '/', '')
  writeFileSync(path.join(out, `${plugin.slug}.fix.patch`), diff)

  const verify = spawnSync(
    process.execPath,
    [path.join(pk, 'bin/plugin-kit.js'), 'verify-package'],
    {
      cwd: copyOf(plugin, 'verify'),
      encoding: 'utf8',
    },
  )
  const verifyErrors = `${verify.stdout}\n${verify.stderr}`
    .split(/^-{20,}$/m)
    .map((block) => block.trim())
    .filter((block) => block.startsWith('[error]'))
    .map((block) => block.split('\n').slice(0, 3).join(' ').replace(/\s+/g, ' '))

  const key = (d) => `${d.rule} ${d.file}:${d.line} ${d.message}`
  const remaining = new Set(after.map(key))
  const result = {
    name,
    lint: before,
    fixedByAutofix: before.filter((d) => !remaining.has(key(d))),
    remainingAfterFix: after,
    fixPatch: `${plugin.slug}.fix.patch`,
    verifyPackageErrors: verifyErrors,
  }
  writeFileSync(path.join(out, `${plugin.slug}.json`), `${JSON.stringify(result, null, 2)}\n`)
  console.log(
    `${name}: ${before.length} lint, ${result.fixedByAutofix.length} fixed by --fix, ${after.length} left, ${verifyErrors.length} verify-package errors`,
  )
}
