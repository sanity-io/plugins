import type {WorkspaceOptions} from 'sanity'

/** One imported third-party plugin, shown in a workspace of its own at `/third-party-<slug>` */
export interface ThirdPartyExample {
  /** The plugin's npm name, as listed in `dev/third-party-harness/plugins.json` */
  name: string
  config: Omit<WorkspaceOptions, 'projectId' | 'dataset' | 'basePath' | 'name' | 'title'>
}
