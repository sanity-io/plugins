import {defineField, defineType} from 'sanity'

import {trashTool} from '../../../../third-party/sanity-plugin-trash/src'
import type {ThirdPartyExample} from './types'

export const trashExample: ThirdPartyExample = {
  name: 'sanity-plugin-trash',
  config: {
    plugins: [trashTool()],
    schema: {
      types: [
        defineType({
          name: 'trashDemo',
          title: 'Trash demo',
          type: 'document',
          fields: [defineField({name: 'title', title: 'Title', type: 'string'})],
        }),
      ],
    },
  },
}
