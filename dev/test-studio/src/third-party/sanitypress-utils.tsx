import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {
  alignItems,
  CharacterCount,
  group,
  infoWidget,
  textAlign,
} from '../../../../third-party/sanitypress-utils/src'
import type {ThirdPartyExample} from './types'

const InfoWidgetComponent = infoWidget({version: '0.0.8'}).component

export const sanitypressUtilsExample: ThirdPartyExample = {
  name: 'sanitypress-utils',
  config: {
    plugins: [
      structureTool({
        name: 'sanitypress-structure',
        title: 'SanityPress',
        structure: (S) =>
          S.list()
            .title('Content')
            .items([
              group(S, 'SanityPress', [S.documentTypeListItem('sanitypressUtilsDemo')]),
            ]),
      }),
    ],
    tools: [
      {
        name: 'sanitypress-info',
        title: 'SanityPress Info',
        component: InfoWidgetComponent,
      },
    ],
    schema: {
      types: [
        defineType({
          name: 'sanitypressUtilsDemo',
          title: 'SanityPress utils demo',
          type: 'document',
          fields: [
            defineField({
              name: 'summary',
              title: 'Summary',
              type: 'string',
              components: {
                input: (props) => <CharacterCount {...props} max={120} />,
              },
            }),
            alignItems,
            textAlign,
          ],
        }),
      ],
    },
  },
}
