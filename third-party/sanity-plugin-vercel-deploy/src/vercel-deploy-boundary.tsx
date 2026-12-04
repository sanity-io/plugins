import {Box, Flex, Spinner, Text} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import type {Tool} from 'sanity'

import type {VercelDeployConfig} from './types'

const LazyVercelDeploy = lazy(() => import('./vercel-deploy.lazy'))

export function VercelDeployBoundary(props: {tool: Tool<VercelDeployConfig>}) {
  return (
    <Suspense
      fallback={
        <Flex align="center" justify="center" padding={5} gap={3}>
          <Spinner />
          <Box>
            <Text muted size={1}>
              Loading Vercel Deploy…
            </Text>
          </Box>
        </Flex>
      }
    >
      <LazyVercelDeploy {...props} />
    </Suspense>
  )
}
