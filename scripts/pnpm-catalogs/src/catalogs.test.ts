import {execFileSync} from 'node:child_process'
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

import {expect, test} from 'vitest'

import {NEXT_CATALOG_DIST_TAG, STUDIO_V7_IS_GENERALLY_AVAILABLE} from './nextCatalogDistTag.ts'

/**
 * Bots and Renovate should not be able to change these catalogs in a pull
 * request whose only delta is `pnpm-workspace.yaml` and the lockfile, because
 * that is where accidents slip through.
 */
const LOCKED_CATALOGS = {
  'peer-next-major': {
    'react': '^19.3.1',
    'react-dom': '^19.3.1',
    'sanity': '^7.0.0-0',
    'styled-components': '^6.7.0',
  },
  'legacy': {
    '@sanity/mutator': '6.27.0',
    '@sanity/schema': '6.27.0',
    '@sanity/types': '6.27.0',
    '@sanity/util': '6.27.0',
    '@sanity/vision': '6.27.0',
    'groq': '6.27.0',
    'react': '19.2.2',
    'react-dom': '19.2.2',
    'sanity': '6.27.0',
    'styled-components': '6.1.15',
  },
} as const

const NEXT_CATALOG_PACKAGES = [
  '@sanity/mutator',
  '@sanity/schema',
  '@sanity/types',
  '@sanity/util',
  '@sanity/vision',
  'groq',
  'sanity',
] as const

const workspaceDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')
const workspaceYaml = join(workspaceDir, 'pnpm-workspace.yaml')
const LEGACY_ANCHOR = '    sanity: 6.27.0\n'

test('peer-next-major catalog is locked', () => {
  const message = lockedCatalogMessage('peer-next-major')
  expect(message).toBe(
    'The `peer-next-major` catalog in pnpm-workspace.yaml is locked, and only Cody can change it. ' +
      'Bots and Renovate must not change it in a pull request whose only delta is pnpm-workspace.yaml and the lockfile, ' +
      'because that is where accidents slip through.',
  )
  expect(readCatalogs()['peer-next-major'], message).toEqual(LOCKED_CATALOGS['peer-next-major'])
})

test('legacy catalog is locked', () => {
  const message = lockedCatalogMessage('legacy')
  expect(message).toBe(
    'The `legacy` catalog in pnpm-workspace.yaml is locked, and only Cody can change it. ' +
      'Bots and Renovate must not change it in a pull request whose only delta is pnpm-workspace.yaml and the lockfile, ' +
      'because that is where accidents slip through.',
  )
  expect(readCatalogs()['legacy'], message).toEqual(LOCKED_CATALOGS.legacy)
})

test('an extra entry in a locked catalog fails the lock, whatever its quoting, indent or line endings', () => {
  expect(readFileSync(workspaceYaml, 'utf8')).toContain(LEGACY_ANCHOR)

  for (const extra of [
    '    left-pad: 1.3.0',
    '    "left-pad": 1.3.0',
    "    'left-pad': 1.3.0",
    '      left-pad: 1.3.0',
    '\tleft-pad: 1.3.0',
  ]) {
    expect(() =>
      expect(
        readWorkspaceCopy((source) => source.replace(LEGACY_ANCHOR, `${LEGACY_ANCHOR}${extra}\n`))
          .legacy,
      ).toEqual(LOCKED_CATALOGS.legacy),
    ).toThrow()
  }
})

test('CRLF line endings read the same catalogs', () => {
  expect(readWorkspaceCopy((source) => source.replace(/\n/g, '\r\n'))).toEqual(readCatalogs())
})

test('next catalog is the NEXT_CATALOG_DIST_TAG dist-tag', () => {
  const expected = Object.fromEntries(
    NEXT_CATALOG_PACKAGES.map((name) => [name, NEXT_CATALOG_DIST_TAG]),
  )

  expect(
    readCatalogs()['next'],
    `The \`next\` catalog must be the \`${NEXT_CATALOG_DIST_TAG}\` dist-tag, not a pinned version. ` +
      'That tag comes from NEXT_CATALOG_DIST_TAG in scripts/pnpm-catalogs/src/nextCatalogDistTag.ts.',
  ).toEqual(expected)
})

test('STUDIO_V7_IS_GENERALLY_AVAILABLE matches the sanity that dev/test-studio locks', () => {
  const version = lockedTestStudioSanity()
  expect(version, 'dev/test-studio must lock a Studio v7 `sanity`').toMatch(/^7\./)

  expect(STUDIO_V7_IS_GENERALLY_AVAILABLE, gaMessage(version)).toBe(!version.startsWith('7.0.0-'))
})

function lockedCatalogMessage(catalog: 'peer-next-major' | 'legacy'): string {
  return (
    `The \`${catalog}\` catalog in pnpm-workspace.yaml is locked, and only Cody can change it. ` +
    'Bots and Renovate must not change it in a pull request whose only delta is pnpm-workspace.yaml and the lockfile, ' +
    'because that is where accidents slip through.'
  )
}

function gaMessage(version: string): string {
  return (
    `dev/test-studio locks sanity ${version}. ` +
    (STUDIO_V7_IS_GENERALLY_AVAILABLE
      ? 'That is a 7.0.0 prerelease, so Studio v7 is not GA yet and STUDIO_V7_IS_GENERALLY_AVAILABLE must be false.'
      : 'That is past the 7.0.0 prereleases, so Studio v7 is GA: set STUDIO_V7_IS_GENERALLY_AVAILABLE to true.') +
    ' The constant is in scripts/pnpm-catalogs/src/nextCatalogDistTag.ts.'
  )
}

/** The `sanity` version in the lockfile for `dev/test-studio`, which installs `catalog:next`. */
function lockedTestStudioSanity(): string {
  const output = execFileSync(
    'pnpm',
    [
      '-C',
      join(workspaceDir, 'dev/test-studio'),
      '--config.verify-deps-before-run=false',
      'list',
      'sanity',
      '--json',
      '--depth=0',
      '--lockfile-only',
    ],
    {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']},
  )
  const [project]: [{dependencies: {sanity: {version: string}}}] = JSON.parse(output)
  return project.dependencies.sanity.version
}

/**
 * Reads catalogs with pnpm's own workspace parser, so every entry pnpm would
 * install is seen, whatever its quoting, indentation or line endings. A file
 * pnpm cannot parse makes this throw, which fails the lock.
 */
function readCatalogs(dir: string = workspaceDir): Record<string, Record<string, string>> {
  const output = execFileSync(
    'pnpm',
    ['-C', dir, '--config.verify-deps-before-run=false', 'config', 'get', 'catalogs', '--json'],
    {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']},
  )
  return JSON.parse(output)
}

function readWorkspaceCopy(
  mutate: (source: string) => string,
): Record<string, Record<string, string>> {
  const dir = mkdtempSync(join(tmpdir(), 'pnpm-catalogs-'))
  try {
    writeFileSync(join(dir, 'pnpm-workspace.yaml'), mutate(readFileSync(workspaceYaml, 'utf8')))
    return readCatalogs(dir)
  } finally {
    rmSync(dir, {recursive: true, force: true})
  }
}
