import {Card, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import type {ArrayOfObjectsInputProps} from 'sanity'

import type {HotspotItem} from './ImageHotspotArray'
import type {ImageHotspotOptions} from './plugin'

const ImageHotspotArrayImplementation = lazy(() => import('./ImageHotspotArray.lazy'))

export function ImageHotspotArray(
  props: ArrayOfObjectsInputProps<HotspotItem> & {imageHotspotOptions: ImageHotspotOptions},
) {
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
      <ImageHotspotArrayImplementation {...props} />
    </Suspense>
  )
}
