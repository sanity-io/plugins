import {defineField, defineType} from 'sanity'

import {youTubeDocuments} from '../../../../third-party/sanity-plugin-youtube-documents/src'
import type {ThirdPartyExample} from './types'

export const youtubeDocumentsExample: ThirdPartyExample = {
  name: 'sanity-plugin-youtube-documents',
  config: {
    plugins: [youTubeDocuments()],
    schema: {
      types: [
        defineType({
          name: 'youtubeDocumentsDemo',
          title: 'YouTube documents demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({
              name: 'video',
              title: 'Video',
              type: 'reference',
              to: [{type: 'youTubeVideo'}],
            }),
          ],
        }),
      ],
    },
  },
}
