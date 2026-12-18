import {fileURLToPath} from 'node:url'

import {RuleTester} from 'oxlint/plugins-dev'
import {describe, it} from 'vitest'

import plugin from './oxlint-plugin'
import {
  readExportChanges,
  sanityExportChangesFile,
  type ExportChangesData,
} from './sanity-export-changes'
import {studioV7Exports} from './studio-v7-exports'

RuleTester.describe = describe
RuleTester.it = it

const ruleTester = new RuleTester({languageOptions: {parserOptions: {lang: 'ts'}}})

ruleTester.run('no-css-module-default-import', plugin.rules['no-css-module-default-import'], {
  valid: [
    "import * as styles from './ThemeCard.module.css'",
    "import {root, title} from './ThemeCard.module.css'",
    "import {root as rootClass} from './ThemeCard.module.css'",
    "import type * as styles from './ThemeCard.module.css'",
    "import './global.css'",
    "import styles from './global.css'",
    "import styles from './styles.module.scss'",
    "import styles from './ThemeCard.module.css.ts'",
    "import styles from 'module.css'",
  ],
  invalid: [
    {
      code: "import styles from './ThemeCard.module.css'",
      output: "import * as styles from './ThemeCard.module.css'",
      errors: [
        {
          messageId: 'noDefault',
          data: {source: './ThemeCard.module.css', name: 'styles'},
          // the report covers the `styles` specifier only (0-based columns)
          line: 1,
          column: 7,
          endLine: 1,
          endColumn: 13,
        },
      ],
    },
    {
      code: "import classes from '@sanity/themer/styles.module.css'",
      output: "import * as classes from '@sanity/themer/styles.module.css'",
      errors: [
        {
          messageId: 'noDefault',
          data: {source: '@sanity/themer/styles.module.css', name: 'classes'},
        },
      ],
    },
    {
      code: "import type styles from './ThemeCard.module.css'",
      output: "import type * as styles from './ThemeCard.module.css'",
      errors: [{messageId: 'noDefault'}],
    },
    {
      name: 'a default import next to named imports has no single-declaration fix',
      code: "import styles, {root} from './ThemeCard.module.css'",
      output: null,
      errors: [{messageId: 'noDefault', data: {source: './ThemeCard.module.css', name: 'styles'}}],
    },
  ],
})

/** The `lib/export-changes.json` of the `sanity` plugin-kit is developed against. */
const exportChanges = readExportChanges(sanityExportChangesFile(fileURLToPath(import.meta.url))!)!
const removedNote = (from: string, name: string) =>
  exportChanges.changes.find((change) => change.from === from && change.name === name)?.note

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
const STRUCTURE = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

const fixture = (name: string) =>
  fileURLToPath(new URL(`../test/fixtures/oxlint/${name}/src/index.ts`, import.meta.url))

ruleTester.run(
  'studio-v7-exports',
  studioV7Exports(() => exportChanges),
  {
    valid: [
      "import {defineType, useClient} from 'sanity'",
      `import {useEditState} from '${LAZY}'`,
      "import {structureTool} from 'sanity/structure'",
      "import {useEditState} from 'some-other-package'",
      "import * as sanity from 'sanity'",
    ],
    invalid: [
      {
        name: 'a moved hook is rewritten to the lazy entry, and the message keeps the hook a plain import',
        code: "import {useEditState} from 'sanity'",
        output: `import {useEditState} from '${LAZY}'`,
        errors: [
          {
            messageId: 'moved',
            data: {
              name: 'useEditState',
              from: 'sanity',
              advice: `Import it from \`${LAZY}\` instead, which Studio v6 exports from 6.27.0 too. That entry is only for code that is loaded lazily: import it from a component that is loaded with React \`lazy()\`, and keep hooks as plain imports inside that component.`,
            },
          },
        ],
      },
      {
        name: 'moved names are split out of a declaration that keeps other names',
        code: "import {defineType, useEditState, type Preview as P} from 'sanity';",
        output: `import {defineType} from 'sanity';\nimport {useEditState, type Preview as P} from '${LAZY}';`,
        errors: [{messageId: 'moved'}, {messageId: 'moved'}],
      },
      {
        name: 'a renamed export keeps its local name',
        code: "import {deskTool, DeskToolProvider} from 'sanity/desk'",
        output: `import {structureTool as deskTool} from 'sanity/structure'\nimport {StructureToolProvider as DeskToolProvider} from '${STRUCTURE}'`,
        errors: [{messageId: 'moved'}, {messageId: 'moved'}],
      },
      {
        name: 're-exports are rewritten like imports',
        code: "export {useEditState as useDocumentEditState} from 'sanity'",
        output: `export {useEditState as useDocumentEditState} from '${LAZY}'`,
        errors: [{messageId: 'moved'}],
      },
      {
        name: 'a type-only declaration stays type-only',
        code: "import type {DeskToolOptions} from 'sanity/desk'",
        output: "import type {StructureToolOptions as DeskToolOptions} from 'sanity/structure'",
        errors: [{messageId: 'moved'}],
      },
      {
        name: 'a removed export has no fix and shows the note from v7',
        code: "import type {SourceClientOptions} from 'sanity'",
        output: null,
        errors: [
          {
            messageId: 'removed',
            data: {
              name: 'SourceClientOptions',
              from: 'sanity',
              note: removedNote('sanity', 'SourceClientOptions'),
            },
          },
        ],
      },
      {
        name: 'an export that becomes @internal on a public entry',
        code: "import {TransformPatches} from 'sanity/_unstable-embedded'",
        output: null,
        errors: [
          {
            messageId: 'internal',
            data: {name: 'TransformPatches', from: 'sanity/_unstable-embedded', v6: 'beta'},
          },
        ],
      },
      {
        name: 'a move to another package is rewritten whatever the v6 floor',
        code: "import {isKeySegment} from 'sanity'",
        output: "import {isKeySegment} from '@sanity/types'",
        errors: [{messageId: 'moved'}],
      },
    ],
  },
)

