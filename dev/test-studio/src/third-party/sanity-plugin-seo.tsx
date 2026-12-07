import {defineField, defineType} from 'sanity'

import {seoMetaFields} from '../../../../third-party/sanity-plugin-seo/src'
import type {ThirdPartyExample} from './types'

export const seoExample: ThirdPartyExample = {
  name: 'sanity-plugin-seo',
  config: {
    plugins: [seoMetaFields()],
    schema: {
      types: [
        defineType({
          name: 'seoDemo',
          title: 'SEO demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}}),
            defineField({name: 'seo', title: 'SEO', type: 'seoMetaFields'}),
            defineField({
              name: 'body',
              title: 'Body',
              type: 'array',
              of: [{type: 'block'}],
            }),
          ],
        }),
      ],
    },
  },
}
