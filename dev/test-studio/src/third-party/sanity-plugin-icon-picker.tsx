import {defineField, defineType} from 'sanity'

import {iconPicker} from '../../../../third-party/sanity-plugin-icon-picker/src'
import type {ThirdPartyExample} from './types'

export const iconPickerExample: ThirdPartyExample = {
  name: 'sanity-plugin-icon-picker',
  config: {
    plugins: [iconPicker()],
    schema: {
      types: [
        defineType({
          name: 'iconPickerDemo',
          title: 'Icon picker demo',
          type: 'document',
          fields: [
            defineField({name: 'icon', title: 'Icon', type: 'iconPicker'}),
            defineField({
              name: 'limitedIcon',
              title: 'Icon (Font Awesome and Feather only)',
              type: 'iconPicker',
              options: {providers: ['fa', 'fi']},
            }),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
