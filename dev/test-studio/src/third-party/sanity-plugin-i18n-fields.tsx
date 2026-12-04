import {defineField, defineType} from 'sanity'

import {I18nFields} from '../../../../third-party/sanity-plugin-i18n-fields/src'
import type {ThirdPartyExample} from './types'

export const i18nFieldsExample: ThirdPartyExample = {
  name: 'sanity-plugin-i18n-fields',
  config: {
    plugins: [
      I18nFields({
        ui: {position: 'bottom'},
        locales: [
          {code: 'en', label: '🇬🇧', title: 'English', default: true},
          {code: 'it', label: '🇮🇹', title: 'Italian'},
          {code: 'es', label: '🇪🇸', title: 'Spanish'},
        ],
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'i18nFieldsDemo',
          title: 'i18n fields demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'i18n.string'}),
            defineField({
              name: 'summary',
              title: 'Summary (dropdown)',
              type: 'i18n.text',
              options: {ui: {type: 'dropdown'}},
            }),
          ],
        }),
      ],
    },
  },
}