ruleTester.run(
  'studio-v7-exports without export changes',
  studioV7Exports(() => undefined),
  {
    valid: ["import {useEditState} from 'sanity'", "import {deskTool} from 'sanity/desk'"],
    invalid: [],
  },
)

const LAZY_NOTE =
  ' That entry is only for code that is loaded lazily: import it from a component that is loaded with React `lazy()`, and keep hooks as plain imports inside that component.'

const floorData: ExportChangesData = {
  v6Releases: {publishedThrough: '6.27.0', planned: '6.28.0'},
  changes: [
    {
      name: 'useSince600',
      from: 'sanity',
      kind: 'runtime',
      fate: 'moved',
      to: LAZY,
      v6Since: '6.0.0',
    },
    {
      name: 'useSince627',
      from: 'sanity',
      kind: 'runtime',
      fate: 'moved',
      to: LAZY,
      v6Since: '6.27.0',
    },
    {
      name: 'useSince628',
      from: 'sanity',
      kind: 'runtime',
      fate: 'moved',
      to: LAZY,
      v6Since: '6.28.0',
    },
    // No published export changes have a move without a v6 release yet
    {
      name: 'useStudioV7Only',
      from: 'sanity',
      kind: 'runtime',
      fate: 'moved',
      to: 'sanity/structure',
      v6Since: null,
    },
  ],
  internalsFirstAvailable: {
    [LAZY]: {'6.27.0': ['useInternal627'], '6.28.0': ['useInternal628']},
  },
}

const PLANNED = ' (6.28.0 is planned, but not published as a stable release yet)'

