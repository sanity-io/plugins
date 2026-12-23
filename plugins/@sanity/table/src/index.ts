import '@sanity/ui/styles.css'
import {definePlugin, defineType} from 'sanity'

import {createTableComponent, TableComponent} from './components/TableComponent'
import {TablePreview} from './components/TablePreview'
export type {TableProps, TableRow, TableValue} from './components/TableComponent'

export {TableComponent, TablePreview}

/**
 * Plugin configuration for `table`
 * @public
 * @deprecated Use the built-in table editing in the Portable Text Editor instead. See https://www.sanity.io/docs/studio/portable-text-editor-configuration#tblh2
 */
export interface TableConfig {
  rowType?: string
}

/**
 * Plugin that adds the `table` schema type
 * @public
 * @deprecated Use the built-in table editing in the Portable Text Editor instead. See https://www.sanity.io/docs/studio/portable-text-editor-configuration#tblh2
 */
export const table = definePlugin<TableConfig | void>((config) => {
  const tableRowSchema = defineType({
    title: 'Table Row',
    name: config?.rowType || 'tableRow',
    type: 'object',
    fields: [
      {
        name: 'cells',
        type: 'array',
        of: [{type: 'string'}],
      },
    ],
  })

  const tableSchema = defineType({
    title: 'Table',
    name: 'table',
    type: 'object',
    fields: [
      {
        name: 'rows',
        type: 'array',
        of: [
          {
            type: tableRowSchema.name,
          },
        ],
      },
    ],
    components: {
      input: createTableComponent(tableRowSchema.name),
      preview: TablePreview,
    },
    preview: {
      select: {
        rows: 'rows',
        title: 'title',
      },
      prepare: ({title, rows = []}) => ({
        title,
        rows,
      }),
    },
  })

  return {
    name: 'table',
    schema: {
      types: [tableRowSchema, tableSchema],
    },
  }
})
