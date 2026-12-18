import {createImageUrlBuilder} from '@sanity/image-url'
import {useMemo} from 'react'
import {type ImageUrlBuilder, useClient, type Workspace} from 'sanity'

export function useImageUrlBuilder(
  clientOptions: Parameters<Workspace['getClient']>[0],
): ImageUrlBuilder | null {
  const client = useClient(clientOptions)
  const builder = useMemo(() => createImageUrlBuilder(client), [client])

  return builder
}
