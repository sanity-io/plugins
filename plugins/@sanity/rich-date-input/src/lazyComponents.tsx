import {Card, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import type {ObjectInputProps} from 'sanity'

const RichDateInputImplementation = lazy(() => import('./components/RichDateInput.lazy'))

export function RichDateInput(props: ObjectInputProps) {
  return (
    <Suspense
      fallback={
        <Card border padding={3} radius={2}>
          <Flex justify="center">
            <Spinner muted />
          </Flex>
        </Card>
      }
    >
      <RichDateInputImplementation {...props} />
    </Suspense>
  )
}
