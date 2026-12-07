import {defineField, defineType} from 'sanity'

import {uniquePlugin, uniqueValidator} from '../../../../third-party/sanity-plugin-unique/src'
import type {ThirdPartyExample} from './types'

export const uniqueExample: ThirdPartyExample = {
  name: 'sanity-plugin-unique',
  config: {
    plugins: [uniquePlugin()],
    schema: {
      types: [
        defineType({
          name: 'uniqueDemo',
          title: 'Unique demo',
          type: 'document',
          fields: [
            defineField({name: 'code', title: 'Unique code', type: 'unique:string'}),
            defineField({
              name: 'handle',
              title: 'Unique handle',
              type: 'string',
              validation: (rule) => rule.custom((value, ctx) => uniqueValidator(value, ctx)),
            }),
          ],
        }),
      ],
    },
  },
}
