import {defineField, defineType} from 'sanity'

import {vimeoBrowsing} from '../../../../third-party/sanity-plugin-vimeo-browsing/src'
import type {ThirdPartyExample} from './types'

export const vimeoBrowsingExample: ThirdPartyExample = {
  name: 'sanity-plugin-vimeo-browsing',
  config: {
    plugins: [vimeoBrowsing({handle: 'demo'})],
    schema: {
      types: [
        defineType({
          name: 'vimeoBrowsingDemo',
          title: 'Vimeo browsing demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'video', title: 'Video', type: 'vimeo.video'}),
          ],
        }),
      ],
    },
  },
}
