import {expect, test} from 'vitest'

import {
  validateEsmOnly,
  validateNodeEngine,
  validatePeerDependencies,
  validateSanityPackages,
} from '../src/actions/verify/validations'

test('the peer range checks run for the default v6-v7 target', () => {
  const [error] = validatePeerDependencies({peerDependencies: {react: '^18', sanity: '^3.0.0'}})
  expect(error).toContain('"peerDependencies"."react" must be "^19.2.2"')
  expect(error).toContain('"peerDependencies"."sanity" must allow Studio v7')
})

test('the v6-v7 target accepts any v6 floor that also allows v7', () => {
  const sanityPlugin = {studio: 'v6-v7'}
  for (const sanity of [
    '^6.27.0 || ^7.0.0-0',
    '^6.0.0 || ^7.0.0-0',
    '^6.28.0 || ^7.0.0-0',
    '>=6.5 <8',
  ]) {
    expect(
      validatePeerDependencies({sanityPlugin, peerDependencies: {react: '^19.2.2', sanity}}),
      sanity,
    ).toEqual([])
  }

  for (const sanity of ['^6.27.0', '^7.0.0-0', '^5.0.0 || ^6.0.0 || ^7.0.0-0', 'catalog:peer']) {
    const [error] = validatePeerDependencies({
      sanityPlugin,
      peerDependencies: {react: '^19.2.2', sanity},
    })
    expect(error, sanity).toContain('"peerDependencies"."sanity" must allow Studio v7')
    expect(error, sanity).toContain('plugin-kit/studio-v7-exports')
  }
})

test('the v7 target checks the Studio v7 ranges and node engine', () => {
  const v7 = {
    sanityPlugin: {studio: 'v7'},
    engines: {node: '>=24.11'},
    peerDependencies: {
      'react': '^19.3.1',
      'react-dom': '^19.3.1',
      'sanity': '^7.0.0-0',
      'styled-components': '^6.7.0',
    },
  }
  expect(validatePeerDependencies(v7)).toEqual([])
  expect(validateNodeEngine(v7)).toEqual([])
  expect(validateNodeEngine({...v7, engines: {node: '>=22.12'}})[0]).toContain(
    'engines.node: ">=24.11" for the "v7" Studio target',
  )

  const [error] = validatePeerDependencies({
    ...v7,
    peerDependencies: {...v7.peerDependencies, 'styled-components': '^6.1.15'},
  })
  expect(error).toContain('"peerDependencies"."styled-components" must be "^6.7.0"')
})

test('sanity and its peers must not be dependencies', () => {
  const [error] = validatePeerDependencies({
    sanityPlugin: {studio: 'v6-v7'},
    dependencies: {'styled-components': '^6.1.15'},
    peerDependencies: {sanity: '^6.27.0 || ^7.0.0-0'},
  })
  expect(error).toContain('"styled-components" is in "dependencies"')
})

test('sanity packages range from the v6 floor of a v6-v7 sanity peer', () => {
  for (const range of ['^6.27.0 || ^7.0.0', '^6.27.0', '>=6.27.0 <8']) {
    expect(
      validateSanityPackages({
        peerDependencies: {'sanity': '^6.27.0 || ^7.0.0-0', '@sanity/vision': range},
        dependencies: {'@sanity/types': range},
        devDependencies: {groq: range},
      }),
      range,
    ).toEqual([])
  }

  const [error] = validateSanityPackages({
    peerDependencies: {sanity: '^6.28.0 || ^7.0.0-0'},
    dependencies: {'@sanity/types': '^6.27.0 || ^7.0.0', '@sanity/util': '^6.28.0'},
    devDependencies: {'@sanity/schema': '^7.0.0', 'groq': '^3.4.0'},
  })
  expect(error).toContain(
    'from another floor than the "sanity" peer (^6.28.0 || ^7.0.0-0, from 6.28.0)',
  )
  expect(error).toContain('- "dependencies"."@sanity/types" is ^6.27.0 || ^7.0.0, from 6.27.0')
  expect(error).toContain('- "devDependencies"."@sanity/schema" is ^7.0.0, from 7.0.0')
  expect(error).toContain('- "devDependencies"."groq" is ^3.4.0, from 3.4.0')
  expect(error).not.toContain('@sanity/util')
  expect(error).toContain(
    [
      '"@sanity/types": "^6.28.0 || ^7.0.0"',
      '"@sanity/schema": "^6.28.0 || ^7.0.0"',
      '"groq": "^6.28.0 || ^7.0.0"',
    ].join(',\n'),
  )
})

test('sanity packages range from the v7 floor of a v7 only plugin, never a v6 one', () => {
  const sanityPlugin = {studio: 'v7'}
  expect(
    validateSanityPackages({
      sanityPlugin,
      peerDependencies: {sanity: '^7.0.0-0'},
      dependencies: {'@sanity/types': '^7.0.0'},
    }),
  ).toEqual([])

  const [error] = validateSanityPackages({
    sanityPlugin,
    peerDependencies: {sanity: '^7.0.0-0'},
    dependencies: {'@sanity/types': '^6.28.0 || ^7.0.0'},
  })
  expect(error).toContain('- "dependencies"."@sanity/types" is ^6.28.0 || ^7.0.0, from 6.28.0')
  expect(error).toContain('"@sanity/types": "^7.0.0"')
})

test('sanity packages range from the target default when there is no sanity peer', () => {
  expect(validateSanityPackages({dependencies: {'@sanity/types': '^6.27.0'}})).toEqual([])
  expect(
    validateSanityPackages({
      sanityPlugin: {studio: 'v7'},
      dependencies: {'@sanity/types': '^6.27.0'},
    })[0],
  ).toContain('"@sanity/types": "^7.0.0"')
})

test('ranges the sanity packages check cannot read are left alone', () => {
  expect(
    validateSanityPackages({
      peerDependencies: {sanity: 'catalog:peer'},
      dependencies: {'@sanity/types': '^3.0.0'},
    }),
  ).toEqual([])
  expect(
    validateSanityPackages({
      peerDependencies: {sanity: '^6.27.0 || ^7.0.0-0'},
      dependencies: {'@sanity/types': 'catalog:', '@sanity/util': 'workspace:^'},
    }),
  ).toEqual([])
})

test('an unknown target is an error', () => {
  expect(validatePeerDependencies({sanityPlugin: {studio: 'v8'}})[0]).toContain(
    '"sanityPlugin.studio" must be one of "v6-v7", "v7"',
  )
})

test('.cjs export targets count as CommonJS output', () => {
  expect(
    validateEsmOnly({
      sanityPlugin: {studio: 'v6-v7'},
      exports: {'.': {default: './dist/index.cjs'}, './package.json': './package.json'},
    })[0],
  ).toContain('a .cjs file at exports["."]["default"]')
})
