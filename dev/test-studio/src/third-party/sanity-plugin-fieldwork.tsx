import {defineField, defineType} from 'sanity'

import {fieldwork} from '../../../../third-party/sanity-plugin-fieldwork/src'
import type {ThirdPartyExample} from './types'

export const fieldworkExample: ThirdPartyExample = {
  name: 'sanity-plugin-fieldwork',
  config: {
    plugins: [fieldwork({})],
    schema: {
      types: [
        defineType({
          name: 'fieldworkDemo',
          title: 'Fieldwork demo',
          type: 'document',
          fields: [defineField({name: 'title', type: 'string'})],
        }),
      ],
    },
  },
}
