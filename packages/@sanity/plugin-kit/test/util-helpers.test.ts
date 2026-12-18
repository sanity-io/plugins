import {describe, expect, test} from 'vitest'

import {githubUrlToObject} from '../src/util/github-url'
import {outdent} from '../src/util/outdent'
import {studioBadges} from '../src/util/readme'

const v6Badge = (name: string) =>
  `[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/${name}/badge.svg)](https://are-we-v6-yet.sanity.dev/package/${name})`
const v7Badge = (name: string) =>
  `[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/${name}/badge.svg)](https://are-we-v7-yet.sanity.dev/package/${name})`

describe('studioBadges', () => {
  test('a v6 and v7 range gets a v6 badge, then a v7 badge', () => {
    expect(
      studioBadges('@sanity/code-input', {peerDependencies: {sanity: '^6.27.0 || ^7.0.0-0'}}),
    ).toBe(`${v6Badge('@sanity/code-input')}\n${v7Badge('@sanity/code-input')}`)
  })

  test('a range with one major gets only its badge', () => {
    expect(studioBadges('sanity-plugin-x', {peerDependencies: {sanity: '^7.0.0-0'}})).toBe(
      v7Badge('sanity-plugin-x'),
    )
    expect(studioBadges('sanity-plugin-x', {peerDependencies: {sanity: '^6.0.0'}})).toBe(
      v6Badge('sanity-plugin-x'),
    )
  })

  test('a range it does not read falls back to the studio target', () => {
    expect(studioBadges('sanity-plugin-x', {peerDependencies: {sanity: 'catalog:peer'}})).toBe(
      `${v6Badge('sanity-plugin-x')}\n${v7Badge('sanity-plugin-x')}`,
    )
    expect(studioBadges('sanity-plugin-x', {sanityPlugin: {studio: 'v7'}})).toBe(
      v7Badge('sanity-plugin-x'),
    )
  })
})

describe('githubUrlToObject', () => {
  test('parses https github URLs', () => {
    expect(githubUrlToObject('https://github.com/sanity-io/plugins')).toEqual({
      user: 'sanity-io',
      repo: 'plugins',
    })
  })

  test('parses scp-style remotes', () => {
    expect(githubUrlToObject('git@github.com:sanity-io/plugins.git')).toEqual({
      user: 'sanity-io',
      repo: 'plugins',
    })
  })

  test('parses git+ssh remotes', () => {
    expect(githubUrlToObject('git+ssh://git@github.com/sanity-io/plugins.git')).toEqual({
      user: 'sanity-io',
      repo: 'plugins',
    })
  })

  test('returns undefined for non-github URLs', () => {
    expect(githubUrlToObject('https://gitlab.com/sanity-io/plugins')).toBeUndefined()
  })
})

describe('outdent', () => {
  test('strips common leading indentation', () => {
    expect(outdent`
      line1
        nested
      line3
    `).toBe('line1\n  nested\nline3')
  })

  test('does not eat content from under-indented lines', () => {
    // First content line has 4 spaces of indent; a later line has only 2.
    // Stripping must stop at whitespace — not consume "x" from the short line.
    expect(outdent`
    four
  x
    four
    `).toBe('four\nx\nfour')
  })
})
