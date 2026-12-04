import {defineField, defineType} from 'sanity'

import {BulkDelete} from '../../../../third-party/sanity-plugin-bulk-delete/src'
import type {ThirdPartyExample} from './types'

const bulkDeleteDemo = defineType({
  name: 'bulkDeleteDemo',
  title: 'Bulk Delete demo',
  type: 'document',
  fields: [defineField({name: 'title', type: 'string'})],
})

export const bulkDeleteExample: ThirdPartyExample = {
  name: 'sanity-plugin-bulk-delete',
  config: {
    plugins: [BulkDelete({schemaTypes: [bulkDeleteDemo]})],
    schema: {
      types: [bulkDeleteDemo],
    },
  },
}
