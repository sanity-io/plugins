import {useEffect, useRef, useState} from 'react'
import videojs from 'video.js'

interface VideoPlayerProps {
  controls?: boolean
  poster?: string
  sources: {src: string; type?: string}[]
}

export default function VideoPlayer(props: VideoPlayerProps): React.JSX.Element {
  const videoNode = useRef<HTMLVideoElement>(null)
  const [player, setPlayer] = useState<ReturnType<typeof videojs>>()

  useEffect(() => {
    if (videoNode.current) {
      setPlayer(videojs(videoNode.current, props))
    }
    return () => player?.dispose()
  }, [videoNode, player, props])

  return (
    <div>
      <link href="https://vjs.zencdn.net/8.24.2/video-js.css" rel="stylesheet" />
      <div data-vjs-player style={{marginBottom: '16px'}}>
        {/* oxlint-disable-next-line media-has-caption */}
        <video className="video-js vjs-16-9 vjs-big-play-centered" ref={videoNode} />
      </div>
    </div>
  )
}
