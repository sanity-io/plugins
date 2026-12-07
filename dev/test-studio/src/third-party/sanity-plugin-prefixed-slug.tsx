import {defineField, defineType} from 'sanity'

import {SlugInput} from '../../../../third-party/sanity-plugin-prefixed-slug/src'
import type {ThirdPartyExample} from './types'

export const prefixedSlugExample: ThirdPartyExample = {
  name: 'sanity-plugin-prefixed-slug',
  config: {
    plugins: [],
    schema: {
      types: [
        defineType({
          name: 'prefixedSlugDemo',
          title: 'Prefixed slug demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({
              name: 'slug',
              title: 'Slug',
              type: 'slug',
              components: {input: SlugInput},
              options: {
                source: 'title',
                // @ts-expect-error plugin augments slug options via runtime shape
                urlPrefix: 'https://example.com/posts',
                storeFullUrl: true,
              },
            }),
          ],
        }),
      ],
    },
  },
}
