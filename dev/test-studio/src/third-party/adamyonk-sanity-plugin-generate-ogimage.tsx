import {defineField, defineType} from 'sanity'

import {
  generateOGImage,
  MediaEditor,
} from '../../../../third-party/@adamyonk/sanity-plugin-generate-ogimage/src'
import type {ThirdPartyExample} from './types'

export const adamyonkGenerateOgimageExample: ThirdPartyExample = {
  name: '@adamyonk/sanity-plugin-generate-ogimage',
  config: {
    plugins: [generateOGImage({})],
    schema: {
      types: [
        defineType({
          name: 'adamyonkGenerateOgimageDemo',
          title: 'Generate OG Image demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'ogImage',
              title: 'OG Image',
              type: 'image',
              options: {
                sources: [
                  {
                    name: 'sharing-image',
                    title: 'Generate Image',
                    component: (props) => (
                      <MediaEditor
                        onClose={props.onClose}
                        onSelect={() => props.onClose()}
                        selectionType="single"
                        layouts={[]}
                      />
                    ),
                  },
                ],
              },
            }),
          ],
        }),
      ],
    },
  },
}
