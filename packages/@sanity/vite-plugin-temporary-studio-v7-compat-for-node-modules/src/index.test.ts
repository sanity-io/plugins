import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import {createRequire} from 'node:module'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

import {build, createServer, createServerModuleRunner, type Plugin} from 'vite'
import {beforeAll, describe, expect, test, vi} from 'vitest'
import {getPackageExportsManifest} from 'vitest-package-exports'

import {temporaryStudioV7CompatForNodeModules} from './index'

const sanityDir = dirname(createRequire(import.meta.url).resolve('sanity/package.json'))
const sanityRequire = createRequire(join(sanityDir, 'package.json'))

const packages: Record<string, {peer: boolean; code: string}> = {
  'plugin-with-hooks': {
    peer: true,
    code: `import {createHookFromObservableFactory, TextWithTone, isKeySegment, useTranslation, defineType} from 'sanity'
export const names = {createHookFromObservableFactory, TextWithTone, isKeySegment, useTranslation, defineType}`,
  },
  'plugin-with-pane': {
    peer: true,
    code: `import {useDocumentPane} from 'sanity/structure'
import {deskTool} from 'sanity/desk'
export {Preview} from 'sanity'
export const names = {useDocumentPane, deskTool}`,
  },
  'plugin-up-to-date': {
    peer: true,
    code: `import {defineType} from 'sanity'
export const names = {defineType}`,
  },
}

/** The studio's own code, importing exports v7 moved the v6 way. */
const ownCode = `import {defineType} from 'sanity'
import {
  Preview,
  useTranslation,
} from 'sanity'
export const types = {defineType: typeof defineType, Preview: typeof Preview, useTranslation: typeof useTranslation}
`

/** An installed plugin that renders hooks v7 removed, imported the v6 way, inside the contexts their successors read. */
const removedHooks = `import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {useColorScheme, useSource} from 'sanity'
import {ColorSchemeValueContext, WorkspaceContext} from 'sanity/_singletons'

function Probe() {
  const {name} = useSource()
  const {scheme, setScheme} = useColorScheme()
  return createElement('output', null, [name, scheme, String(setScheme)].join(' '))
}

export const markup = renderToStaticMarkup(
  createElement(
    WorkspaceContext.Provider,
    {value: {name: 'fixture'}},
    createElement(ColorSchemeValueContext.Provider, {value: 'dark'}, createElement(Probe)),
  ),
)
`

/** The same module wherever it is, so only where it is decides whether it is rewritten. */
const sameCode = `import {Preview} from 'sanity'
export const types = {Preview: typeof Preview}
`

const entry = `import * as hooks from 'plugin-with-hooks'
import * as pane from 'plugin-with-pane'
import * as upToDate from 'plugin-up-to-date'
export const types = Object.fromEntries(
  Object.entries({...hooks.names, ...pane.names, Preview: pane.Preview, ...upToDate.names}).map(([k, v]) => [k, typeof v]),
)
`

let root: string

