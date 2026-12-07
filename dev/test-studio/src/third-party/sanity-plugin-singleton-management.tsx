import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {
  filteredDocumentListItems,
  singletonDocumentListItems,
  singletonTools,
} from '../../../../third-party/sanity-plugin-singleton-management/src'
import type {ThirdPartyExample} from './types'

export const singletonManagementExample: ThirdPartyExample = {
  name: 'sanity-plugin-singleton-management',
  config: {
    plugins: [
      singletonTools(),
      structureTool({
        name: 'singleton-structure',
        title: 'Singletons',
        structure: (S, context) =>
          S.list()
            .title('Content')
            .items([
              ...singletonDocumentListItems({S, context}),
              ...filteredDocumentListItems({S, context}),
            ]),
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'siteSettings',
          title: 'Site settings',
          type: 'document',
          options: {singleton: true},
          fields: [defineField({name: 'title', title: 'Site title', type: 'string'})],
        }),
        defineType({
          name: 'singletonPost',
          title: 'Regular post',
          type: 'document',
          fields: [defineField({name: 'title', title: 'Title', type: 'string'})],
        }),
      ],
    },
  },
}
