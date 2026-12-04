import {mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'

import {build} from 'vite'
import {expect, test} from 'vitest'

import {findPackagesImportingMovedExports} from './findImporters'
import {sanityMovedExports} from './index'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

function write(path: string, contents: string) {
  mkdirSync(dirname(path), {recursive: true})
  writeFileSync(path, contents)
}

/** A hoisted `node_modules`, as npm and Yarn lay it out, with a stand-in `sanity` package. */
function createHoistedStudio(): string {
  const root = mkdtempSync(join(tmpdir(), 'moved-exports-hoisted-'))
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
    join(root, 'node_modules/sanity/lib/index.d.ts'),
    `/**\n * @deprecated Moved to \`${LAZY}\`.\n */\nexport declare const Preview: never\n/**\n * @deprecated Moved to \`@sanity/types\`.\n */\nexport declare const isKeySegment: never\n`,
  )
  const plugin = (name: string) => [
    JSON.stringify({name, type: 'module', peerDependencies: {sanity: '*'}}),
    `import {Preview} from 'sanity'\nexport {Preview}\n`,
  ]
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
  const outDir = mkdtempSync(join(tmpdir(), 'moved-exports-out-'))
  await build({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins: [sanityMovedExports()],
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

test('finds plugins nested under packages that do not depend on sanity', () => {
  const root = createHoistedStudio()
  const movedExports = new Map([['sanity', new Map([['Preview', LAZY]])]])
  expect(findPackagesImportingMovedExports(root, movedExports)).toEqual([
    'nested-plugin',
    'sanity-plugin-media',
  ])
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

  write(join(root, 'types.js'), `import {isKeySegment} from 'sanity'\nconsole.log(isKeySegment)\n`)
  expect(await bundle(root, join(root, 'types.js'))).toMatch(/isKeySegment = \(\) => true/)

  write(
    join(root, 'missing.js'),
    `import {isKeySegment} from 'sanity'
import {x} from 'missing-package'
console.log(isKeySegment, x)
`,
  )
  await expect(bundle(root, join(root, 'missing.js'))).rejects.toThrow(/missing-package/)
})
