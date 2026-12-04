import {defineField, defineType} from 'sanity'

import {tags} from '../../../../third-party/sanity-plugin-tags-v4/src'
import type {ThirdPartyExample} from './types'

export const tagsV4Example: ThirdPartyExample = {
  name: 'sanity-plugin-tags-v4',
  config: {
    plugins: [tags()],
    schema: {
      types: [
        defineType({
          name: 'tagsV4Demo',
          title: 'Tags v4 demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({
              name: 'tags',
              title: 'Tags',
              type: 'tags',
              options: {
                predefinedTags: [
                  {label: 'News', value: 'news'},
                  {label: 'Tutorial', value: 'tutorial'},
                ],
              },
            }),
          ],
        }),
      ],
    },
  },
}
