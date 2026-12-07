import {defineField, defineType} from 'sanity'

import {aiInput} from '../../../../third-party/sanity-plugin-ai-input/src'
import type {ThirdPartyExample} from './types'

// Needs an OpenAI API key to generate copy; placeholder used here (not exercised).
export const aiInputExample: ThirdPartyExample = {
  name: 'sanity-plugin-ai-input',
  config: {
    plugins: [
      aiInput({
        apiKey: 'placeholder-needs-a-key-not-exercised',
        prompt: 'Write a short summary for:',
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'aiInputDemo',
          title: 'AI Input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'summary',
              title: 'Summary',
              type: 'aiInput',
              options: {
                prompt: 'Write a short summary for:',
                reference: 'title',
              },
            }),
          ],
        }),
      ],
    },
  },
}
