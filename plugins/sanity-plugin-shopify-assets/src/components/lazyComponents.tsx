import {Flex, Spinner} from '@sanity/ui'
import {type ComponentProps, lazy, Suspense} from 'react'

// Reaches Studio diff internals, which stay out of what a studio loads up front.
const AssetDiffImplementation = lazy(() => import('./AssetDiff'))

export function AssetDiff(props: ComponentProps<typeof AssetDiffImplementation>) {
  return (
    <Suspense
      fallback={
        <Flex justify="center" padding={3}>
          <Spinner muted />
        </Flex>
      }
    >
      <AssetDiffImplementation {...props} />
    </Suspense>
  )
}

// Imports react-photo-album's stylesheet, which plain Node ESM can't load from the entry.
const ShopifyAssetPickerImplementation = lazy(() => import('./ShopifyAssetPicker'))

export function ShopifyAssetPicker(props: ComponentProps<typeof ShopifyAssetPickerImplementation>) {
  return (
    <Suspense fallback={null}>
      <ShopifyAssetPickerImplementation {...props} />
    </Suspense>
  )
}
