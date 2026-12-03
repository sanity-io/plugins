import {Flex, Spinner} from '@sanity/ui'
import {type ComponentProps, lazy, Suspense} from 'react'

const AprimoDiffImplementation = lazy(() => import('./AprimoDiff.lazy'))

export function AprimoDiff(props: ComponentProps<typeof AprimoDiffImplementation>) {
  return (
    <Suspense
      fallback={
        <Flex justify="center" padding={3}>
          <Spinner muted />
        </Flex>
      }
    >
      <AprimoDiffImplementation {...props} />
    </Suspense>
  )
}
