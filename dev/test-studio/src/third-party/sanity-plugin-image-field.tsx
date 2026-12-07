import {defineField, defineType} from 'sanity'

import {defineImageField} from '../../../../third-party/sanity-plugin-image-field/src'
import type {ThirdPartyExample} from './types'

export const imageFieldExample: ThirdPartyExample = {
  name: 'sanity-plugin-image-field',
  config: {
    plugins: [],
    schema: {
      types: [
        defineType({
          name: 'imageFieldDemo',
          title: 'Image field demo',
          type: 'document',
          fields: [
            defineImageField({
              name: 'hero',
              title: 'Hero image',
              aspectRatio: {min: 4 / 3, max: 16 / 9},
              recommendedDimensions: {width: 1600, height: 900},
              allowedFormats: ['jpg', 'png', 'webp'],
            }),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
