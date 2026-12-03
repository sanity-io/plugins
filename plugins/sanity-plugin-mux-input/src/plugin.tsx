import {Card, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'

import VideoThumbnail from './components/VideoThumbnail'
import {MuxApiHostProvider} from './context/MuxApiHostContext'
import type {MuxInputProps, PluginConfig, VideoAssetDocument} from './util/types'

// Reaches Studio form internals, which stay out of what a studio loads up front.
const Input = lazy(() => import('./components/Input'))

export function muxVideoCustomRendering(config: PluginConfig) {
  return {
    components: {
      input: (props: MuxInputProps) => (
        <MuxApiHostProvider muxApiHost={config.muxApiHost}>
          <Suspense
            fallback={
              <Card border padding={4} radius={2}>
                <Flex justify="center">
                  <Spinner muted />
                </Flex>
              </Card>
            }
          >
            <Input config={{...config, ...props.schemaType.options}} {...props} />
          </Suspense>
        </MuxApiHostProvider>
      ),
    },
    preview: {
      select: {
        filename: 'asset.filename',
        playbackId: 'asset.playbackId',
        status: 'asset.status',
        assetId: 'asset.assetId',
        thumbTime: 'asset.thumbTime',
        data: 'asset.data',
      },
      prepare: (asset: Partial<VideoAssetDocument>) => {
        const {filename, playbackId, status} = asset
        return {
          title: filename || playbackId || '',
          subtitle: status ? `status: ${status}` : null,
          media: asset.playbackId ? <VideoThumbnail asset={asset} width={64} /> : null,
        }
      },
    },
  }
}
