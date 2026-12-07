import {defineField, defineType} from 'sanity'

import {lucideIconPicker} from '../../../../third-party/sanity-plugin-lucide-icon-picker/src'
import type {ThirdPartyExample} from './types'

export const lucideIconPickerExample: ThirdPartyExample = {
  name: 'sanity-plugin-lucide-icon-picker',
  config: {
    plugins: [lucideIconPicker()],
    schema: {
      types: [
        defineType({
          name: 'lucideIconPickerDemo',
          title: 'Lucide icon picker demo',
          type: 'document',
          fields: [
            defineField({name: 'icon', title: 'Icon', type: 'lucide-icon'}),
            defineField({
              name: 'socialIcon',
              title: 'Social Icon',
              type: 'lucide-icon',
              options: {allowedIcons: ['facebook', 'twitter', 'instagram', 'linkedin']},
            }),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
