import {defineField, defineType} from 'sanity'

import {tags} from '../../../../third-party/sanity-plugin-tags/src'
import type {ThirdPartyExample} from './types'

export const tagsExample: ThirdPartyExample = {
  name: 'sanity-plugin-tags',
  config: {
    plugins: [tags()],
    schema: {
      types: [
        defineType({
          name: 'tagsDemo',
          title: 'Tags demo',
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
            defineField({
              name: 'primaryTag',
              title: 'Primary tag',
              type: 'tag',
              options: {
                predefinedTags: [
                  {label: 'Featured', value: 'featured'},
                  {label: 'Guide', value: 'guide'},
                ],
              },
            }),
          ],
        }),
      ],
    },
  },
}
