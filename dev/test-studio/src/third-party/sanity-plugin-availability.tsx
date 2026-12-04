import {defineField, defineType} from 'sanity'

import {availability} from '../../../../third-party/sanity-plugin-availability/src'
import type {ThirdPartyExample} from './types'

export const availabilityExample: ThirdPartyExample = {
  name: 'sanity-plugin-availability',
  config: {
    plugins: [availability()],
    schema: {
      types: [
        defineType({
          name: 'availabilityDemo',
          title: 'Availability demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'hours',
              title: 'Opening Hours',
              type: 'availability',
            }),
          ],
        }),
      ],
    },
  },
}