ruleTester.run(
  'studio-v7-exports against the v6 floor',
  studioV7Exports(() => floorData),
  {
    valid: [
      {
        name: 'no moved or internals imports on a ^6.0.0 floor',
        code: "import {defineType} from 'sanity'",
        filename: fixture('floor-6.0'),
      },
      {
        name: 'a shared path the floor has',
        code: `import {useSince600, useSince627, useInternal627} from '${LAZY}'`,
        filename: fixture('floor-6.27'),
      },
      {code: `import {useSince628} from '${LAZY}'`, filename: fixture('floor-6.28')},
      {
        name: 'the v7 target has no v6 floor',
        code: `import {useSince628, useInternal628, useNotOnV6} from '${LAZY}'`,
        filename: fixture('studio-v7'),
      },
    ],
    invalid: [
      {
        name: 'a 6.27 name on the shared path with a ^6.0.0 floor',
        code: `import {useSince627} from '${LAZY}'`,
        filename: fixture('floor-6.0'),
        errors: [
          {
            messageId: 'aboveFloor',
            data: {name: 'useSince627', from: LAZY, since: '6.27.0', planned: '', floor: '6.0.0'},
          },
        ],
      },
      {
        name: 'a 6.27 name on the old path with a ^6.0.0 floor is not rewritten',
        code: "import {useSince627} from 'sanity'",
        filename: fixture('floor-6.0'),
        output: null,
        errors: [
          {
            messageId: 'movedAboveFloor',
            data: {
              name: 'useSince627',
              from: 'sanity',
              to: LAZY,
              since: '6.27.0',
              planned: '',
              floor: '6.0.0',
              lazy: LAZY_NOTE,
            },
          },
        ],
      },
      {
        name: 'a name the ^6.0.0 floor has is rewritten',
        code: "import {useSince600} from 'sanity'",
        filename: fixture('floor-6.0'),
        output: `import {useSince600} from '${LAZY}'`,
        errors: [{messageId: 'moved'}],
      },
      {
        name: 'on a ^6.27.0 floor only the 6.27 name is rewritten',
        code: "import {useSince628, useSince627} from 'sanity'",
        filename: fixture('floor-6.27'),
        output: `import {useSince628} from 'sanity'\nimport {useSince627} from '${LAZY}'`,
        errors: [
          {
            messageId: 'movedAboveFloor',
            data: {
              name: 'useSince628',
              from: 'sanity',
              to: LAZY,
              since: '6.28.0',
              planned: PLANNED,
              floor: '6.27.0',
              lazy: LAZY_NOTE,
            },
          },
          {messageId: 'moved'},
        ],
      },
      {
        name: 'a 6.28 name on the shared path with a ^6.27.0 floor',
        code: `import {useSince628} from '${LAZY}'`,
        filename: fixture('floor-6.27'),
        errors: [
          {
            messageId: 'aboveFloor',
            data: {
              name: 'useSince628',
              from: LAZY,
              since: '6.28.0',
              planned: PLANNED,
              floor: '6.27.0',
            },
          },
        ],
      },
      {
        name: 'a catalog range counts as the default ^6.27.0',
        code: `import {useSince628} from '${LAZY}'`,
        filename: fixture('floor-catalog'),
        errors: [
          {
            messageId: 'aboveFloor',
            data: {
              name: 'useSince628',
              from: LAZY,
              since: '6.28.0',
              planned: PLANNED,
              floor: '6.27.0',
            },
          },
        ],
      },
      {
        code: "import {useSince628} from 'sanity'",
        filename: fixture('floor-6.28'),
        output: `import {useSince628} from '${LAZY}'`,
        errors: [{messageId: 'moved'}],
      },
      {
        name: 'an internals name from the v6 snapshot on a floor below it',
        code: `import {useInternal628} from '${LAZY}'`,
        filename: fixture('floor-6.27'),
        errors: [
          {
            messageId: 'aboveFloor',
            data: {
              name: 'useInternal628',
              from: LAZY,
              since: '6.28.0',
              planned: PLANNED,
              floor: '6.27.0',
            },
          },
        ],
      },
      {
        name: 'an internals name that no v6 release exports',
        code: `import {useNotOnV6} from '${LAZY}'`,
        filename: fixture('floor-6.27'),
        errors: [{messageId: 'notOnV6', data: {name: 'useNotOnV6', from: LAZY}}],
      },
      {
        name: 'the v7 target always rewrites',
        code: "import {useSince628, useSince627} from 'sanity'",
        filename: fixture('studio-v7'),
        output: `import {useSince628, useSince627} from '${LAZY}'`,
        errors: [{messageId: 'moved'}, {messageId: 'moved'}],
      },
      {
        name: 'a move to a path no v6 release exports is not rewritten while the plugin supports v6',
        code: "import {useStudioV7Only} from 'sanity'",
        filename: fixture('floor-6.27'),
        output: null,
        errors: [
          {
            messageId: 'movedNotOnV6',
            data: {name: 'useStudioV7Only', from: 'sanity', to: 'sanity/structure', lazy: ''},
          },
        ],
      },
      {
        name: 'importing it from that path is reported like a name no v6 release exports',
        code: "import {useStudioV7Only} from 'sanity/structure'",
        filename: fixture('floor-6.27'),
        errors: [{messageId: 'notOnV6', data: {name: 'useStudioV7Only', from: 'sanity/structure'}}],
      },
      {
        name: 'the v7 target rewrites a move no v6 release has',
        code: "import {useStudioV7Only} from 'sanity'",
        filename: fixture('studio-v7'),
        output: "import {useStudioV7Only} from 'sanity/structure'",
        errors: [{messageId: 'moved'}],
      },
    ],
  },
)

