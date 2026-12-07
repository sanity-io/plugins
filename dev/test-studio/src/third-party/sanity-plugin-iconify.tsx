import {defineField, defineType} from 'sanity'

import {iconify} from '../../../../third-party/sanity-plugin-iconify/src'
import type {ThirdPartyExample} from './types'

export const iconifyExample: ThirdPartyExample = {
  name: 'sanity-plugin-iconify',
  config: {
    plugins: [iconify({collections: ['mdi'], showName: true})],
    schema: {
      types: [
        defineType({
          name: 'iconifyDemo',
          title: 'Iconify demo',
          type: 'document',
          fields: [
            defineField({name: 'icon', title: 'Icon', type: 'icon'}),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
