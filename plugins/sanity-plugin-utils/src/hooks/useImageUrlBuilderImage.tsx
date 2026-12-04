import type {SanityImageSource} from '@sanity/image-url'
import {useMemo} from 'react'
import type {ImageUrlBuilder, Workspace} from 'sanity'

import {useImageUrlBuilder} from './useImageUrlBuilder'

export function useImageUrlBuilderImage(
  source: SanityImageSource,
  clientOptions: Parameters<Workspace['getClient']>[0],
): ImageUrlBuilder | null {
  const builder = useImageUrlBuilder(clientOptions)
  const image = useMemo(() => (source && builder ? builder.image(source) : null), [builder, source])

  return image
}
