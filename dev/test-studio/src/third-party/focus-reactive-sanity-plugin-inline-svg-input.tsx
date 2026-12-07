import {defineField, defineType} from 'sanity'

import {inlineSvgInput} from '../../../../third-party/@focus-reactive/sanity-plugin-inline-svg-input/src'
import type {ThirdPartyExample} from './types'

export const focusReactiveInlineSvgInputExample: ThirdPartyExample = {
  name: '@focus-reactive/sanity-plugin-inline-svg-input',
  config: {
    plugins: [inlineSvgInput()],
    schema: {
      types: [
        defineType({
          name: 'focusReactiveInlineSvgInputDemo',
          title: 'Inline SVG input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'svgIcon', title: 'SVG Icon', type: 'inlineSvg'}),
          ],
        }),
      ],
    },
  },
}
