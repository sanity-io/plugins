import {defineField, defineType} from 'sanity'

import {vimeoField} from '../../../../third-party/sanity-plugin-vimeo-field/src'
import type {ThirdPartyExample} from './types'

export const vimeoFieldExample: ThirdPartyExample = {
  name: 'sanity-plugin-vimeo-field',
  config: {
    plugins: [vimeoField()],
    schema: {
      types: [
        defineType({
          name: 'vimeoFieldDemo',
          title: 'Vimeo field demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'video', title: 'Video', type: 'vimeo'}),
          ],
        }),
      ],
    },
  },
}
