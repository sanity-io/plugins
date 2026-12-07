import {defineField, defineType} from 'sanity'

import {gtPlugin} from '../../../../third-party/gt-sanity/src'
import type {ThirdPartyExample} from './types'

// Needs a General Translation API key and projectId to run translations; placeholder used here (not exercised).
export const gtSanityExample: ThirdPartyExample = {
  name: 'gt-sanity',
  config: {
    plugins: [
      gtPlugin({
        sourceLocale: 'en',
        locales: ['es', 'fr'],
        translateDocuments: ['gtSanityDemo'],
        apiKey: 'placeholder-needs-a-key-not-exercised',
        projectId: 'placeholder-needs-a-key-not-exercised',
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'gtSanityDemo',
          title: 'GT Sanity demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'language', type: 'string', readOnly: true}),
          ],
        }),
      ],
    },
  },
}
