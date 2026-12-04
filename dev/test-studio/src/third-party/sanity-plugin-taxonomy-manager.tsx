import {defineField, defineType} from 'sanity'

import {
  ArrayHierarchyInput,
  ReferenceHierarchyInput,
  schemeFilter,
  taxonomyManager,
} from '../../../../third-party/sanity-plugin-taxonomy-manager/src'
import type {ThirdPartyExample} from './types'

export const taxonomyManagerExample: ThirdPartyExample = {
  name: 'sanity-plugin-taxonomy-manager',
  config: {
    plugins: [taxonomyManager({baseUri: 'https://example.com/'})],
    schema: {
      types: [
        defineType({
          name: 'taxonomyDemo',
          title: 'Taxonomy demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({
              name: 'primaryTerm',
              title: 'Primary term',
              type: 'reference',
              to: [{type: 'skosConcept'}],
              options: {
                filter: schemeFilter({schemeId: 'demo-scheme'}),
                disableNew: true,
              },
              components: {field: ReferenceHierarchyInput},
            }),
            defineField({
              name: 'terms',
              title: 'Terms',
              type: 'array',
              of: [
                {
                  type: 'reference',
                  to: [{type: 'skosConcept'}],
                  options: {
                    filter: schemeFilter({schemeId: 'demo-scheme'}),
                    disableNew: true,
                  },
                },
              ],
              components: {field: ArrayHierarchyInput},
            }),
          ],
        }),
      ],
    },
  },
}