function createStudio(parent = tmpdir()): string {
  const root = mkdtempSync(join(parent, 'studio-v7-compat-'))
  mkdirSync(join(root, 'node_modules'))
  symlinkSync(sanityDir, join(root, 'node_modules/sanity'), 'dir')
  for (const name of ['react', 'react-dom']) {
    symlinkSync(
      dirname(sanityRequire.resolve(`${name}/package.json`)),
      join(root, 'node_modules', name),
      'dir',
    )
  }
  for (const [name, {peer, code}] of Object.entries(packages)) {
    const dir = join(root, 'node_modules', name)
    mkdirSync(dir)
    writeFileSync(
      join(dir, 'package.json'),
      JSON.stringify({
        name,
        type: 'module',
        exports: './index.js',
        ...(peer ? {peerDependencies: {sanity: '*'}} : {}),
      }),
    )
    writeFileSync(join(dir, 'index.js'), code)
  }
  // An installed bundle of plugins that does not depend on `sanity`, with a plugin the studio only reaches through it
  for (const [name, pkg, code] of [
    ['plugin-nested', {peerDependencies: {sanity: '*'}}, sameCode],
    [
      'plugin-bundle',
      {dependencies: {'plugin-nested': '*'}},
      `export {types} from 'plugin-nested'\n`,
    ],
  ] as const) {
    mkdirSync(join(root, 'node_modules', name))
    writeFileSync(
      join(root, 'node_modules', name, 'package.json'),
      JSON.stringify({name, type: 'module', exports: './index.js', ...pkg}),
    )
    writeFileSync(join(root, 'node_modules', name, 'index.js'), code)
  }
  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({
      name: 'studio',
      type: 'module',
      dependencies: Object.fromEntries(
        ['react', 'react-dom', 'sanity', 'linked', 'plugin-bundle', ...Object.keys(packages)].map(
          (name) => [name, '*'],
        ),
      ),
    }),
  )
  writeFileSync(join(root, 'bundle-entry.js'), `export {types} from 'plugin-bundle'\n`)
  writeFileSync(join(root, 'entry.js'), entry)
  mkdirSync(join(root, 'src'))
  writeFileSync(join(root, 'src/PostPreview.js'), ownCode)
  writeFileSync(join(root, 'src/same-code.js'), sameCode)
  mkdirSync(join(root, 'node_modules/same-code'))
  writeFileSync(join(root, 'node_modules/same-code/index.js'), sameCode)
  mkdirSync(join(root, 'node_modules/removed-hooks'))
  writeFileSync(join(root, 'node_modules/removed-hooks/index.js'), removedHooks)
  mkdirSync(join(root, 'packages/linked'), {recursive: true})
  writeFileSync(
    join(root, 'packages/linked/package.json'),
    JSON.stringify({
      name: 'linked',
      type: 'module',
      exports: './index.js',
      peerDependencies: {sanity: '*'},
    }),
  )
  // A workspace package of the studio's own, linked into `node_modules`
  writeFileSync(join(root, 'packages/linked/index.js'), sameCode)
  symlinkSync(join(root, 'packages/linked'), join(root, 'node_modules/linked'), 'dir')
  writeFileSync(join(root, 'linked-entry.js'), `export {types} from 'linked'\n`)
  writeFileSync(join(root, 'virtual-entry.js'), `export {types} from 'virtual:legacy'\n`)
  writeFileSync(join(root, 'virtual-same-code.js'), `export {types} from 'virtual:same-code'\n`)
  writeFileSync(join(root, 'index.html'), '<script type="module" src="/entry.js"></script>')
  return root
}

beforeAll(() => {
  root = createStudio()
})

const allFunctions = {
  createHookFromObservableFactory: 'function',
  TextWithTone: 'function',
  isKeySegment: 'function',
  useTranslation: 'function',
  defineType: 'function',
  useDocumentPane: 'function',
  deskTool: 'function',
  Preview: 'function',
}

async function loadWithSsr(
  plugins: Plugin[],
  at = root,
  file = 'entry.js',
  preserveSymlinks = false,
) {
  const server = await createServer({
    root: at,
    configFile: false,
    logLevel: 'silent',
    plugins,
    resolve: {preserveSymlinks},
    appType: 'custom',
    // Without discovery the client optimizer stays out of the SSR pass, where it would fail in the background
    optimizeDeps: {noDiscovery: true},
    server: {middlewareMode: true, ws: false},
  })
  const runner = createServerModuleRunner(server.environments.ssr)
  try {
    return {
      noExternal: server.config.ssr.noExternal,
      types: (await runner.import<{types: unknown}>(join(at, file))).types,
    }
  } finally {
    await runner.close()
    await server.close()
  }
}

function isSanityEntry(id: string): boolean {
  return id === 'sanity' || id.startsWith('sanity/')
}

