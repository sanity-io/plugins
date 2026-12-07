import {defineField, defineType} from 'sanity'

import {imageAssetPickerPlugin} from '../../../../third-party/sanity-plugin-image-asset-picker/src'
import type {ThirdPartyExample} from './types'

export const imageAssetPickerExample: ThirdPartyExample = {
  name: 'sanity-plugin-image-asset-picker',
  config: {
    plugins: [imageAssetPickerPlugin()],
    schema: {
      types: [
        defineType({
          name: 'imageAssetPickerDemo',
          title: 'Image asset picker demo',
          type: 'document',
          fields: [
            defineField({name: 'images', title: 'Images', type: 'array', of: [{type: 'image'}]}),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
