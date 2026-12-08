import {mkdirSync, mkdtempSync, writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'

import {describe, expect, test} from 'vitest'

import {readMovedExports} from './movedExports'
import {isStandIn} from './standIns'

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
const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

describe('readMovedExports', () => {
  test.each(Object.entries(importedByPlugins))(
    'maps what plugins import from %s',
    (from, names) => {
      const moved = movedExports.get(from)
      expect(names.filter((name) => !moved?.has(name))).toEqual([])
    },
  )

  test('maps names v7 renamed to their new name', () => {
    expect(movedExports.get('sanity/desk')?.get('deskTool')).toMatchObject({
      movedTo: 'sanity/structure',
      name: 'structureTool',
    })
  })

  test('maps removed exports with a stand-in to it, and leaves the other removed exports alone', () => {
    const sanity = movedExports.get('sanity')
    expect({
      useSource: sanity?.get('useSource'),
      useColorScheme: sanity?.get('useColorScheme'),
      DocumentStatusIndicator: sanity?.get('DocumentStatusIndicator'),
    }).toEqual({
      useSource: {
        movedTo: 'virtual:temporary-studio-v7-compat/use-source',
        removed: expect.stringContaining('Use `useWorkspace` from `sanity`'),
      },
      useColorScheme: {
        movedTo: 'virtual:temporary-studio-v7-compat/use-color-scheme',
        removed: expect.stringContaining('Use `useColorSchemeValue` from `sanity`'),
      },
      DocumentStatusIndicator: undefined,
    })
  })

  test('every target exports the name at runtime', {timeout: 60_000}, async () => {
    const require = createRequire(join(sanityDir, 'package.json'))
    const moves = [...movedExports]
      .flatMap(([from, moved]) =>
        [...moved].map(([name, {movedTo, name: renamed = name}]) => ({
          from,
          name,
          movedTo,
          renamed,
        })),
      )
      .filter(({movedTo}) => !isStandIn(movedTo))
    const entries = new Map(
      await Promise.all(
        [...new Set(moves.map(({movedTo}) => movedTo))].map(
          async (to): Promise<[string, Record<string, unknown>]> => [
            to,
            await import(require.resolve(to)),
          ],
        ),
      ),
    )
    const missing = moves
      .filter(({movedTo, renamed}) => entries.get(movedTo)?.[renamed] === undefined)
      .map(({from, name, movedTo, renamed}) => `${from} ${name} -> ${movedTo} ${renamed}`)
    expect(missing).toEqual([])
  })

  test('reads runtime changes only, and skips keys that are not entries', () => {
    const dir = mkdtempSync(join(tmpdir(), 'studio-v7-compat-'))
    mkdirSync(join(dir, 'lib'))
    const preview = {movedTo: LAZY, kind: 'runtime', v6Since: '6.27.0'}
    writeFileSync(
      join(dir, 'lib/export-changes.json'),
      JSON.stringify({
        'sanity': {
          Preview: preview,
          LocaleSource: {movedTo: 'sanity/i18n', kind: 'type'},
          DocumentStatusIndicator: {removed: 'Removed in v7.', kind: 'runtime'},
          useSource: {removed: 'Removed in v7. Use `useWorkspace`.', kind: 'runtime'},
        },
        'sanity/structure': {
          useSource: {removed: 'Removed in v7.', kind: 'runtime'},
        },
        'sanity/presentation': {
          PresentationPluginOptions: {removed: 'Removed in v7.', kind: 'type'},
        },
        '$v6': {releases: {publishedThrough: '6.28.0'}},
        '$internal': {'sanity/_unstable-embedded': {TransformPatches: {kind: 'runtime'}}},
      }),
    )
    expect(readMovedExports(dir)).toEqual(
      new Map([
        [
          'sanity',
          new Map<string, unknown>([
            ['Preview', preview],
            [
              'useSource',
              {
                movedTo: 'virtual:temporary-studio-v7-compat/use-source',
                removed: 'Removed in v7. Use `useWorkspace`.',
              },
            ],
          ]),
        ],
      ]),
    )
  })

  test('is empty for a studio that does not publish its export changes', () => {
    expect(readMovedExports(mkdtempSync(join(tmpdir(), 'studio-v7-compat-'))).size).toBe(0)
  })
})
