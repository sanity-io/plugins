import {defineArrayMember, defineField, defineType} from 'sanity'

import {imageShopAsset} from '../../../../third-party/@imageshop-org/sanity-plugin-asset-source-imageshop/src'
import type {ThirdPartyExample} from './types'

export const imageshopAssetSourceExample: ThirdPartyExample = {
  name: '@imageshop-org/sanity-plugin-asset-source-imageshop',
  config: {
    plugins: [imageShopAsset({})],
    schema: {
      types: [
        defineType({
          name: 'imageshopOrgAssetSourceImageshopDemo',
          title: 'Imageshop demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'image', title: 'Image', type: 'image'}),
            defineField({name: 'heroVideo', title: 'Video', type: 'imageshop.video'}),
            defineField({
              name: 'brochure',
              title: 'Brochure',
              type: 'file',
              options: {accept: 'application/pdf'},
            }),
            defineField({
              name: 'images',
              title: 'Batch images',
              type: 'array',
              // @ts-expect-error batchUpload is a custom plugin option
              options: {batchUpload: true},
              of: [defineArrayMember({type: 'image'})],
            }),
          ],
        }),
      ],
    },
  },
}
