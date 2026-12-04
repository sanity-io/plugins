import type {ConfigOption} from './configOptions'

const PREFIX = 'virtual:sanity-moved-exports/'
const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

interface StandIn {
  from: string
  name: string
  id: string
  /** What the summary says the stand-in does instead. */
  description: string
  /** Whether it imports an entry meant for lazily loaded code only. */
  lazy: boolean
  code: string
}

/** Exports v7 removed that have a public successor, served as virtual modules that adapt it. */
const STAND_INS: StandIn[] = [
  {
    from: 'sanity',
    name: 'useSource',
    id: `${PREFIX}use-source`,
    description: 'returns `useWorkspace()`: each v7 workspace is a single source',
    lazy: false,
    code: `export {useWorkspace as useSource} from 'sanity'
`,
  },
  {
    from: 'sanity',
    name: 'useColorScheme',
    id: `${PREFIX}use-color-scheme`,
    description:
      'returns `{scheme: useColorSchemeValue(), setScheme: false}`: v7 has no public way to change the scheme',
    lazy: false,
    code: `import {useMemo} from 'react'
import {useColorSchemeValue} from 'sanity'

// \`setScheme: false\` is how v6 said the scheme could not be changed
export function useColorScheme() {
  const scheme = useColorSchemeValue()
  return useMemo(() => ({scheme, setScheme: false}), [scheme])
}
`,
  },
  {
    from: 'sanity',
    name: 'DocumentStatusIndicator',
    id: `${PREFIX}document-status-indicator`,
    description: `renders \`DocumentVersionsStatusIndicator\` from \`${LAZY}\` with \`draft\`, \`published\` and \`versions\` as \`documentVersions\``,
    lazy: true,
    code: `import {createElement} from 'react'
import {DocumentVersionsStatusIndicator} from '${LAZY}'

// v6 passed plain document stubs; v7 reads the bundle a stub belongs to from \`_system\`
function withSystem(stub) {
  if (stub._system) return stub
  const [, bundleId] = /^(?:(drafts)|versions\\.([^.]+))\\./.exec(stub._id)?.filter(Boolean) ?? []
  return {...stub, _system: bundleId ? {bundleId} : {}}
}

export function DocumentStatusIndicator({draft, published, versions}) {
  const documentVersions = [draft, published, ...Object.values(versions ?? {})]
    .filter(Boolean)
    .map(withSystem)
  return createElement(DocumentVersionsStatusIndicator, {documentVersions})
}
`,
  },
]

export const CONFIG_BRIDGE = `${PREFIX}config`

/**
 * Wraps the studio config's default export, wherever the config is evaluated. It stays silent: the
 * build summary names the options it handles, so a deployed studio does not log about its build.
 */
const CONFIG_BRIDGE_CODE = `function bridgeWorkspace(workspace) {
  if (!workspace || typeof workspace !== 'object') return workspace
  const reactActivityMode = workspace.beta?.reactActivityMode
  if (reactActivityMode !== undefined && workspace.reactActivityMode === undefined) {
    workspace = {...workspace, reactActivityMode}
  }
  if (workspace.scheduledPublishing?.enabled === false) {
    const {scheduledPublishing, ...rest} = workspace
    workspace = rest
  }
  return workspace
}

export function bridgeConfig(config) {
  return Array.isArray(config) ? config.map(bridgeWorkspace) : bridgeWorkspace(config)
}
`

/** What the build summary says about each config option the bridge handles. */
export const CONFIG_OPTION_NOTES: Record<ConfigOption, string> = {
  reactActivityMode:
    '`beta.reactActivityMode` is passed on as `reactActivityMode`, where v7 reads it',
  scheduledPublishingDisabled:
    '`scheduledPublishing: {enabled: false}` is dropped: v7 has no built-in scheduled publishing to turn off',
  scheduledPublishing:
    '`scheduledPublishing` has no effect: Studio v7 no longer includes scheduled publishing. Add `scheduledPublishing()` from `@sanity/scheduled-publishing` to `plugins` to keep it',
}

/** Stand-ins by the entry and name they replace. */
export const standIns: ReadonlyMap<string, ReadonlyMap<string, string>> = new Map(
  [...new Set(STAND_INS.map(({from}) => from))].map((from) => [
    from,
    new Map(STAND_INS.filter((standIn) => standIn.from === from).map(({name, id}) => [name, id])),
  ]),
)

export function isCompatModule(specifier: string): boolean {
  return specifier.startsWith(PREFIX)
}

export function loadCompatModule(specifier: string): string | undefined {
  if (specifier === CONFIG_BRIDGE) return CONFIG_BRIDGE_CODE
  return STAND_INS.find(({id}) => id === specifier)?.code
}

export function findStandIn(specifier: string): StandIn | undefined {
  return STAND_INS.find(({id}) => id === specifier)
}
