import {useSecrets} from '@sanity/studio-secrets'
import {DiffFromTo} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import type {CloudinaryAsset} from '../types'
import {assetUrl, videoPreviewSources} from '../utils'
import {namespace, type Secrets} from './SecretsConfigView'
import VideoPlayer from './VideoPlayer'
import {useVideoPreviewOptions} from './VideoPreviewOptions'

type Props = {
  value: CloudinaryAsset | undefined
}

const CloudinaryDiffPreview = ({value}: Props) => {
  const {secrets} = useSecrets<Secrets>(namespace)
  const cloudName = secrets?.cloudName
  const videoPreview = useVideoPreviewOptions()

  if (!value) {
    return null
  }

  const url = assetUrl(value, cloudName)

  if (value.resource_type === 'video' && url) {
    return (
      <section
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >
        <VideoPlayer
          {...videoPreviewSources(value, url, videoPreview)}
          preload={videoPreview.preload}
          kind="diff"
        />
      </section>
    )
  }

  return <img alt="preview" src={url} style={{maxWidth: '100%', height: 'auto'}} />
}

type DiffProps = {
  diff: any
  schemaType: any
}

const AssetDiff = ({diff, schemaType}: DiffProps) => {
  return <DiffFromTo diff={diff} schemaType={schemaType} previewComponent={CloudinaryDiffPreview} />
}

export default AssetDiff
