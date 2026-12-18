import {readFileSync} from 'node:fs'
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

import {afterAll, beforeAll, expect, test} from 'vitest'

import {
  exportChangesFor,
  fromSanity,
  type PublishedExportChanges,
  readExportChanges,
  sanityExportChangesFile,
} from '../src/sanity-export-changes'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
/** The shape of the first v7 releases: runtime moves and removals, without `kind` or `$v6`. */
const runtimeOnly = {sanity: {Preview: {movedTo: LAZY}}}

/** The `lib/export-changes.json` of the `sanity` plugin-kit is developed against. */
const publishedFile = sanityExportChangesFile(fileURLToPath(import.meta.url))!
const publishedText = readFileSync(publishedFile, 'utf8')
const published: PublishedExportChanges = JSON.parse(publishedText)

test('maps the published export changes to the data the rule reads', () => {
  const data = fromSanity(published)!

  expect(data.v6Releases).toEqual(published.$v6!.releases)
  expect(data.internalsFirstAvailable).toEqual(published.$v6!.internalsFirstAvailable)
  const entries = Object.entries(published).filter(([key]) => !key.startsWith('$'))
  const count = (names: object) => Object.keys(names).length
  expect(data.changes).toHaveLength(
    entries.reduce((total, [, names]) => total + count(names as object), 0) +
      Object.values(published.$internal ?? {}).reduce((total, names) => total + count(names), 0),
  )
  const change = (from: string, name: string) =>
    data.changes.find((entry) => entry.from === from && entry.name === name)
  expect(change('sanity', 'Preview')).toEqual({
    name: 'Preview',
    from: 'sanity',
    kind: 'runtime',
    fate: 'moved',
    to: LAZY,
    v6Since: '6.27.0',
  })
  expect(change('sanity/desk', 'DeskToolOptions')).toEqual({
    name: 'DeskToolOptions',
    from: 'sanity/desk',
    kind: 'type',
    fate: 'moved',
    to: 'sanity/structure',
    toName: 'StructureToolOptions',
    v6Since: '6.0.0',
  })
  expect(change('sanity', 'isKeySegment')).toEqual({
    name: 'isKeySegment',
    from: 'sanity',
    kind: 'runtime',
    fate: 'moved',
    to: '@sanity/types',
  })
  expect(change('sanity', 'ArrayItemMetadata')).toEqual({
    name: 'ArrayItemMetadata',
    from: 'sanity',
    kind: 'type',
    fate: 'removed',
    note: (published['sanity'] as Record<string, {removed: string}>)['ArrayItemMetadata'].removed,
  })
  expect(change('sanity/_unstable-embedded', 'TransformPatches')).toEqual({
    name: 'TransformPatches',
    from: 'sanity/_unstable-embedded',
    kind: 'runtime',
    fate: 'kept',
    tags: {v6: 'beta', v7: 'internal'},
  })
  expect(data.changes.some((entry) => entry.from.startsWith('$'))).toBe(false)
})

test('a change without a kind is a runtime export', () => {
  const data = fromSanity({...runtimeOnly, $v6: published.$v6})
  expect(data?.changes).toEqual([
    {name: 'Preview', from: 'sanity', kind: 'runtime', fate: 'moved', to: LAZY},
  ])
})

test('a move that no v6 release exports keeps `v6Since: null`', () => {
  const data = fromSanity({
    sanity: {useStudioV7Only: {movedTo: 'sanity/structure', kind: 'runtime', v6Since: null}},
    $v6: published.$v6,
  })
  expect(data?.changes[0]?.v6Since).toBeNull()
})

test('the file of the first v7 releases has no data for the rule', () => {
  expect(fromSanity(runtimeOnly)).toBeUndefined()
})

let root: string
beforeAll(async () => {
  root = await mkdtemp(path.join(tmpdir(), 'plugin-kit-export-changes-'))
  const plugin = async (name: string, sanity?: {exportChanges?: string}) => {
    const dir = path.join(root, name)
    await mkdir(path.join(dir, 'src'), {recursive: true})
    await writeFile(path.join(dir, 'package.json'), JSON.stringify({name}))
    if (sanity) {
      const sanityRoot = path.join(dir, 'node_modules/sanity')
      await mkdir(path.join(sanityRoot, 'lib'), {recursive: true})
      await writeFile(path.join(sanityRoot, 'package.json'), JSON.stringify({name: 'sanity'}))
      if (sanity.exportChanges) {
        await writeFile(path.join(sanityRoot, 'lib/export-changes.json'), sanity.exportChanges)
      }
    }
  }
  await plugin('studio-v7', {exportChanges: publishedText})
  await plugin('studio-v7-runtime-only', {exportChanges: JSON.stringify(runtimeOnly)})
  await plugin('studio-v6', {})
})
afterAll(() => rm(root, {recursive: true, force: true}))

const file = (plugin: string) => path.join(root, plugin, 'src/index.ts')

test('reads the export changes that the sanity the plugin resolves ships', () => {
  expect(exportChangesFor(file('studio-v7'))).toEqual(fromSanity(published))
})

test('has none for a sanity that ships no export changes, or only the runtime-only file', () => {
  expect(exportChangesFor(file('studio-v6'))).toBeUndefined()
  expect(exportChangesFor(file('studio-v7-runtime-only'))).toBeUndefined()
})

test('the sanity these tests read ships export changes with `$v6`', () => {
  const {version} = JSON.parse(readFileSync(path.join(publishedFile, '../../package.json'), 'utf8'))
  expect(
    readExportChanges(publishedFile),
    `sanity@${version} has no lib/export-changes.json with \`$v6\``,
  ).toBeDefined()
})
