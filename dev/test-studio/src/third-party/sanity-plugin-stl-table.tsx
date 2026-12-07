import {defineField, defineType} from 'sanity'

import {stlTableBlock} from '../../../../third-party/sanity-plugin-stl-table/src'
import {
  registerRenderer,
  type SanityTableProps,
} from '../../../third-party-deps/sanity-plugin-stl-table/node_modules/structured-table'
import type {ThirdPartyExample} from './types'

function StlTableRenderer({data}: SanityTableProps) {
  return (
    <table style={{width: '100%', borderCollapse: 'collapse'}}>
      {data.header?.cells.length ? (
        <thead>
          <tr>
            {data.header.cells.map((cell) => (
              <th key={cell.uid} style={{border: '1px solid currentColor', padding: 4}}>
                {cell.type === 'text' && typeof cell.value === 'string' ? cell.value : cell.type}
              </th>
            ))}
          </tr>
        </thead>
      ) : null}
      <tbody>
        {data.body.map((row) => (
          <tr key={row.uid}>
            {row.cells.map((cell) => (
              <td key={cell.uid} style={{border: '1px solid currentColor', padding: 4}}>
                {cell.type === 'text' && typeof cell.value === 'string' ? cell.value : cell.type}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

registerRenderer('react', {Table: StlTableRenderer})

export const stlTableExample: ThirdPartyExample = {
  name: 'sanity-plugin-stl-table',
  config: {
    schema: {
      types: [
        stlTableBlock,
        defineType({
          name: 'stlTableDemo',
          title: 'STL table demo',
          type: 'document',
          initialValue: {
            title: 'Sample STL Table',
            table: {
              _type: 'stlTableBlock',
              stlString: '#table\n[header]\nItem | Qty\n[body]\nWidget | 3\n#endtable',
              caption: 'Sample caption',
            },
          },
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'table', title: 'Table', type: 'stlTableBlock'}),
          ],
        }),
      ],
    },
  },
}
