import {styled} from 'styled-components'

import {AudioIcon} from './icons/Audio'

const ArtworkRoot = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;

  svg {
    width: auto;
    height: 45%;
  }
`

/**
 * Audio file icon centered in its container, standing in for a poster on audio cards.
 *
 * Kept apart from `PreviewSkin` so the Videos tool can show it on the thumbnails without
 * loading Video.js before playback starts.
 */
export function AudioArtwork() {
  return (
    <ArtworkRoot>
      <AudioIcon aria-hidden />
    </ArtworkRoot>
  )
}
