import { definePlugin } from 'sanity'
import { route } from 'sanity/router'

import { default as deployIcon } from './deploy-icon'
import {VercelDeployBoundary} from './vercel-deploy-boundary'

import type { VercelDeployConfig } from './types'

export const vercelDeployTool = definePlugin<VercelDeployConfig | void>(
  (options) => {
    const { name, title, icon, ...config } = options || {}

    const router = route.create('/*')

    return {
      name: 'sanity-plugin-vercel-deploy',
      tools: [
        {
          name: name || 'vercel-deploy',
          title: title || 'Deploy',
          icon: icon || deployIcon,
          component: VercelDeployBoundary,
          options: config,
          router,
        },
      ],
    }
  },
)
