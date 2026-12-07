import {DocumentIcon} from '@sanity/icons/Document'
import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

import {iconPicker} from '../../../../third-party/sanity-plugin-icons/src'
import type {ThirdPartyExample} from './types'

export const iconsExample: ThirdPartyExample = {
  name: 'sanity-plugin-icons',
  config: {
    plugins: [
      iconPicker({
        configurations: [
          {
            title: 'Sanity Icons',
            provider: 'sanity',
            icons: () => [
              {name: 'document', component: () => <DocumentIcon />, tags: ['document']},
              {name: 'image', component: () => <ImageIcon />, tags: ['image']},
            ],
          },
        ],
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'iconsDemo',
          title: 'Icons demo',
          type: 'document',
          fields: [
            defineField({name: 'icon', title: 'Icon', type: 'iconPicker'}),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
