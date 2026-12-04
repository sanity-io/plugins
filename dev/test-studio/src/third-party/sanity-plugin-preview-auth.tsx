import {defineField, defineType} from 'sanity'

import {
  openPreviewAction,
  previewAuthPlugin,
} from '../../../../third-party/sanity-plugin-preview-auth/src'
import type {ThirdPartyExample} from './types'

export const previewAuthExample: ThirdPartyExample = {
  name: 'sanity-plugin-preview-auth',
  config: {
    plugins: [
      previewAuthPlugin({
        previewOrigin: 'https://example.com',
        previewAuthApi: '/api/draft-mode/enable',
      }),
    ],
    document: {
      actions: (prev) => [...prev, openPreviewAction({previewOrigin: 'https://example.com'})],
    },
    schema: {
      types: [
        defineType({
          name: 'previewAuthDemo',
          title: 'Preview auth demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}}),
          ],
        }),
      ],
    },
  },
}
