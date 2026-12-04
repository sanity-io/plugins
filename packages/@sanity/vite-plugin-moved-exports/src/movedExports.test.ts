import {mkdirSync, mkdtempSync, writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'

import {describe, expect, test} from 'vitest'

import {standIns} from './compat'
import {parseTombstones, readMovedExports} from './movedExports'

const sanityDir = dirname(createRequire(import.meta.url).resolve('sanity/package.json'))
const movedExports = readMovedExports(sanityDir)

/** Names that published plugins and a production studio import from the public entries, and that v7 moved. */
const importedByPlugins: Record<string, string[]> = {
  'sanity': [
    'CommandList',
    'ContextMenuButton',
    'DEFAULT_STUDIO_CLIENT_OPTIONS',
    'DocumentPreviewPresence',
    'FormCallbacksProvider',
    'FormField',
    'FormFieldHeaderText',
    'FormInput',
    'MemberField',
    'MemberFieldError',
    'ObjectInputMember',
    'PerspectiveProvider',
    'PresenceOverlay',
    'Preview',
    'PreviewCard',
    'SanityDefaultPreview',
    'TextWithTone',
    'VirtualizerScrollInstanceProvider',
    'collate',
    'createHookFromObservableFactory',
    'createPatchChannel',
    'fromMutationPatches',
    'getPreviewStateObservable',
    'getPreviewValueWithFallback',
    'getReleaseIdFromReleaseDocumentId',
    'getValueAtPath',
    'isKeySegment',
    'isRecord',
    'resolveInitialValueForType',
    'truncateString',
    'useDocumentOperation',
    'useDocumentPairPermissions',
    'useDocumentPresence',
    'useDocumentPreviewValues',
    'useDocumentValues',
    'useEditState',
    'useFormCallbacks',
    'useInitialValueResolverContext',
    'useRelativeTime',
    'useResolveInitialValueForType',
    'useSyncState',
    'useTranslation',
    'useUserStore',
  ],
  'sanity/structure': ['DocumentInspectorHeader', 'DocumentPaneProvider', 'useDocumentPane'],
}

describe('parseTombstones', () => {
  test('maps moved runtime exports to their new entry', () => {
    expect(
      parseTombstones(`
/**
 * @deprecated Moved to \`sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy\`. Import it only from code that is loaded lazily.
 */
export declare const useEditState: never
/**
 * @deprecated Moved to \`@sanity/types\`.
 */
export declare const isKeySegment: never
/**
 * @deprecated Removed in v7.
 */
export declare const DocumentStatusIndicator: never
/**
 * @deprecated Moved to \`sanity/i18n\`.
 */
export type LocaleSource = never
`),
    ).toEqual(
      new Map([
        [
          'useEditState',
          'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy',
        ],
        ['isKeySegment', '@sanity/types'],
      ]),
    )
  })

  test('reads tombstones typed with the branded `Tombstone` type', () => {
    expect(
      parseTombstones(`
type Tombstone<Message extends string> = {readonly [TOMBSTONE]: Message}
/**
 * @deprecated Moved to \`@sanity/types\`.
 */
export declare const isKeySegment: Tombstone<'\`isKeySegment\` moved from \`sanity\` to \`@sanity/types\` in v7.'>
/**
 * @deprecated Moved to \`sanity/cli\`.
 */
export declare const resolveConfig: never
/**
 * @deprecated Moved to \`sanity/i18n\`.
 */
export type LocaleSource = Tombstone<'\`LocaleSource\` moved from \`sanity\` to \`sanity/i18n\` in v7.'> & {}
`),
    ).toEqual(
      new Map([
        ['isKeySegment', '@sanity/types'],
        ['resolveConfig', 'sanity/cli'],
      ]),
    )
  })

  test('takes the target from the tombstone, whatever entry it names', () => {
    expect(
      parseTombstones(`
/**
 * @deprecated Moved to \`sanity/_singletons\`.
 */
export declare const FeedbackContext: never
`),
    ).toEqual(new Map([['FeedbackContext', 'sanity/_singletons']]))
  })
})

describe('readMovedExports', () => {
  test.each(Object.entries(importedByPlugins))(
    'maps what plugins import from %s',
    (from, names) => {
      const moved = movedExports.get(from)
      expect(names.filter((name) => !moved?.has(name))).toEqual([])
    },
  )

  test('leaves exports that v7 removed without a new home alone', () => {
    expect(movedExports.get('sanity')?.has('DocumentStatusIndicator')).toBe(false)
  })

  test('maps removed exports with a stand-in to it', () => {
    const moved = readMovedExports(sanityDir, standIns).get('sanity')
    expect({
      DocumentStatusIndicator: moved?.get('DocumentStatusIndicator'),
      useColorScheme: moved?.get('useColorScheme'),
      useSource: moved?.get('useSource'),
    }).toEqual({
      DocumentStatusIndicator: 'virtual:sanity-moved-exports/document-status-indicator',
      useColorScheme: 'virtual:sanity-moved-exports/use-color-scheme',
      useSource: 'virtual:sanity-moved-exports/use-source',
    })
  })

  test('maps contexts moved to `sanity/_singletons` from every source entry', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'moved-exports-'))
    mkdirSync(join(dir, 'lib'))
    const exports = {
      '.': './lib/index.js',
      './structure': './lib/structure.js',
      './router': './lib/router.js',
    }
    writeFileSync(join(dir, 'package.json'), JSON.stringify({exports}))
    const tombstone = (name: string) =>
      `/**\n * @deprecated Moved to \`sanity/_singletons\`.\n */\nexport declare const ${name}: never\n`
    writeFileSync(join(dir, 'lib/index.d.ts'), tombstone('FeedbackContext'))
    writeFileSync(join(dir, 'lib/structure.d.ts'), tombstone('PaneRouterContext'))
    writeFileSync(join(dir, 'lib/router.d.ts'), tombstone('RouterContext'))

    expect(readMovedExports(dir)).toEqual(
      new Map([
        ['sanity', new Map([['FeedbackContext', 'sanity/_singletons']])],
        ['sanity/structure', new Map([['PaneRouterContext', 'sanity/_singletons']])],
        ['sanity/router', new Map([['RouterContext', 'sanity/_singletons']])],
      ]),
    )
    const singletons: Record<string, unknown> = await import(
      createRequire(join(sanityDir, 'package.json')).resolve('sanity/_singletons')
    )
    expect(
      ['FeedbackContext', 'PaneRouterContext', 'RouterContext'].filter((name) => !singletons[name]),
    ).toEqual([])
  })

  test('every target exports the name at runtime', {timeout: 60_000}, async () => {
    const require = createRequire(join(sanityDir, 'package.json'))
    const moves = [...movedExports].flatMap(([from, moved]) =>
      [...moved].map(([name, to]) => ({from, name, to})),
    )
    const entries = new Map(
      await Promise.all(
        [...new Set(moves.map(({to}) => to))].map(
          async (to): Promise<[string, Record<string, unknown>]> => [
            to,
            await import(require.resolve(to)),
          ],
        ),
      ),
    )
    const missing = moves
      .filter(({name, to}) => entries.get(to)?.[name] === undefined)
      .map(({from, name, to}) => `${from} ${name} -> ${to}`)
    expect(missing).toEqual([])
  })

  test('is empty for a studio without tombstones', () => {
    const dir = mkdtempSync(join(tmpdir(), 'moved-exports-'))
    mkdirSync(join(dir, 'lib'))
    writeFileSync(join(dir, 'package.json'), JSON.stringify({exports: {'.': './lib/index.js'}}))
    writeFileSync(join(dir, 'lib/index.d.ts'), 'export declare const defineType: () => void\n')
    expect(readMovedExports(dir).size).toBe(0)
  })
})
