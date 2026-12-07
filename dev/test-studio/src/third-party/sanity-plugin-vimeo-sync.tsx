import {defineField, defineType} from 'sanity'

import {vimeoSync} from '../../../../third-party/sanity-plugin-vimeo-sync/src'
import type {ThirdPartyExample} from './types'

export const vimeoSyncExample: ThirdPartyExample = {
  name: 'sanity-plugin-vimeo-sync',
  config: {
    plugins: [vimeoSync()],
    schema: {
      types: [
        defineType({
          name: 'vimeoSyncDemo',
          title: 'Vimeo sync demo',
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
