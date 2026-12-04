import {defineField, defineType} from 'sanity'

import {rasterPlugin} from '../../../../third-party/@raster-app/sanity-plugin-raster/src'
import type {ThirdPartyExample} from './types'

// Note: requires Raster credentials/API key in the Raster tool; not exercised.
export const rasterAppRasterExample: ThirdPartyExample = {
  name: '@raster-app/sanity-plugin-raster',
  config: {
    plugins: [rasterPlugin()],
    schema: {
      types: [
        defineType({
          name: 'rasterAppRasterDemo',
          title: 'Raster demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'image', type: 'image'}),
          ],
        }),
      ],
    },
  },
}