/** Builds `input` with `sanity` external, and returns the imports of `sanity` the output has. */
async function sanityImportsOf(
  at: string,
  input: string,
  {plugins = [], preserveSymlinks = false}: {plugins?: Plugin[]; preserveSymlinks?: boolean} = {},
): Promise<string[]> {
  const result = await build({
    root: at,
    configFile: false,
    logLevel: 'silent',
    plugins: [...plugins, temporaryStudioV7CompatForNodeModules()],
    resolve: {preserveSymlinks},
    build: {
      write: false,
      minify: false,
      // Keeps the entry's exports, and so the imports they read
      rolldownOptions: {input, external: isSanityEntry, preserveEntrySignatures: 'strict'},
    },
  })
  const [output] = Array.isArray(result) ? result : [result]
  if (!output || !('output' in output)) throw new Error('Expected the build output')
  return output.output.flatMap((chunk) =>
    chunk.type === 'chunk' ? (chunk.code.match(/^import .* from "sanity.*$/gm) ?? []) : [],
  )
}

const sameCodeModule: Plugin = {
  name: 'virtual-same-code',
  resolveId: (id) => (id === 'virtual:same-code' ? '\0virtual:same-code' : null),
  load: (id) => (id === '\0virtual:same-code' ? sameCode : null),
}

describe('only ever rewrites code inside node_modules', () => {
  const lazy =
    'import { Preview } from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy";'

  test('rewrites a module in node_modules', {timeout: 60_000}, async () => {
    expect(await sanityImportsOf(root, join(root, 'node_modules/same-code/index.js'))).toEqual([
      lazy,
    ])
  })

  test.each([
    ['a file of the studio', 'src/same-code.js', false],
    ['a linked workspace package', 'linked-entry.js', false],
    ['a linked workspace package with symlinks preserved', 'linked-entry.js', true],
  ])(
    'fails on the same module in %s, and leaves it as it is',
    {timeout: 60_000},
    async (_, file, preserveSymlinks) => {
      await expect(sanityImportsOf(root, join(root, file), {preserveSymlinks})).rejects.toThrow(
        /Update these imports in (?:src\/same-code|packages\/linked\/index)\.js: Sanity Studio v7 moved/,
      )
    },
  )

  test(
    "fails on the studio's own code when the studio is itself inside a node_modules directory",
    {timeout: 60_000},
    async () => {
      const parent = join(mkdtempSync(join(tmpdir(), 'studio-v7-compat-parent-')), 'node_modules')
      mkdirSync(parent)
      const studio = createStudio(parent)
      await expect(sanityImportsOf(studio, join(studio, 'src/same-code.js'))).rejects.toThrow(
        /Update these imports in src\/same-code\.js/,
      )
      expect(
        await sanityImportsOf(studio, join(studio, 'node_modules/same-code/index.js')),
      ).toEqual([lazy])
    },
  )

  test('leaves the same module alone when it is virtual', {timeout: 60_000}, async () => {
    expect(
      await sanityImportsOf(root, join(root, 'virtual-same-code.js'), {plugins: [sameCodeModule]}),
    ).toEqual(['import { Preview } from "sanity";'])
  })
})

describe('temporaryStudioV7CompatForNodeModules', () => {
  test('package exports', {timeout: 30_000}, async () => {
    const manifest = await getPackageExportsManifest({
      importMode: 'dist',
      cwd: fileURLToPath(import.meta.url),
    })
    expect(manifest.exports).toMatchInlineSnapshot(`
      {
        ".": {
          "temporaryStudioV7CompatForNodeModules": "function",
        },
      }
    `)
  })

  test('the client build resolves every moved import', {timeout: 60_000}, async () => {
    const outDir = join(root, 'dist')
    await build({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [temporaryStudioV7CompatForNodeModules()],
      build: {
        outDir,
        minify: false,
        rolldownOptions: {
          input: join(root, 'entry.js'),
          external: isSanityEntry,
        },
      },
    })
    const code = readdirSync(join(outDir, 'assets'))
      .map((file) => readFileSync(join(outDir, 'assets', file), 'utf8'))
      .join('\n')
    expect(code.match(/^import .*$/gm)?.toSorted()).toEqual([
      'import { Preview } from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy";',
      'import { TextWithTone, createHookFromObservableFactory } from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver";',
      'import { defineType } from "sanity";',
      'import { structureTool } from "sanity/structure";',
      'import { useDocumentPane } from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure";',
      'import { useTranslation } from "sanity/i18n";',
    ])
    // `@sanity/types` is a dependency of `sanity` that the studio does not install itself
    expect(code).toContain('function isKeySegment(')
  })

  test('the client build fails without it', {timeout: 60_000}, async () => {
    await expect(
      build({
        root,
        configFile: false,
        logLevel: 'silent',
        build: {
          write: false,
          rolldownOptions: {input: join(root, 'entry.js')},
        },
      }),
    ).rejects.toThrow(/MISSING_EXPORT|is not exported/)
  })

  test(
    'SSR bundles only the dependencies that import a moved export',
    {timeout: 60_000},
    async () => {
      const {noExternal, types} = await loadWithSsr([temporaryStudioV7CompatForNodeModules()])
      expect(noExternal).toEqual([
        'linked',
        'plugin-bundle',
        'plugin-nested',
        'plugin-with-hooks',
        'plugin-with-pane',
      ])
      expect(types).toEqual(allFunctions)
    },
  )

  test(
    'SSR also bundles the installed packages a studio reaches a moved-export importer through',
    {timeout: 60_000},
    async () => {
      const {types} = await loadWithSsr(
        [temporaryStudioV7CompatForNodeModules()],
        root,
        'bundle-entry.js',
      )
      expect(types).toEqual({Preview: 'function'})
    },
  )

  test(
    'scans once per studio and reports each rewrite once, across plugin instances',
    {timeout: 60_000},
    async () => {
      const studio = createStudio()
      const lines: string[] = []
      const write = vi.spyOn(process.stderr, 'write').mockImplementation((chunk) => {
        lines.push(String(chunk))
        return true
      })
      try {
        await loadWithSsr([temporaryStudioV7CompatForNodeModules({debug: true})], studio)
        await loadWithSsr([temporaryStudioV7CompatForNodeModules({debug: true})], studio)
      } finally {
        write.mockRestore()
      }
      expect(lines.filter((line) => line.includes('bundled for SSR'))).toEqual([
        expect.stringContaining(
          'bundled for SSR: linked, plugin-bundle, plugin-nested, plugin-with-hooks, plugin-with-pane (',
        ),
      ])
      expect(lines.filter((line) => line.includes('Rewrote'))).toEqual([
        expect.stringContaining(
          'Rewrote 7 imports inside node_modules of exports that Studio v7 moved',
        ),
      ])
    },
  )

  test('only parses modules that import from sanity', () => {
    const {transform} = temporaryStudioV7CompatForNodeModules()
    const code = typeof transform === 'object' ? transform.filter?.code : undefined
    expect(code).toBeInstanceOf(RegExp)
    const matches = (source: string) => code instanceof RegExp && code.test(source)
    expect(matches(`import {Card} from '@sanity/ui'`)).toBe(false)
    expect(matches(`const sanity = 'sanity'`)).toBe(false)
    expect(matches(`import {defineType} from 'sanity'`)).toBe(true)
    expect(matches(`import{useDocumentPane}from"sanity/structure"`)).toBe(true)
    expect(matches(`export {Preview} from 'sanity'`)).toBe(true)
  })

  test(
    "fails the build on the studio's own imports of moved exports",
    {timeout: 60_000},
    async () => {
      const error = await build({
        root,
        configFile: false,
        logLevel: 'silent',
        plugins: [temporaryStudioV7CompatForNodeModules()],
        build: {write: false, rolldownOptions: {input: join(root, 'src/PostPreview.js')}},
      }).then(
        () => undefined,
        (error: unknown) => error,
      )
      if (!(error instanceof Error)) throw new Error('Expected the build to fail')
      const {message} = error
      expect(message).toContain(
        'Update these imports in src/PostPreview.js: Sanity Studio v7 moved the exports they name.',
      )
      expect(message).toContain(
        "src/PostPreview.js:3:3  import {Preview} from 'sanity'  ->  import {Preview} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'",
      )
      expect(message).toContain(
        "src/PostPreview.js:4:3  import {useTranslation} from 'sanity'  ->  import {useTranslation} from 'sanity/i18n'",
      )
    },
  )

  test("fails SSR on the studio's own imports of moved exports", {timeout: 60_000}, async () => {
    await expect(
      loadWithSsr([temporaryStudioV7CompatForNodeModules()], root, 'src/PostPreview.js'),
    ).rejects.toThrow(/Update these imports in src\/PostPreview\.js/)
  })

  test.each([false, true])(
    "treats a linked workspace package as the studio's own code (preserveSymlinks: %s)",
    {timeout: 60_000},
    async (preserveSymlinks) => {
      await expect(
        loadWithSsr(
          [temporaryStudioV7CompatForNodeModules()],
          root,
          'linked-entry.js',
          preserveSymlinks,
        ),
      ).rejects.toThrow(/Update these imports in packages\/linked\/index\.js/)
    },
  )

  test('leaves virtual modules alone', {timeout: 60_000}, async () => {
    const virtualModule: Plugin = {
      name: 'virtual-legacy',
      resolveId: (id) => (id === 'virtual:legacy' ? '\0virtual:legacy' : null),
      load: (id) =>
        id === '\0virtual:legacy'
          ? `import {Preview} from 'sanity'\nexport const types = {Preview: typeof Preview}\n`
          : null,
    }
    await expect(
      loadWithSsr(
        [virtualModule, temporaryStudioV7CompatForNodeModules()],
        root,
        'virtual-entry.js',
      ),
    ).rejects.toThrow(/does not provide an export named/)
  })

  test('stands in for removed hooks with their public successors', {timeout: 60_000}, async () => {
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [temporaryStudioV7CompatForNodeModules()],
      appType: 'custom',
      optimizeDeps: {noDiscovery: true},
      server: {middlewareMode: true, ws: false},
    })
    const runner = createServerModuleRunner(server.environments.ssr)
    try {
      const {markup} = await runner.import<{markup: string}>(
        join(root, 'node_modules/removed-hooks/index.js'),
      )
      expect(markup).toBe('<output>fixture dark false</output>')
    } finally {
      await runner.close()
      await server.close()
    }
  })

  test('SSR fails without it', {timeout: 60_000}, async () => {
    await expect(loadWithSsr([])).rejects.toThrow(/does not provide an export named/)
  })

  test('can be turned off', {timeout: 60_000}, async () => {
    await expect(
      loadWithSsr([temporaryStudioV7CompatForNodeModules({enabled: false})]),
    ).rejects.toThrow(/does not provide an export named/)
  })

  test('dev pre-bundling resolves every moved import', {timeout: 60_000}, async () => {
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      cacheDir: join(root, 'node_modules/.vite-dev'),
      plugins: [temporaryStudioV7CompatForNodeModules()],
      server: {port: 0, ws: false},
    })
    try {
      await server.listen()
      const url = server.resolvedUrls!.local[0]!.replace(/\/$/, '')
      const main = await (await fetch(`${url}/entry.js`)).text()
      const deps = [
        ...main.matchAll(/from "(\/node_modules\/\.vite-dev\/deps\/plugin-[^"]+)"/g),
      ].map(([, path]) => path!)
      expect(deps).toHaveLength(3)
      const statuses = await Promise.all(
        deps.map(async (dep) => (await fetch(`${url}${dep}`)).status),
      )
      expect(statuses).toEqual([200, 200, 200])
    } finally {
      await server.close()
    }
  })
})
