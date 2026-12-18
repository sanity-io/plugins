import type {VerifyPackageConfig} from './verify-common'

export interface SanityPlugin {
  /** The Studio majors the plugin supports, a key of `studioTargets`. */
  studio?: string
  verifyPackage?: VerifyPackageConfig
}

export interface PackageJson {
  name?: string
  version?: string
  description?: string
  author?: string
  license?: string
  type?: string
  source?: string
  exports?: {
    [index: string]: Record<string, string> | string | undefined
  }
  main?: string
  module?: string
  types?: string
  browser?: string
  files?: string[]
  scripts?: Record<string, string>
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  devDependencies?: Record<string, string>
  sanityPlugin?: SanityPlugin
  engines?: {
    node?: string
  }
  keywords?: string[]
  repository?: {url?: string}

  [index: string]: unknown
}
