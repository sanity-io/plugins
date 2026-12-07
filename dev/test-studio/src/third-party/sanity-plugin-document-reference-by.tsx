import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {ReferencedBy} from '../../../../third-party/sanity-plugin-document-reference-by/src'
import type {ThirdPartyExample} from './types'

export const documentReferenceByExample: ThirdPartyExample = {
  name: 'sanity-plugin-document-reference-by',
  config: {
    plugins: [
      structureTool({
        name: 'referenced-by',
        title: 'Referenced By',
        defaultDocumentNode: (S) =>
          S.document().views([
            S.view.component(ReferencedBy).title('Referenced by'),
            S.view.form(),
          ]),
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'documentReferenceByDemo',
          title: 'Document Reference By demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'related',
              title: 'Related document',
              type: 'reference',
              to: [{type: 'documentReferenceByDemo'}],
            }),
          ],
        }),
      ],
    },
  },
}
