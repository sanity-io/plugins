import {defineField, defineType} from 'sanity'

import {linkField} from '../../../../third-party/sanity-plugin-link-field/src'
import type {ThirdPartyExample} from './types'

export const linkFieldExample: ThirdPartyExample = {
  name: 'sanity-plugin-link-field',
  config: {
    plugins: [linkField({linkableSchemaTypes: ['linkFieldDemo']})],
    schema: {
      types: [
        defineType({
          name: 'linkFieldDemo',
          title: 'Link field demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'link', title: 'Link', type: 'link', options: {enableText: true}}),
          ],
        }),
      ],
    },
  },
}