ruleTester.run('sanity-ui-dependency', plugin.rules['sanity-ui-dependency'], {
  valid: [
    {code: "import {Card} from '@sanity/ui'", filename: fixture('ui-v4')},
    {code: "import {Card} from 'ui5'", filename: fixture('ui-v5-alias')},
    {code: "import {Card} from '@sanity/ui'", filename: fixture('ui-private')},
    {
      name: 'a name that is not an alias of @sanity/ui',
      code: "import {x} from 'ui5'",
      filename: fixture('ui-v4'),
    },
  ],
  invalid: [
    {
      code: "import {Card} from '@sanity/ui'",
      filename: fixture('ui-dev-dependency'),
      errors: [{messageId: 'wrongField', data: {name: '@sanity/ui', field: 'devDependencies'}}],
    },
    {
      name: 'an npm alias of @sanity/ui in peerDependencies',
      code: "import {Card} from 'ui5'",
      filename: fixture('ui-dev-dependency'),
      errors: [{messageId: 'wrongField', data: {name: 'ui5', field: 'peerDependencies'}}],
    },
    {
      code: "export {Card} from '@sanity/ui/theme'",
      filename: fixture('ui-v5-alias'),
      errors: [{messageId: 'missing', data: {name: '@sanity/ui'}}],
    },
  ],
})

ruleTester.run('sanity-ui-styles', plugin.rules['sanity-ui-styles'], {
  valid: [
    {code: "import '@sanity/ui/styles.css'\nexport * from './Input'", filename: fixture('ui-v4')},
    {code: "import 'ui5/styles.css'\nimport {Card} from 'ui5'", filename: fixture('ui-v5-alias')},
    {
      name: 'an entry that never reaches @sanity/ui, such as migrations',
      code: "export const migrate = () => import('node:fs')",
      filename: fixture('ui-v4'),
    },
    {
      name: 'type-only imports render nothing',
      code: "import type {Theme} from '@sanity/ui'\nexport type {Theme}\nexport {schema} from './schema'",
      filename: fixture('ui-v4').replace('index.ts', 'schema.ts'),
    },
    {
      name: 'v3 ships no stylesheet',
      code: "import {Card} from '@sanity/ui'",
      filename: fixture('ui-v3'),
    },
    {
      name: 'only entrypoints need it',
      code: "import {Card} from '@sanity/ui'",
      filename: fixture('ui-v4').replace('index.ts', 'Component.tsx'),
    },
    {code: "import {Card} from '@sanity/ui'", filename: fixture('ui-private')},
  ],
  invalid: [
    {
      name: 'an entry that reaches @sanity/ui through a local module',
      code: "export * from './Input'",
      filename: fixture('ui-v4'),
      output: "import '@sanity/ui/styles.css'\nexport * from './Input'",
      errors: [
        {messageId: 'missing', data: {name: '@sanity/ui', stylesheet: '@sanity/ui/styles.css'}},
      ],
    },
    {
      name: 'a lazily loaded module counts',
      code: "export const Input = lazy(() => import('./Input.tsx'))",
      filename: fixture('ui-v4'),
      output:
        "import '@sanity/ui/styles.css'\nexport const Input = lazy(() => import('./Input.tsx'))",
      errors: [{messageId: 'missing'}],
    },
    {
      name: 'an npm alias of v5 imports the stylesheet through the alias',
      code: "import {Card} from 'ui5'",
      filename: fixture('ui-v5-alias'),
      output: "import 'ui5/styles.css'\nimport {Card} from 'ui5'",
      errors: [{messageId: 'missing', data: {name: 'ui5', stylesheet: 'ui5/styles.css'}}],
    },
  ],
})

ruleTester.run('sanity-studio-plugin-keyword', plugin.rules['sanity-studio-plugin-keyword'], {
  valid: [
    {code: "export {plugin} from './plugin'", filename: fixture('studio-plugin-keyword')},
    {code: "export {plugin} from './plugin'", filename: fixture('ui-private')},
    {
      name: 'only entrypoints are checked',
      code: 'export const Input = () => null',
      filename: fixture('ui-v4').replace('index.ts', 'Input.tsx'),
    },
  ],
  invalid: [
    {
      code: "export {plugin} from './plugin'",
      filename: fixture('studio-plugin-keyword-missing'),
      errors: [{messageId: 'missing', data: {keyword: 'sanity-studio-plugin'}, line: 1, column: 0}],
    },
    {
      name: 'a package.json without keywords, at an entrypoint behind a `source` condition',
      code: "export {plugin} from './plugin'",
      filename: fixture('ui-v4'),
      errors: [{messageId: 'missing'}],
    },
    {
      name: 'every entrypoint reports it',
      code: 'export const schema = {}',
      filename: fixture('ui-v4').replace('index.ts', 'schema.ts'),
      errors: [{messageId: 'missing'}],
    },
  ],
})
