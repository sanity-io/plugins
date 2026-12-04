import {defineArrayMember, defineField, defineType} from 'sanity'

import {simplerColorInput} from '../../../../third-party/sanity-plugin-simpler-color-input/src'
import type {ThirdPartyExample} from './types'

export const simplerColorInputExample: ThirdPartyExample = {
  name: 'sanity-plugin-simpler-color-input',
  config: {
    plugins: [
      simplerColorInput({
        defaultColorFormat: 'rgba',
        defaultColorList: [
          {label: 'Light', value: '#ffffff'},
          {label: 'Dark', value: '#333333'},
          {label: 'Brand', value: '#ca786d'},
          {label: 'Custom...', value: 'custom'},
        ],
        enableSearch: true,
        showColorValue: true,
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'simplerColorInputDemo',
          title: 'Simpler color input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({
              name: 'backgroundColor',
              title: 'Background color',
              type: 'simplerColor',
            }),
            defineField({
              name: 'body',
              title: 'Body',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'block',
                  marks: {
                    annotations: [
                      defineArrayMember({type: 'textColor'}),
                      defineArrayMember({type: 'highlightColor'}),
                    ],
                  },
                }),
              ],
            }),
          ],
        }),
      ],
    },
  },
}
