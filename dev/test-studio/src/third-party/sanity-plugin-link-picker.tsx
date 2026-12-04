import {defineField, defineType} from 'sanity'

import {documents, linkPicker, route} from '../../../../third-party/sanity-plugin-link-picker/src'
import type {ThirdPartyExample} from './types'

export const linkPickerExample: ThirdPartyExample = {
  name: 'sanity-plugin-link-picker',
  config: {
    plugins: [
      linkPicker([
        route('Home', '/'),
        route('Shop', '/shop'),
        documents('Demos', 'linkPickerDemo'),
      ]),
    ],
    schema: {
      types: [
        defineType({
          name: 'linkPickerDemo',
          title: 'Link picker demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'link', title: 'Link', type: 'link'}),
          ],
        }),
      ],
    },
  },
}
