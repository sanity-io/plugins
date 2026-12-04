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

import {sanityMovedExports} from './index'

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
export {Preview} from 'sanity'
export const names = {useDocumentPane}`,
  },
  'plugin-up-to-date': {
    peer: true,
    code: `import {defineType} from 'sanity'
export const names = {defineType}`,
  },
  'plugin-with-removed': {
    peer: true,
    code: `import {DocumentStatusIndicator} from 'sanity'
export const StatusIndicator = DocumentStatusIndicator`,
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

/** A workspace package of the studio's own, linked into `node_modules`. */
const linkedPackage = `import {Preview} from 'sanity'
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

function createStudio(): string {
  const root = mkdtempSync(join(tmpdir(), 'moved-exports-studio-'))
  mkdirSync(join(root, 'node_modules'))
  symlinkSync(sanityDir, join(root, 'node_modules/sanity'), 'dir')
  symlinkSync(
    dirname(sanityRequire.resolve('react/package.json')),
    join(root, 'node_modules/react'),
    'dir',
  )
  symlinkSync(
    dirname(sanityRequire.resolve('react-dom/package.json')),
    join(root, 'node_modules/react-dom'),
    'dir',
  )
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
  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({
      name: 'studio',
      type: 'module',
      dependencies: Object.fromEntries(
        ['react', 'react-dom', 'sanity', 'linked', ...Object.keys(packages)].map((name) => [
          name,
          '*',
        ]),
      ),
    }),
  )
  writeFileSync(join(root, 'entry.js'), entry)
  mkdirSync(join(root, 'src'))
  writeFileSync(join(root, 'src/PostPreview.js'), ownCode)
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
  writeFileSync(join(root, 'packages/linked/index.js'), linkedPackage)
  symlinkSync(join(root, 'packages/linked'), join(root, 'node_modules/linked'), 'dir')
  writeFileSync(join(root, 'linked-entry.js'), `export {types} from 'linked'\n`)
  mkdirSync(join(root, 'node_modules/removed-hooks'))
  writeFileSync(join(root, 'node_modules/removed-hooks/index.js'), removedHooks)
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

describe('sanityMovedExports', () => {
  test('package exports', {timeout: 30_000}, async () => {
    const manifest = await getPackageExportsManifest({
      importMode: 'dist',
      cwd: fileURLToPath(import.meta.url),
    })
    expect(manifest.exports).toMatchInlineSnapshot(`
      {
        ".": {
          "sanityMovedExports": "function",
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
      plugins: [sanityMovedExports()],
      build: {
        outDir,
        minify: false,
        rolldownOptions: {
          input: join(root, 'entry.js'),
          external: (id) => id === 'sanity' || id.startsWith('sanity/'),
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
      const {noExternal, types} = await loadWithSsr([sanityMovedExports()])
      expect(noExternal).toEqual([
        'linked',
        'plugin-with-hooks',
        'plugin-with-pane',
        'plugin-with-removed',
      ])
      expect(types).toEqual(allFunctions)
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
        const plugin = sanityMovedExports({debug: true})
        await loadWithSsr([plugin], studio)
        await loadWithSsr([sanityMovedExports({debug: true})], studio)
      } finally {
        write.mockRestore()
      }
      expect(lines.filter((line) => line.includes('bundled for SSR'))).toEqual([
        expect.stringContaining(
          'bundled for SSR: linked, plugin-with-hooks, plugin-with-pane, plugin-with-removed (',
        ),
      ])
      expect(lines.filter((line) => line.includes('Rewrote'))).toEqual([
        expect.stringContaining('Rewrote 6 imports of exports that Studio v7 moved'),
      ])
    },
  )

  test('only parses modules that import from sanity', () => {
    const {transform} = sanityMovedExports()
    const code = typeof transform === 'object' ? transform.filter?.code : undefined
    expect(code).toBeInstanceOf(RegExp)
    const matches = (source: string) => code instanceof RegExp && code.test(source)
    expect(matches(`import {Card} from '@sanity/ui'`)).toBe(false)
    expect(matches(`const sanity = 'sanity'`)).toBe(false)
    expect(matches(`import {defineType} from 'sanity'`)).toBe(true)
    expect(matches(`import{useDocumentPane}from"sanity/structure"`)).toBe(true)
    expect(matches(`export {Preview} from 'sanity'`)).toBe(true)
  })

  test('stands in for removed exports', {timeout: 60_000}, async () => {
    const lines: string[] = []
    const write = vi.spyOn(process.stderr, 'write').mockImplementation((chunk) => {
      lines.push(String(chunk))
      return true
    })
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [sanityMovedExports()],
      appType: 'custom',
      optimizeDeps: {noDiscovery: true},
      server: {middlewareMode: true, ws: false},
    })
    const runner = createServerModuleRunner(server.environments.ssr)
    try {
      const {StatusIndicator} = await runner.import<{
        StatusIndicator: (props: object) => {
          type: {name: string}
          props: {documentVersions: unknown[]}
        }
      }>('plugin-with-removed')
      const element = StatusIndicator({draft: {_id: 'drafts.a'}, published: {_id: 'a'}})
      expect(element.type.name).toBe('DocumentVersionsStatusIndicator')
      expect(element.props.documentVersions).toEqual([
        {_id: 'drafts.a', _system: {bundleId: 'drafts'}},
        {_id: 'a', _system: {}},
      ])
    } finally {
      await runner.close()
      await server.close()
      write.mockRestore()
    }
    const output = lines.join('')
    expect(output).toContain('plugin-with-removed: DocumentStatusIndicator (stand-in)')
    expect(output).toContain('`DocumentStatusIndicator` was removed in v7; its stand-in renders')
  })

  test(
    "fails the build on the studio's own imports of moved exports",
    {timeout: 60_000},
    async () => {
      const error = await build({
        root,
        configFile: false,
        logLevel: 'silent',
        plugins: [sanityMovedExports()],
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
    await expect(loadWithSsr([sanityMovedExports()], root, 'src/PostPreview.js')).rejects.toThrow(
      /Update these imports in src\/PostPreview\.js/,
    )
  })

  test(
    "treats a linked workspace package as the studio's own code, unless symlinks are preserved",
    {timeout: 60_000},
    async () => {
      await expect(loadWithSsr([sanityMovedExports()], root, 'linked-entry.js')).rejects.toThrow(
        /Update these imports in packages\/linked\/index\.js/,
      )
      const {types} = await loadWithSsr([sanityMovedExports()], root, 'linked-entry.js', true)
      expect(types).toEqual({Preview: 'function'})
    },
  )

  test('stands in for removed hooks with their public successors', {timeout: 60_000}, async () => {
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [sanityMovedExports()],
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
    await expect(loadWithSsr([sanityMovedExports({enabled: false})])).rejects.toThrow(
      /does not provide an export named/,
    )
  })

  test('dev pre-bundling resolves every moved import', {timeout: 60_000}, async () => {
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      cacheDir: join(root, 'node_modules/.vite-dev'),
      plugins: [sanityMovedExports()],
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
