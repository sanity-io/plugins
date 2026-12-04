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
import {beforeAll, describe, expect, test} from 'vitest'
import {getPackageExportsManifest} from 'vitest-package-exports'

import {sanityMovedExports} from './index'

const sanityDir = dirname(createRequire(import.meta.url).resolve('sanity/package.json'))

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
}

const entry = `import * as hooks from 'plugin-with-hooks'
import * as pane from 'plugin-with-pane'
import * as upToDate from 'plugin-up-to-date'
export const types = Object.fromEntries(
  Object.entries({...hooks.names, ...pane.names, Preview: pane.Preview, ...upToDate.names}).map(([k, v]) => [k, typeof v]),
)
`

let root: string

beforeAll(() => {
  root = mkdtempSync(join(tmpdir(), 'moved-exports-studio-'))
  mkdirSync(join(root, 'node_modules'))
  symlinkSync(sanityDir, join(root, 'node_modules/sanity'), 'dir')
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
        ['sanity', ...Object.keys(packages)].map((name) => [name, '*']),
      ),
    }),
  )
  writeFileSync(join(root, 'entry.js'), entry)
  writeFileSync(join(root, 'index.html'), '<script type="module" src="/entry.js"></script>')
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

async function loadWithSsr(plugins: Plugin[]) {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins,
    appType: 'custom',
    // Without discovery the client optimizer stays out of the SSR pass, where it would fail in the background
    optimizeDeps: {noDiscovery: true},
    server: {middlewareMode: true, ws: false},
  })
  const runner = createServerModuleRunner(server.environments.ssr)
  try {
    return {
      noExternal: server.config.ssr.noExternal,
      types: (await runner.import<{types: unknown}>(join(root, 'entry.js'))).types,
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
      expect(noExternal).toEqual(['plugin-with-hooks', 'plugin-with-pane'])
      expect(types).toEqual(allFunctions)
    },
  )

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

  test(
    'rewrites hoisted `sanity-plugin-*` siblings while skipping `sanity` itself',
    {timeout: 30_000},
    async () => {
      const hoistedRoot = mkdtempSync(join(tmpdir(), 'moved-exports-hoisted-'))
      mkdirSync(join(hoistedRoot, 'node_modules/sanity/lib'), {recursive: true})
      mkdirSync(join(hoistedRoot, 'node_modules/sanity-plugin-hooks'), {recursive: true})
      writeFileSync(
        join(hoistedRoot, 'node_modules/sanity/package.json'),
        JSON.stringify({
          name: 'sanity',
          type: 'module',
          exports: {
            '.': './lib/index.js',
            './moved': './lib/moved.js',
            './package.json': './package.json',
          },
        }),
      )
      writeFileSync(
        join(hoistedRoot, 'node_modules/sanity/lib/index.d.ts'),
        '/**\n * @deprecated Moved to `sanity/moved`.\n */\nexport declare const movedFn: never\n',
      )
      writeFileSync(join(hoistedRoot, 'node_modules/sanity/lib/index.js'), 'export {}\n')
      writeFileSync(
        join(hoistedRoot, 'node_modules/sanity/lib/moved.js'),
        'export const movedFn = () => "moved"\n',
      )
      writeFileSync(
        join(hoistedRoot, 'node_modules/sanity/lib/internal.js'),
        'export {movedFn as internalMoved} from "sanity"\n',
      )
      writeFileSync(
        join(hoistedRoot, 'node_modules/sanity-plugin-hooks/package.json'),
        JSON.stringify({
          name: 'sanity-plugin-hooks',
          type: 'module',
          exports: './index.js',
          peerDependencies: {sanity: '*'},
        }),
      )
      writeFileSync(
        join(hoistedRoot, 'node_modules/sanity-plugin-hooks/index.js'),
        'export {movedFn} from "sanity"\n',
      )
      writeFileSync(
        join(hoistedRoot, 'package.json'),
        JSON.stringify({
          name: 'studio',
          type: 'module',
          dependencies: {'sanity': '*', 'sanity-plugin-hooks': '*'},
        }),
      )
      writeFileSync(
        join(hoistedRoot, 'entry.js'),
        'import {movedFn} from "sanity-plugin-hooks"\nimport {internalMoved} from "./node_modules/sanity/lib/internal.js"\nconsole.log(movedFn, internalMoved)\n',
      )

      const outDir = join(hoistedRoot, 'dist')
      await build({
        root: hoistedRoot,
        configFile: false,
        logLevel: 'silent',
        plugins: [sanityMovedExports()],
        build: {
          outDir,
          minify: false,
          rolldownOptions: {
            input: join(hoistedRoot, 'entry.js'),
            external: (id) => id === 'sanity' || id.startsWith('sanity/'),
          },
        },
      })
      const code = readdirSync(join(outDir, 'assets'))
        .map((file) => readFileSync(join(outDir, 'assets', file), 'utf8'))
        .join('\n')
      expect(code.match(/^import .*$/gm)?.toSorted()).toEqual([
        'import { movedFn as internalMoved } from "sanity";',
        'import { movedFn } from "sanity/moved";',
      ])
    },
  )
})
