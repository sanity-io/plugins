import {Box, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'

import type {DuplicatorProps} from './Duplicator'

// Reaches Studio preview internals, which stay out of what a studio loads up front.
const DuplicatorImplementation = lazy(() => import('./Duplicator'))

export function Duplicator(props: DuplicatorProps) {
  return (
    <Suspense
      fallback={
        <Flex justify="center" align="center">
          <Box padding={5}>
            <Spinner />
          </Box>
        </Flex>
      }
    >
      <DuplicatorImplementation {...props} />
    </Suspense>
  )
}
