import {Card, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import type {DiffProps, ObjectDiff} from 'sanity'

import type {GeopointInputProps} from './input/GeopointInput'
import type {GeopointRadiusInputProps} from './input/GeopointRadiusInput'

const GeopointDiffImplementation = lazy(() => import('./diff/GeopointDiff.lazy'))
const GeopointInputImplementation = lazy(() => import('./input/GeopointInput.lazy'))
const GeopointRadiusInputImplementation = lazy(() => import('./input/GeopointRadiusInput.lazy'))

const fallback = (
  <Card border padding={4} radius={2}>
    <Flex justify="center">
      <Spinner muted />
    </Flex>
  </Card>
)

export function GeopointDiff(props: DiffProps<ObjectDiff>) {
  return (
    <Suspense fallback={fallback}>
      <GeopointDiffImplementation {...props} />
    </Suspense>
  )
}

export function GeopointInput(props: GeopointInputProps) {
  return (
    <Suspense fallback={fallback}>
      <GeopointInputImplementation {...props} />
    </Suspense>
  )
}

export function GeopointRadiusInput(props: GeopointRadiusInputProps) {
  return (
    <Suspense fallback={fallback}>
      <GeopointRadiusInputImplementation {...props} />
    </Suspense>
  )
}
