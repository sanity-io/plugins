import {defineField, defineType} from 'sanity'

import {IconManager} from '../../../../third-party/sanity-plugin-icon-manager/src'
import type {ThirdPartyExample} from './types'

export const iconManagerExample: ThirdPartyExample = {
  name: 'sanity-plugin-icon-manager',
  config: {
    plugins: [IconManager()],
    schema: {
      types: [
        defineType({
          name: 'iconManagerDemo',
          title: 'Icon manager demo',
          type: 'document',
          fields: [
            defineField({name: 'icon', title: 'Icon', type: 'icon.manager'}),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
