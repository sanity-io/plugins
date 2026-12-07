import {defineField, defineType} from 'sanity'

import {bouOptimizer} from '../../../../third-party/@bou-co/optimizer-sanity-plugin/src'
import type {ThirdPartyExample} from './types'

export const bouCoOptimizerExample: ThirdPartyExample = {
  name: '@bou-co/optimizer-sanity-plugin',
  config: {
    plugins: [bouOptimizer()],
    schema: {
      types: [
        defineType({
          name: 'bouCoOptimizerSanityPluginDemo',
          title: 'Bou Optimizer demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'image', title: 'Image', type: 'image'}),
            defineField({name: 'file', title: 'File', type: 'file'}),
          ],
        }),
      ],
    },
  },
}
