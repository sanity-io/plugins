import {defineField, defineType} from 'sanity'

import {youtubeInput} from '../../../../third-party/sanity-plugin-youtube-input/src'
import type {ThirdPartyExample} from './types'

export const youtubeInputExample: ThirdPartyExample = {
  name: 'sanity-plugin-youtube-input',
  config: {
    plugins: [youtubeInput({apiKey: 'demo-key'})],
    schema: {
      types: [
        defineType({
          name: 'youtubeInputDemo',
          title: 'YouTube input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'video', title: 'Video', type: 'youtubeVideo'}),
          ],
        }),
      ],
    },
  },
}
