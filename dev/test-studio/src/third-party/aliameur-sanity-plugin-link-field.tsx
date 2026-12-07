import {defineArrayMember, defineField, defineType} from 'sanity'

import {linkField} from '../../../../third-party/@aliameur/sanity-plugin-link-field/src'
import type {ThirdPartyExample} from './types'

export const aliameurLinkFieldExample: ThirdPartyExample = {
  name: '@aliameur/sanity-plugin-link-field',
  config: {
    plugins: [linkField({linkableSchemaTypes: ['aliameurLinkFieldDemo']})],
    schema: {
      types: [
        // Upstream references `internationalizedArrayString` without declaring `sanity-plugin-internationalized-array`.
        defineType({
          name: 'internationalizedArrayString',
          title: 'Internationalized string',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [defineField({name: 'value', type: 'string'})],
            }),
          ],
        }),
        defineType({
          name: 'aliameurLinkFieldDemo',
          title: 'Link field demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'link',
              title: 'Link',
              type: 'link',
              options: {enableText: true},
            }),
          ],
        }),
      ],
    },
  },
}
