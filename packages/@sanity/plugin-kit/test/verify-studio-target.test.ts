import {expect, test} from 'vitest'

import {
  validateEsmOnly,
  validateNodeEngine,
  validatePeerDependencies,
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
