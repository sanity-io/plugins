import {defineArrayMember, defineField, defineType} from 'sanity'

import {richTablePlugin} from '../../../../third-party/sanity-plugin-rich-table/src'
import type {ThirdPartyExample} from './types'

export const richTableExample: ThirdPartyExample = {
  name: 'sanity-plugin-rich-table',
  config: {
    plugins: [richTablePlugin()],
    schema: {
      types: [
        defineType({
          name: 'richTableDemo',
          title: 'Rich table demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'table', title: 'Table', type: 'richTable'}),
            defineField({
              name: 'body',
              title: 'Body',
              type: 'array',
              of: [
                defineArrayMember({type: 'block'}),
                defineArrayMember({name: 'richTableBlock', type: 'richTableBlock'}),
              ],
            }),
          ],
        }),
      ],
    },
  },
}
