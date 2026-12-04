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

test(
  'the default config reports nothing from the experimental rules',
  {timeout: 60_000},
  async () => {
    expect(await pluginKitFindings('oxlint.config.ts')).toEqual([])
  },
)

test('the experimental rules report the fixture once turned on', {timeout: 60_000}, async () => {
  expect((await pluginKitFindings('oxlint.opt-in.config.ts')).toSorted()).toEqual([
    'plugin-kit(sanity-ui-dependency)',
    'plugin-kit(sanity-ui-styles)',
    'plugin-kit(studio-v7-exports)',
  ])
})

test('verify-package adds no failures without sanityPlugin.studio', async () => {
  const packageJson = await fixturePackageJson()
  expect(validateEsmOnly(packageJson)).toEqual([])
  expect(validatePeerDependencies(packageJson)).toEqual([])
  expect(validateNodeEngine(packageJson)).toEqual([])
})

test('verify-package runs the experimental checks with sanityPlugin.studio', async () => {
  const packageJson = {...(await fixturePackageJson()), sanityPlugin: {studio: 'v6-v7'}}
  expect(validateEsmOnly(packageJson)[0]).toContain('a .cjs file at exports["."]["default"]')
  expect(validatePeerDependencies(packageJson)).toEqual([])
  expect(
    validatePeerDependencies({...packageJson, peerDependencies: {sanity: '^6.27.0'}})[0],
  ).toContain('Experimental:')
})
