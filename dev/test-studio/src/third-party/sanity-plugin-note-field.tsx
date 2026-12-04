import {defineField, defineType} from 'sanity'

import {noteField} from '../../../../third-party/sanity-plugin-note-field/src'
import type {ThirdPartyExample} from './types'

export const noteFieldExample: ThirdPartyExample = {
  name: 'sanity-plugin-note-field',
  config: {
    plugins: [noteField()],
    schema: {
      types: [
        defineType({
          name: 'noteFieldDemo',
          title: 'Note field demo',
          type: 'document',
          fields: [
            defineField({
              name: 'note',
              type: 'note',
              options: {
                icon: () => '💡',
                headline: 'A note',
                message: 'Rendered by sanity-plugin-note-field.',
                tone: 'positive',
              },
            }),
            defineField({name: 'title', type: 'string'}),
          ],
        }),
      ],
    },
  },
}
