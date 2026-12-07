import {defineField, defineType} from 'sanity'

import {sanityComputedField} from '../../../../third-party/sanity-plugin-computed-field/src'
import type {ThirdPartyExample} from './types'

export const computedFieldExample: ThirdPartyExample = {
  name: 'sanity-plugin-computed-field',
  config: {
    plugins: [sanityComputedField()],
    schema: {
      types: [
        defineType({
          name: 'computedFieldDemo',
          title: 'Computed field demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'charCount',
              title: 'Title length (computedNumber)',
              type: 'computedNumber',
              options: {
                documentQuerySelection: '"len": length(coalesce(title, ""))',
                reduceQueryResult: (result: {draft?: {len?: number}; published?: {len?: number}}) =>
                  result.draft?.len ?? result.published?.len ?? 0,
              },
            }),
            defineField({
              name: 'summary',
              title: 'Summary (computedString)',
              type: 'computedString',
              options: {
                documentQuerySelection: 'title',
                reduceQueryResult: (result: {
                  draft?: {title?: string}
                  published?: {title?: string}
                }) => result.draft?.title ?? result.published?.title ?? '',
              },
            }),
            defineField({
              name: 'notes',
              title: 'Notes (computedText)',
              type: 'computedText',
              options: {
                documentQuerySelection: 'title',
                reduceQueryResult: (result: {
                  draft?: {title?: string}
                  published?: {title?: string}
                }) => result.draft?.title ?? result.published?.title ?? '',
              },
            }),
            defineField({
              name: 'hasTitle',
              title: 'Has title (computedBoolean)',
              type: 'computedBoolean',
              options: {
                documentQuerySelection: 'title',
                reduceQueryResult: (result: {
                  draft?: {title?: string}
                  published?: {title?: string}
                }) => Boolean(result.draft?.title ?? result.published?.title),
              },
            }),
          ],
        }),
      ],
    },
  },
}
