import type {WorkspaceOptions} from 'sanity'
import {structureTool} from 'sanity/structure'

import {batchA} from './batch-a'
import {batchB} from './batch-b'
import {batchC} from './batch-c'
import {batchD} from './batch-d'

const slugOf = (name: string) => name.replace(/^@/, '').replace('/', '-')

/** SAPP-5002 rehearsal: every migrated third-party plugin, one workspace each */
export function thirdPartyWorkspaces(
  base: Pick<WorkspaceOptions, 'projectId' | 'dataset'>,
): WorkspaceOptions[] {
  const workspaces: WorkspaceOptions[] = []
  for (const {name, config} of [...batchA, ...batchB, ...batchC, ...batchD]) {
    workspaces.push({
      ...base,
      ...config,
      name: `third-party-${slugOf(name)}`,
      title: `third party: ${name}`,
      basePath: `/third-party-${slugOf(name)}`,
      plugins: [structureTool(), ...(config.plugins ?? [])],
    })
  }
  return workspaces
}
