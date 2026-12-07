import {defineField, defineType} from 'sanity'

import {
  definePathname,
  pages,
  seoObjectField,
} from '../../../../third-party/@tinloof/sanity-studio/src'
import type {ThirdPartyExample} from './types'

export const tinloofSanityStudioExample: ThirdPartyExample = {
  name: '@tinloof/sanity-studio',
  config: {
    plugins: [
      pages({
        abstracts: false,
        previewUrl: 'https://example.com',
        creatablePages: ['tinloofSanityStudioDemo'],
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'tinloofSanityStudioDemo',
          title: 'Tinloof Sanity Studio demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField(definePathname({name: 'pathname'})),
            defineField(seoObjectField({})),
          ],
        }),
      ],
    },
  },
}
