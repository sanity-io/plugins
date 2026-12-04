import {Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'

const LazyVimeoSyncView = lazy(() => import('./VimeoSync.lazy'))

export function VimeoSyncBoundary(props) {
  return (
    <Suspense
      fallback={
        <Flex align="center" justify="center" padding={5}>
          <Spinner />
        </Flex>
      }
    >
      <LazyVimeoSyncView {...props} />
    </Suspense>
  )
}
