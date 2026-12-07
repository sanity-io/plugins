import {defineField, defineType} from 'sanity'

import {soundcloudInput} from '../../../../third-party/@damianrosellen/sanity-plugin-soundcloud-input/src'
import type {ThirdPartyExample} from './types'

export const damianrosellenSoundcloudInputExample: ThirdPartyExample = {
  name: '@damianrosellen/sanity-plugin-soundcloud-input',
  config: {
    plugins: [soundcloudInput()],
    schema: {
      types: [
        defineType({
          name: 'damianrosellenSoundcloudInputDemo',
          title: 'SoundCloud input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'soundcloud', title: 'SoundCloud', type: 'soundcloud'}),
          ],
        }),
      ],
    },
  },
}
