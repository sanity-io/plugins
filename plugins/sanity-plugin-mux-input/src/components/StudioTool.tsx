import {Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import type {Tool} from 'sanity'

import {MuxApiHostProvider} from '../context/MuxApiHostContext'
import type {PluginConfig} from '../util/types'
import ToolIcon from './icons/ToolIcon'

// Reaches Studio form internals, which stay out of what a studio loads up front.
const VideosBrowser = lazy(() => import('./VideosBrowser'))

const StudioTool: React.FC<PluginConfig> = (config) => {
  return (
    <MuxApiHostProvider muxApiHost={config.muxApiHost}>
      <Suspense
        fallback={
          <Flex align="center" justify="center" height="fill">
            <Spinner muted />
          </Flex>
        }
      >
        <VideosBrowser config={config} />
      </Suspense>
    </MuxApiHostProvider>
  )
}

export const DEFAULT_TOOL_CONFIG = {
  icon: ToolIcon,
  title: 'Videos',
}

export default function createStudioTool(config: PluginConfig): Tool {
  const toolConfig = typeof config.tool === 'object' ? config.tool : DEFAULT_TOOL_CONFIG
  return {
    name: 'mux',
    icon: toolConfig.icon || DEFAULT_TOOL_CONFIG.icon,
    title: toolConfig.title || DEFAULT_TOOL_CONFIG.title,
    component: (props: any) => <StudioTool {...config} {...props} />,
  }
}
