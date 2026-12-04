import {parseSync} from 'vite'
import {expect, test} from 'vitest'

import {loadCompatModule, CONFIG_BRIDGE} from './compat'
import {findConfigOptions} from './configOptions'

const find = (code: string) => findConfigOptions(parseSync('sanity.config.ts', code).program)

test('finds the options the config bridge handles', () => {
  expect(
    find(`export default defineConfig([
      {name: 'a', beta: {reactActivityMode: {enabled: false}}, scheduledPublishing: {enabled: false}},
    ])`),
  ).toEqual(['reactActivityMode', 'scheduledPublishingDisabled'])
  expect(find(`const workspace = {scheduledPublishing: {enabled: true}}`)).toEqual([
    'scheduledPublishing',
  ])
  expect(find(`export default defineConfig({reactActivityMode: {enabled: false}})`)).toEqual([])
})

test('the config bridge does not log in the studio', () => {
  expect(loadCompatModule(CONFIG_BRIDGE)).not.toMatch(/console|stderr/)
})
