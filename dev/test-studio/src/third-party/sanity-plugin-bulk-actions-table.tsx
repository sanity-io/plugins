import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {createBulkActionsTable} from '../../../../third-party/sanity-plugin-bulk-actions-table/src'
import type {ThirdPartyExample} from './types'

export const bulkActionsTableExample: ThirdPartyExample = {
  name: 'sanity-plugin-bulk-actions-table',
  config: {
    plugins: [
      structureTool({
        name: 'bulk-actions',
        title: 'Bulk Actions',
        structure: (S, context) =>
          S.list()
            .title('Content')
            .items([
              createBulkActionsTable({
                type: 'bulkActionsTableDemo',
                S,
                context,
                title: 'Bulk Actions Demo',
              }),
              S.divider(),
              ...S.documentTypeListItems().filter(
                (item) => item.getId() !== 'bulkActionsTableDemo',
              ),
            ]),
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'bulkActionsTableDemo',
          title: 'Bulk Actions Table demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'summary', type: 'text'}),
            defineField({name: 'published', type: 'boolean'}),
          ],
        }),
      ],
    },
  },
}
