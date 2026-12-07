import {defineField, defineType} from 'sanity'

import {imageGen} from '../../../../third-party/sanity-plugin-image-gen/src'
import type {ThirdPartyExample} from './types'

export const imageGenExample: ThirdPartyExample = {
  name: 'sanity-plugin-image-gen',
  config: {
    plugins: [
      // Needs an image-generation endpoint, not exercised
      imageGen({apiEndpoint: 'https://example.invalid/api/generate-image'}),
    ],
    schema: {
      types: [
        defineType({
          name: 'imageGenDemo',
          title: 'Image gen demo',
          type: 'document',
          fields: [
            defineField({name: 'image', title: 'Image', type: 'image'}),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
