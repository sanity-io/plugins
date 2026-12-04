import {defineField, defineType} from 'sanity'

import {customColorPicker} from '../../../../third-party/sanity-plugin-color-input/src'
import type {ThirdPartyExample} from './types'

export const colorInputExample: ThirdPartyExample = {
  name: 'sanity-plugin-color-input',
  config: {
    plugins: [customColorPicker()],
    schema: {
      types: [
        defineType({
          name: 'colorInputDemo',
          title: 'Color Input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'accentColor', title: 'Accent Color', type: 'color'}),
          ],
        }),
      ],
    },
  },
}
