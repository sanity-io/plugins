import {defineArrayMember, defineField, defineType} from 'sanity'

import {
  inlineSvgInput,
  InlineSvgPreviewItem,
} from '../../../../third-party/@starefossen/sanity-plugin-inline-svg-input/src'
import type {ThirdPartyExample} from './types'

export const starefossenInlineSvgInputExample: ThirdPartyExample = {
  name: '@starefossen/sanity-plugin-inline-svg-input',
  config: {
    plugins: [inlineSvgInput()],
    schema: {
      types: [
        defineType({
          name: 'starefossenInlineSvgInputDemo',
          title: 'Starefossen inline SVG demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'svgIcon', title: 'SVG Icon', type: 'inlineSvg'}),
            defineField({
              name: 'icons',
              title: 'Icons',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'starefossenIconItem',
                  fields: [
                    defineField({name: 'icon', type: 'inlineSvg'}),
                    defineField({name: 'title', type: 'string'}),
                    defineField({name: 'subtitle', type: 'string'}),
                  ],
                  preview: {
                    select: {
                      icon: 'icon',
                      title: 'title',
                      subtitle: 'subtitle',
                    },
                  },
                  components: {
                    preview: (props) => {
                      const icon = 'icon' in props ? props.icon : undefined
                      return (
                        <InlineSvgPreviewItem
                          icon={typeof icon === 'string' ? icon : null}
                          title={typeof props.title === 'string' ? props.title : undefined}
                          subtitle={typeof props.subtitle === 'string' ? props.subtitle : undefined}
                        />
                      )
                    },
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
