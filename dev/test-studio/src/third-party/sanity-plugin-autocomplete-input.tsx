import {defineField, defineType} from 'sanity'

import {autocompletInput} from '../../../../third-party/sanity-plugin-autocomplete-input/src'
import type {ThirdPartyExample} from './types'

export const autocompleteInputExample: ThirdPartyExample = {
  name: 'sanity-plugin-autocomplete-input',
  config: {
    plugins: [autocompletInput()],
    schema: {
      types: [
        defineType({
          name: 'autocompleteInputDemo',
          title: 'Autocomplete Input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'presetChoice',
              title: 'Preset Choice',
              type: 'autocomplete',
              options: {
                options: [{value: 'Option 1'}, {value: 'Option 2'}, {value: 'Option 3'}],
              },
            }),
            defineField({
              name: 'queryChoice',
              title: 'Query Choice',
              type: 'autocomplete',
              options: {
                groq: {
                  query: '*[_type == $docType][0..4]{"value": title}',
                  params: (parent) => ({
                    docType:
                      typeof parent?._type === 'string' ? parent._type : 'autocompleteInputDemo',
                  }),
                },
              },
            }),
          ],
        }),
      ],
    },
  },
}
