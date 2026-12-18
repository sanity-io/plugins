import {Card, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import type {ArrayOfObjectsInputProps} from 'sanity'

// Reaches Studio form internals, which stay out of what a studio loads up front.
const InternationalizedArrayImplementation = lazy(() => import('./InternationalizedArray'))

export function InternationalizedArray(props: ArrayOfObjectsInputProps) {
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
      <InternationalizedArrayImplementation {...props} />
    </Suspense>
  )
}
