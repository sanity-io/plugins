import {Card, Flex, Spinner, Text} from '@sanity/ui'
import {lazy, Suspense} from 'react'

const LazyAnimatedThumbnailsInput = lazy(() => import('./input.lazy'))

export function AnimatedThumbnailsInputBoundary(props) {
  return (
    <Suspense
      fallback={
        <Card padding={3} tone="caution" radius={2}>
          <Flex align="center" gap={3}>
            <Spinner />
            <Text size={1} weight="medium">
              Loading…
            </Text>
          </Flex>
        </Card>
      }
    >
      <LazyAnimatedThumbnailsInput {...props} />
    </Suspense>
  )
}
