import {Flex, Spinner} from '@sanity/ui'
import {type ComponentProps, lazy, Suspense} from 'react'

const BynderDiffImplementation = lazy(() => import('./BynderDiff.lazy'))

export function BynderDiff(props: ComponentProps<typeof BynderDiffImplementation>) {
  return (
    <Suspense
      fallback={
        <Flex justify="center" padding={3}>
          <Spinner muted />
        </Flex>
      }
    >
      <BynderDiffImplementation {...props} />
    </Suspense>
  )
}
