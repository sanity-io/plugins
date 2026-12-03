import {execFileSync} from 'node:child_process'
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

import {expect, test} from 'vitest'

import {nextCatalogDistTag, STUDIO_V7_IS_GENERALLY_AVAILABLE} from './nextCatalogDistTag.ts'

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

test('next catalog is the dist-tag from STUDIO_V7_IS_GENERALLY_AVAILABLE', () => {
  const tag = nextCatalogDistTag()
  const message = nextCatalogMessage(STUDIO_V7_IS_GENERALLY_AVAILABLE)
  expect(message).toContain('STUDIO_V7_IS_GENERALLY_AVAILABLE')
  expect(message).toContain('scripts/pnpm-catalogs/src/nextCatalogDistTag.ts')
  expect(message).toContain(`\`${tag}\``)
  const entries = readCatalogs()['next']
  const expected = Object.fromEntries(NEXT_CATALOG_PACKAGES.map((name) => [name, tag]))

  expect(entries, message).toEqual(expected)
})

test('the GA switch is STUDIO_V7_IS_GENERALLY_AVAILABLE', () => {
  expect(nextCatalogDistTag(false)).toBe('next-major')
  expect(nextCatalogDistTag(true)).toBe('next')
  expect(nextCatalogDistTag()).toBe(nextCatalogDistTag(STUDIO_V7_IS_GENERALLY_AVAILABLE))
  expect(nextCatalogMessage(false)).toBe(
    'The `next` catalog must be the `next-major` dist-tag, not a pinned version. ' +
      'That tag comes from STUDIO_V7_IS_GENERALLY_AVAILABLE in scripts/pnpm-catalogs/src/nextCatalogDistTag.ts. ' +
      'It is false, so every entry is `next-major`. When Studio v7 is GA, flip that constant to true and the catalog must be `next`.',
  )
  expect(nextCatalogMessage(true)).toBe(
    'The `next` catalog must be the `next` dist-tag, not a pinned version. ' +
      'That tag comes from STUDIO_V7_IS_GENERALLY_AVAILABLE in scripts/pnpm-catalogs/src/nextCatalogDistTag.ts. ' +
      'It is true, so every entry is `next`.',
  )
})

function lockedCatalogMessage(catalog: 'peer-next-major' | 'legacy'): string {
  return (
    `The \`${catalog}\` catalog in pnpm-workspace.yaml is locked, and only Cody can change it. ` +
    'Bots and Renovate must not change it in a pull request whose only delta is pnpm-workspace.yaml and the lockfile, ' +
    'because that is where accidents slip through.'
  )
}

function nextCatalogMessage(studioV7IsGenerallyAvailable: boolean): string {
  const tag = nextCatalogDistTag(studioV7IsGenerallyAvailable)
  const state = studioV7IsGenerallyAvailable
    ? 'It is true, so every entry is `next`.'
    : 'It is false, so every entry is `next-major`. When Studio v7 is GA, flip that constant to true and the catalog must be `next`.'

  return (
    `The \`next\` catalog must be the \`${tag}\` dist-tag, not a pinned version. ` +
    'That tag comes from STUDIO_V7_IS_GENERALLY_AVAILABLE in scripts/pnpm-catalogs/src/nextCatalogDistTag.ts. ' +
    state
  )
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
