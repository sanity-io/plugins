import {expect, test} from 'vitest'

import {studioTargets} from '../src/constants'
import {rangeFloor, readSanityRange, sanityPackageRange} from '../src/sanity-peer-range'

test('reads the v6 floor of a sanity range', () => {
  expect(readSanityRange('^6.27.0 || ^7.0.0-0')).toEqual({
    v6: [6, 27, 0],
    allowsV7: true,
    allowsOlderThanV6: false,
  })
  expect(readSanityRange('^7.0.0-0 || ^6.0.0')?.v6).toEqual([6, 0, 0])
  expect(readSanityRange('~6.28 || 7.x')?.v6).toEqual([6, 28, 0])
  expect(readSanityRange('>=5.0.0')).toEqual({
    v6: [6, 0, 0],
    allowsV7: true,
    allowsOlderThanV6: true,
  })
  expect(readSanityRange('^7.0.0-0')).toEqual({v6: null, allowsV7: true, allowsOlderThanV6: false})
  expect(readSanityRange('catalog:peer')).toBeUndefined()
  expect(readSanityRange('workspace:^')).toBeUndefined()
})

test('reads the floor of a range', () => {
  expect(rangeFloor('^6.27.0 || ^7.0.0-0')).toEqual([6, 27, 0])
  expect(rangeFloor('^7.0.0 || ^6.28.0')).toEqual([6, 28, 0])
  expect(rangeFloor('^7.0.0-0')).toEqual([7, 0, 0])
  expect(rangeFloor('>=6.5 <8')).toEqual([6, 5, 0])
  expect(rangeFloor('6.x')).toEqual([6, 0, 0])
  expect(rangeFloor('catalog:')).toBeUndefined()
  expect(rangeFloor('latest')).toBeUndefined()
})

test('ranges the sanity packages like the sanity peer, without prerelease tags', () => {
  expect(sanityPackageRange(studioTargets['v6-v7'].peerDependencies.sanity)).toBe(
    '^6.27.0 || ^7.0.0',
  )
  expect(sanityPackageRange(studioTargets.v7.peerDependencies.sanity)).toBe('^7.0.0')
  expect(sanityPackageRange('^6.28.0 || ^7.0.0-rc.1')).toBe('^6.28.0 || ^7.0.0')
  expect(sanityPackageRange('>=6.5 <8')).toBe('>=6.5 <8')
})
