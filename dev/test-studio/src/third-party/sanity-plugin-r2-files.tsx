import {defineField, defineType} from 'sanity'

import {cloudflareR2Files} from '../../../../third-party/sanity-plugin-r2-files/src'
import type {ThirdPartyExample} from './types'

export const r2FilesExample: ThirdPartyExample = {
  name: 'sanity-plugin-r2-files',
  config: {
    plugins: [
      cloudflareR2Files({
        credentials: {
          url: 'https://example.r2.dev',
          workerUrl: 'https://example-worker.workers.dev',
        },
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'r2FilesDemo',
          title: 'R2 files demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'featuredFile', title: 'Featured file', type: 'r2-files.media'}),
          ],
        }),
      ],
    },
  },
}
