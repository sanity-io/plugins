import {defineField, defineType} from 'sanity'

import {ptString, ptStringPreview} from '../../../../third-party/sanity-plugin-pt-string/src'
import type {ThirdPartyExample} from './types'

export const ptStringExample: ThirdPartyExample = {
  name: 'sanity-plugin-pt-string',
  config: {
    plugins: [ptString()],
    schema: {
      types: [
        defineType({
          name: 'ptStringDemo',
          title: 'PT string demo',
          type: 'document',
          fields: [
            defineField({
              name: 'headline',
              title: 'Headline',
              type: 'pt-string',
            }),
          ],
          preview: ptStringPreview('headline'),
        }),
      ],
    },
  },
}
