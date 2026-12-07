import {defineField, defineType} from 'sanity'

import {lottiePreview} from '../../../../third-party/sanity-plugin-lottie/src'
import type {ThirdPartyExample} from './types'

export const lottieExample: ThirdPartyExample = {
  name: 'sanity-plugin-lottie',
  config: {
    plugins: [lottiePreview()],
    schema: {
      types: [
        defineType({
          name: 'lottieDemo',
          title: 'Lottie demo',
          type: 'document',
          fields: [
            defineField({name: 'animation', title: 'Lottie Animation', type: 'lottie'}),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
