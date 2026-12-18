import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

import {execa} from 'execa'
import {expect, test} from 'vitest'

import type {PackageJson} from '../src/actions/verify/types'
import {
  validateEsmOnly,
  validateNodeEngine,
  validatePeerDependencies,
} from '../src/actions/verify/validations'

const fixtureDir = fileURLToPath(new URL('./fixtures/default-upgrade/', import.meta.url))

/** The `plugin-kit/` rules oxlint reports for the fixture with the given config. */
async function pluginKitFindings(config: string): Promise<string[]> {
  const {stdout} = await execa('oxlint', ['-c', config, '--format', 'json', 'src'], {
    cwd: fixtureDir,
    preferLocal: true,
    reject: false,
  })
  const {diagnostics} = JSON.parse(stdout) as {diagnostics: {code: string}[]}
  return diagnostics.map(({code}) => code).filter((code) => code.startsWith('plugin-kit('))
}

async function fixturePackageJson(): Promise<PackageJson> {
  return JSON.parse(await readFile(`${fixtureDir}package.json`, 'utf8'))
}

test('the default config reports the @sanity/ui and keyword rules', {timeout: 60_000}, async () => {
  expect((await pluginKitFindings('oxlint.config.ts')).toSorted()).toEqual([
    'plugin-kit(sanity-studio-plugin-keyword)',
    'plugin-kit(sanity-ui-dependency)',
    'plugin-kit(sanity-ui-styles)',
  ])
})

test(
  'the experimental studio-v7-exports rule reports once turned on',
  {timeout: 60_000},
  async () => {
    expect((await pluginKitFindings('oxlint.opt-in.config.ts')).toSorted()).toEqual([
      'plugin-kit(sanity-studio-plugin-keyword)',
      'plugin-kit(sanity-ui-dependency)',
      'plugin-kit(sanity-ui-styles)',
      'plugin-kit(studio-v7-exports)',
    ])
  },
)

test('verify-package checks the default v6-v7 target and .cjs export targets', async () => {
  const packageJson = await fixturePackageJson()
  expect(validateEsmOnly(packageJson)[0]).toContain('a .cjs file at exports["."]["default"]')
  expect(validatePeerDependencies(packageJson)).toEqual([])
  expect(validateNodeEngine(packageJson)).toEqual([])
  expect(
    validatePeerDependencies({...packageJson, peerDependencies: {sanity: '^6.27.0'}})[0],
  ).toContain('the default; set "sanityPlugin": {"studio": "v7"} for Studio v7 only')
})
