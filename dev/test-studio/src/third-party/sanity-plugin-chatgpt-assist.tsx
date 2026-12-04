import {defineArrayMember, defineField, defineType} from 'sanity'

import {chatGPTAssist} from '../../../../third-party/sanity-plugin-chatgpt-assist/src'
import type {ThirdPartyExample} from './types'

// Needs an OpenAI API key to generate text; placeholder used here (not exercised).
export const chatgptAssistExample: ThirdPartyExample = {
  name: 'sanity-plugin-chatgpt-assist',
  config: {
    plugins: [
      chatGPTAssist({
        apiKey: 'placeholder-needs-a-key-not-exercised',
        supportedFields: [
          {documentType: 'chatgptAssistDemo', fieldKey: 'body.chatgptBlockContent'},
        ],
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'chatgptBlockContent',
          title: 'Block Content',
          type: 'array',
          of: [defineArrayMember({type: 'block'})],
        }),
        defineType({
          name: 'chatgptAssistDemo',
          title: 'ChatGPT Assist demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'body', type: 'chatgptBlockContent'}),
          ],
        }),
      ],
    },
  },
}
