import {defineField, defineType} from 'sanity'

import {
  coreConcepts,
  onboardingTool,
} from '../../../../third-party/sanity-plugin-editor-onboarding/src'
import type {ThirdPartyExample} from './types'

export const editorOnboardingExample: ThirdPartyExample = {
  name: 'sanity-plugin-editor-onboarding',
  config: {
    plugins: [
      onboardingTool({
        tours: coreConcepts(),
        tool: true,
        fieldGuides: [
          {
            field: 'notes',
            documentType: 'editorOnboardingDemo',
            title: 'Editor notes',
            content: 'Use this field for editorial context that stays inside the Studio.',
          },
        ],
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'editorOnboardingDemo',
          title: 'Editor Onboarding demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'slug', type: 'slug', options: {source: 'title'}}),
            defineField({name: 'notes', type: 'text'}),
          ],
        }),
      ],
    },
  },
}
