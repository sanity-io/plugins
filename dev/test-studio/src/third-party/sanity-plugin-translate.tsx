import {defineField, defineType} from 'sanity'

import {TranslationPlugin} from '../../../../third-party/sanity-plugin-translate/src'
import type {ThirdPartyExample} from './types'

export const translateExample: ThirdPartyExample = {
  name: 'sanity-plugin-translate',
  config: {
    plugins: [TranslationPlugin({BASE_URL: 'https://example.com'})],
    schema: {
      types: [
        defineType({
          name: 'translateDemo',
          title: 'Translate demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'body', title: 'Body', type: 'array', of: [{type: 'block'}]}),
          ],
        }),
      ],
    },
  },
}
