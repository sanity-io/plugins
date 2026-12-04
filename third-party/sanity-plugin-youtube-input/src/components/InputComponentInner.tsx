import {Box, Stack} from '@sanity/ui'
import {set, unset} from 'sanity'
import {ActionsMenu} from './ActionsMenu'
import type {YoutubeInputProps} from './InputComponent'
import {VideoPreview} from './VideoPreview'
import {VideoSearch} from './VideoSearch'
import {YoutubeVideoData} from '../utils'

type Props = YoutubeInputProps & {apiKey: string}

export function YoutubeInputComponentInner(props: Props) {
  function reset() {
    props.onChange(unset())
  }

  function patchData(data: YoutubeVideoData) {
    props.onChange(set(data))
  }

  return (
    <Stack space={3}>
      {!props.value?.id && <VideoSearch apiKey={props.apiKey} onSubmit={patchData} />}
      {!!props.value?.id && (
        <Box style={{position: 'relative'}}>
          <VideoPreview id={props.value.id} title={props.value.title} />
          <ActionsMenu
            onReset={reset}
            apiKey={props.apiKey}
            onReplace={patchData}
            details={props.value}
          />
        </Box>
      )}
    </Stack>
  )
}
