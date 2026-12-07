import {defineField, defineType} from 'sanity'

import {schemaMarkup} from '../../../../third-party/@operationnation/sanity-plugin-schema-markup/src'
import type {ThirdPartyExample} from './types'

export const operationnationSchemaMarkupExample: ThirdPartyExample = {
  name: '@operationnation/sanity-plugin-schema-markup',
  config: {
    plugins: [schemaMarkup()],
    schema: {
      types: [
        defineType({
          name: 'operationnationSchemaMarkupDemo',
          title: 'Schema markup demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'schemaMarkup', title: 'Schema Markup', type: 'schemaMarkup'}),
          ],
        }),
      ],
    },
  },
}
