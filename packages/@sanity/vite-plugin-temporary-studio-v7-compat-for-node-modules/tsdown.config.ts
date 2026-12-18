import {defineConfig} from '@sanity/tsdown-config'
import type {UserConfig} from 'tsdown'

const config: UserConfig = {
  ...(await defineConfig({platform: 'node'})),
  fixedExtension: false,
}

export default config
