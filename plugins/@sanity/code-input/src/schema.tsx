import {CodeBlockIcon} from '@sanity/icons/CodeBlock'
import {Card, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import {defineType, type ObjectDefinition} from 'sanity'

import type {CodeInputProps} from './CodeInput'
import {getMedia} from './getMedia'
import {PreviewCode} from './PreviewCode'
import type {CodeOptions} from './types'

const CodeInputImplementation = lazy(() => import('./CodeInput.lazy'))

function CodeInput(props: CodeInputProps) {
  return (
    <Suspense
      fallback={
        <Card border padding={4} radius={2}>
          <Flex justify="center">
            <Spinner muted />
          </Flex>
        </Card>
      }
    >
      <CodeInputImplementation {...props} />
    </Suspense>
  )
}

/**
 * @public
 */
export const codeTypeName = 'code'

/**
 * @public
 */
export interface CodeDefinition extends Omit<ObjectDefinition, 'type' | 'fields' | 'options'> {
  type: typeof codeTypeName
  options?: CodeOptions
}

declare module 'sanity' {
  // makes type: 'code' narrow correctly when using defineType/defineField/defineArrayMember
  export interface IntrinsicDefinitions {
    code: CodeDefinition
  }
}

/**
 * @public
 */
export const codeSchema = defineType({
  name: 'code',
  type: 'object',
  title: 'Code',
  components: {input: CodeInput, preview: PreviewCode},
  icon: CodeBlockIcon,
  fields: [
    {
      name: 'language',
      title: 'Language',
      type: 'string',
    },
    {
      name: 'filename',
      title: 'Filename',
      type: 'string',
    },
    {
      title: 'Code',
      name: 'code',
      type: 'text',
    },
    {
      title: 'Highlighted lines',
      name: 'highlightedLines',
      type: 'array',
      of: [
        {
          type: 'number',
          title: 'Highlighted line',
        },
      ],
    },
  ],
  preview: {
    select: {
      language: 'language',
      code: 'code',
      filename: 'filename',
      highlightedLines: 'highlightedLines',
    },
    prepare: (value: {
      language?: string
      code?: string
      filename?: string
      highlightedLines?: number[]
    }) => {
      return {
        title: value.filename || (value.language || 'unknown').toUpperCase(),
        media: getMedia(value?.language),
        selection: value,
      }
    },
  },
})
