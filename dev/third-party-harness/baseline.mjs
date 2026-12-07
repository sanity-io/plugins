#!/usr/bin/env node
// One row of the before/after baseline for each named plugin, in this checkout: does its
// `sanity`/`react` peer admit Studio v7, does the test studio build with only its workspace, does
// it typecheck against v7 without errors naming moved or removed exports, does its entry stay off
// the lazy-only internals, and does its demo document render. Run it in a "before" worktree (plugin
// directories as imported) and an "after" one (migrated). Rewrites the batch lists in
// dev/test-studio/src/third-party, so use a scratch worktree, never your working checkout.
//
//   OUT=/tmp/sapp5002/baseline-after node dev/third-party-harness/baseline.mjs <npm name>...
import {spawnSync} from 'node:child_process'
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const out = process.env.OUT ?? '/tmp/sapp5002/baseline'
const plugins = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)
const semver = createRequire(
  path.join(root, 'node_modules/.pnpm/node_modules/semver/package.json'),
)('./index.js')
const examples = path.join(root, 'dev/test-studio/src/third-party')
const env = {PATH: process.env.PATH, HOME: process.env.HOME, VERCEL_ENV: 'preview'}
mkdirSync(out, {recursive: true})
spawnSync(process.execPath, [path.join(root, 'dev/third-party-harness/link.mjs')], {
  stdio: 'ignore',
})

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    ...options,
  })
  return {ok: result.status === 0, output: `${result.stdout}\n${result.stderr}`}
}

function onlyExample(plugin) {
  const file = path.join(examples, `${plugin.slug}.tsx`)
  const exportName = existsSync(file)
    ? readFileSync(file, 'utf8').match(/export const (\w+): ThirdPartyExample/)?.[1]
    : undefined
  for (const batch of ['A', 'B', 'C', 'D']) {
    const mine = exportName && plugin.batch === batch
    writeFileSync(
      path.join(examples, `batch-${batch.toLowerCase()}.tsx`),
      `${mine ? `import {${exportName}} from './${plugin.slug}'\n` : ''}import type {ThirdPartyExample} from './types'\n\nexport const batch${batch}: ThirdPartyExample[] = [${mine ? exportName : ''}]\n`,
    )
  }
  if (!exportName) return undefined
  const source = readFileSync(file, 'utf8')
  return (
    source.match(/name: '(\w+Demo)'/)?.[1] ??
    source.match(/defineType\(\{\s*name: '(\w+)'/)?.[1] ??
    'unknown'
  )
}

function admits(range, version) {
  return Boolean(range) && semver.satisfies(version, range, {includePrerelease: true})
}

for (const name of process.argv.slice(2)) {
  const plugin = plugins.find((p) => p.name === name)
  if (!plugin) throw new Error(`${name} is not in plugins.json`)
  const manifest = JSON.parse(readFileSync(path.join(root, plugin.dir, 'package.json'), 'utf8'))
  const peers = manifest.peerDependencies ?? {}
  const demoType = onlyExample(plugin)
  const row = {name, wired: Boolean(demoType)}
  row.peers = {
    sanity: peers.sanity ?? null,
    admitsV7: peers.sanity ? admits(peers.sanity, '7.0.0') : null,
    react: peers.react ?? null,
    admitsReact19: peers.react ? admits(peers.react, '19.2.3') : null,
    sanityInDependencies: Boolean(manifest.dependencies?.sanity),
  }
  const typecheck = run(
    process.execPath,
    [path.join(root, 'dev/third-party-harness/typecheck.mjs'), name],
    {
      env: {...process.env, OUT: out},
    },
  )
  row.typecheckV7Errors = Number(typecheck.output.match(/(\d+) naming a sanity entry/)?.[1] ?? NaN)
  const eager = run(process.execPath, [path.join(root, 'dev/third-party-harness/eager.mjs'), name])
  row.eagerInternals = Number(eager.output.match(/(\d+) eager internals imports/)?.[1] ?? 0)
  if (demoType) {
    const build = run('pnpm', ['--config.verify-deps-before-run=false', 'run', 'build'], {
      cwd: path.join(root, 'dev/test-studio'),
      env,
    })
    row.builds = build.ok
    row.buildErrors = build.output
      .split('\n')
      .filter((line) =>
        /MISSING_EXPORT|not exported|Could not resolve|failed to resolve|Error:/.test(line),
      )
      .slice(0, 6)
      .map((line) => line.replace(/^[\s›]+/, '').slice(0, 220))
    if (build.ok) {
      const smoke = run(
        process.execPath,
        [
          path.join(root, 'dev/third-party-harness/smoke.mjs'),
          'http://localhost:3333',
          `/third-party-${plugin.slug}/structure/intent/create/type=${demoType}/`,
          '--name',
          `${plugin.slug}.baseline`,
          '--serve',
          path.join(root, 'dev/test-studio'),
        ],
        {env: {...process.env, OUT: out}},
      )
      row.renders = /: renders,/.test(smoke.output)
      row.smoke = smoke.output.trim().split('\n').at(-1)
    }
  }
  writeFileSync(path.join(out, `${plugin.slug}.baseline.json`), `${JSON.stringify(row, null, 2)}\n`)
  console.log(
    `${name}: peers ${row.peers.admitsV7 ? 'ok' : 'NO'}, typecheck ${row.typecheckV7Errors}, eager ${row.eagerInternals}, build ${row.builds ?? '-'}, renders ${row.renders ?? '-'}`,
  )
}
