import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {references, referencesView} from '../../../../third-party/sanity-plugin-references/src'
import type {ThirdPartyExample} from './types'

export const referencesExample: ThirdPartyExample = {
  name: 'sanity-plugin-references',
  config: {
    plugins: [
      references(),
      structureTool({
        name: 'references-structure',
        title: 'References view',
        defaultDocumentNode: (S) => S.document().views([S.view.form(), referencesView(S)]),
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'referencesDemo',
          title: 'References demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({
              name: 'related',
              title: 'Related',
              type: 'reference',
              to: [{type: 'referencesDemo'}],
            }),
          ],
        }),
      ],
    },
  },
}
