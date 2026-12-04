import {Box, Flex, Spinner, Text} from '@sanity/ui'
import {lazy, Suspense} from 'react'

import type {TrashToolConfig} from './index'

const LazyTrashTool = lazy(() => import('./TrashTool.lazy'))

export function TrashToolBoundary(props: {tool: {options?: TrashToolConfig | null}}) {
  return (
    <Suspense
      fallback={
        <Flex align="center" justify="center" padding={6} gap={3}>
          <Spinner />
          <Box>
            <Text muted>Loading the trash…</Text>
          </Box>
        </Flex>
      }
    >
      <LazyTrashTool {...props} />
    </Suspense>
  )
}
