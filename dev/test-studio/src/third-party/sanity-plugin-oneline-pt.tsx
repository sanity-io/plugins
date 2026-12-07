import {defineField, defineType} from 'sanity'

import {
  oneLinePortableText,
  ptStringPreview,
} from '../../../../third-party/sanity-plugin-oneline-pt/src'
import type {ThirdPartyExample} from './types'

export const onelinePtExample: ThirdPartyExample = {
  name: 'sanity-plugin-oneline-pt',
  config: {
    plugins: [oneLinePortableText()],
    schema: {
      types: [
        defineType({
          name: 'onelinePtDemo',
          title: 'One-line Portable Text demo',
          type: 'document',
          fields: [
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'array',
              of: [{type: 'block', options: {oneLine: true}}],
            }),
          ],
          preview: ptStringPreview('heading'),
        }),
      ],
    },
  },
}
