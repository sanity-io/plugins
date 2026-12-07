import {defineField, defineType} from 'sanity'

import {nyanBannerPlugin} from '../../../../third-party/sanity-plugin-nyan-banner/src'
import type {ThirdPartyExample} from './types'

export const nyanBannerExample: ThirdPartyExample = {
  name: 'sanity-plugin-nyan-banner',
  config: {
    plugins: [nyanBannerPlugin()],
    schema: {
      types: [
        defineType({
          name: 'nyanBannerDemo',
          title: 'Nyan banner demo',
          type: 'document',
          fields: [defineField({name: 'title', type: 'string'})],
        }),
      ],
    },
  },
}
