import {
  castFromTyped,
  defineArrayMember,
  defineField,
  defineType,
  type InferSchemaValues,
} from '../../../../third-party/@sanity-typed/types/src'
import type {ThirdPartyExample} from './types'

const typedDemoDoc = defineType({
  name: 'sanityTypedTypesDemo',
  title: 'Sanity typed types demo',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tag',
          fields: [
            defineField({type: 'string', name: 'label'}),
            defineField({type: 'string', name: 'value'}),
          ],
        }),
      ],
    }),
  ],
})

export type SanityTypedDemoValues = InferSchemaValues<{
  schema: {types: [typeof typedDemoDoc]}
}>

export const sanityTypedTypesExample: ThirdPartyExample = {
  name: '@sanity-typed/types',
  config: {
    plugins: [],
    schema: {
      types: [castFromTyped(typedDemoDoc)],
    },
  },
}
