import {mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'

import {build} from 'vite'
import {expect, test} from 'vitest'

import {findPackagesImportingMovedExports} from './findImporters'
import {temporaryStudioV7CompatForNodeModules} from './index'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

function write(path: string, contents: string) {
  mkdirSync(dirname(path), {recursive: true})
  writeFileSync(path, contents)
}

/** The package.json and code of a plugin that imports a moved export. */
function plugin(name: string) {
  return [
    JSON.stringify({name, type: 'module', peerDependencies: {sanity: '*'}}),
    `import {Preview} from 'sanity'\nexport {Preview}\n`,
  ]
}

/** A hoisted `node_modules`, as npm and Yarn lay it out, with a minimal `sanity` package. */
function createHoistedStudio(): string {
  const root = mkdtempSync(join(tmpdir(), 'studio-v7-compat-hoisted-'))
  write(
    join(root, 'package.json'),
    JSON.stringify({dependencies: {'sanity': '*', 'sanity-plugin-media': '*', 'wrapper': '*'}}),
  )
  write(
    join(root, 'node_modules/sanity/package.json'),
    JSON.stringify({
      name: 'sanity',
      exports: {
        '.': './lib/index.js',
        './_dangerously_use_private_internals_that_do_not_follow_semver/lazy': './lib/lazy.js',
        './package.json': './package.json',
      },
    }),
  )
  write(
    join(root, 'node_modules/sanity/lib/index.js'),
    'export const defineType = (type) => type\n',
  )
  write(join(root, 'node_modules/sanity/lib/lazy.js'), 'export const Preview = () => null\n')
  write(
    join(root, 'node_modules/sanity/lib/export-changes.json'),
    JSON.stringify({
      sanity: {
        Preview: {movedTo: LAZY, kind: 'runtime'},
        isKeySegment: {movedTo: '@sanity/types', kind: 'runtime'},
      },
    }),
  )
  const [mediaPackage, mediaCode] = plugin('sanity-plugin-media')
  write(join(root, 'node_modules/sanity-plugin-media/package.json'), mediaPackage!)
  write(join(root, 'node_modules/sanity-plugin-media/index.js'), mediaCode!)
  // A package that does not depend on `sanity` itself, with a plugin nested under it
  write(
    join(root, 'node_modules/wrapper/package.json'),
    JSON.stringify({name: 'wrapper', dependencies: {'nested-plugin': '*'}}),
  )
  const [nestedPackage, nestedCode] = plugin('nested-plugin')
  write(join(root, 'node_modules/wrapper/node_modules/nested-plugin/package.json'), nestedPackage!)
  write(join(root, 'node_modules/wrapper/node_modules/nested-plugin/index.js'), nestedCode!)
  return root
}

async function bundle(root: string, input: string): Promise<string> {
  const outDir = mkdtempSync(join(tmpdir(), 'studio-v7-compat-out-'))
  await build({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins: [temporaryStudioV7CompatForNodeModules()],
    build: {outDir, minify: false, rolldownOptions: {input}},
  })
  return readdirSync(join(outDir, 'assets'))
    .map((file) => readFileSync(join(outDir, 'assets', file), 'utf8'))
    .join('\n')
}

test('rewrites plugins whose name starts with `sanity` in a hoisted layout', async () => {
  const root = createHoistedStudio()
  write(
    join(root, 'entry.js'),
    `import {Preview} from 'sanity-plugin-media'\nconsole.log(Preview)\n`,
  )
  expect(await bundle(root, join(root, 'entry.js'))).toMatch(/Preview = \(\) => null/)
})

test('finds plugins nested under packages that do not depend on sanity, and those packages', () => {
  const root = createHoistedStudio()
  const movedExports = new Map([['sanity', new Map([['Preview', {movedTo: LAZY}]])]])
  expect(findPackagesImportingMovedExports(root, movedExports)).toEqual([
    'nested-plugin',
    'sanity-plugin-media',
    'wrapper',
  ])
})

test('leaves out packages that lead to no importer, and follows dependency cycles', () => {
  const root = createHoistedStudio()
  write(
    join(root, 'package.json'),
    JSON.stringify({dependencies: {'sanity': '*', 'unrelated': '*', 'cycle-plugin': '*'}}),
  )
  write(
    join(root, 'node_modules/unrelated/package.json'),
    JSON.stringify({name: 'unrelated', peerDependencies: {sanity: '*'}}),
  )
  write(join(root, 'node_modules/unrelated/index.js'), `export {defineType} from 'sanity'\n`)
  write(
    join(root, 'node_modules/cycle-plugin/package.json'),
    JSON.stringify({
      name: 'cycle-plugin',
      type: 'module',
      peerDependencies: {sanity: '*'},
      dependencies: {'cycle-helper': '*'},
    }),
  )
  write(join(root, 'node_modules/cycle-plugin/index.js'), `export {Preview} from 'sanity'\n`)
  write(
    join(root, 'node_modules/cycle-helper/package.json'),
    JSON.stringify({name: 'cycle-helper', peerDependencies: {'cycle-plugin': '*'}}),
  )
  const movedExports = new Map([['sanity', new Map([['Preview', {movedTo: LAZY}]])]])
  expect(findPackagesImportingMovedExports(root, movedExports)).toEqual([
    'cycle-helper',
    'cycle-plugin',
  ])
})

test('finds plugins installed only as the peer of another package, and that package', () => {
  const root = createHoistedStudio()
  write(join(root, 'package.json'), JSON.stringify({dependencies: {sanity: '*', host: '*'}}))
  write(
    join(root, 'node_modules/host/package.json'),
    JSON.stringify({name: 'host', type: 'module', peerDependencies: {'peer-plugin': '*'}}),
  )
  write(join(root, 'node_modules/host/index.js'), `export {Preview} from 'peer-plugin'\n`)
  const [peerPackage, peerCode] = plugin('peer-plugin')
  write(join(root, 'node_modules/peer-plugin/package.json'), peerPackage!)
  write(join(root, 'node_modules/peer-plugin/index.js'), peerCode!)
  const movedExports = new Map([['sanity', new Map([['Preview', {movedTo: LAZY}]])]])
  expect(findPackagesImportingMovedExports(root, movedExports)).toEqual(['host', 'peer-plugin'])
})

test('resolves from sanity only the packages a rewrite introduced', async () => {
  const root = createHoistedStudio()
  const dependency = (name: string, code: string) => {
    write(
      join(root, 'node_modules/sanity/node_modules', name, 'package.json'),
      JSON.stringify({name, type: 'module', exports: './index.js'}),
    )
    write(join(root, 'node_modules/sanity/node_modules', name, 'index.js'), code)
  }
  dependency('@sanity/types', 'export const isKeySegment = () => true\n')
  dependency('missing-package', 'export const x = 1\n')

  const types = join(root, 'node_modules/types-plugin/index.js')
  write(types, `import {isKeySegment} from 'sanity'\nconsole.log(isKeySegment)\n`)
  expect(await bundle(root, types)).toMatch(/isKeySegment = \(\) => true/)

  const missing = join(root, 'node_modules/missing-plugin/index.js')
  write(
    missing,
    `import {isKeySegment} from 'sanity'
import {x} from 'missing-package'
console.log(isKeySegment, x)
`,
  )
  await expect(bundle(root, missing)).rejects.toThrow(/missing-package/)
})
