import {expect, test} from 'vitest'

import {readSanityRange} from '../src/sanity-peer-range'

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
