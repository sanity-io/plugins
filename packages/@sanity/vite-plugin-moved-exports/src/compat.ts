const PREFIX = 'virtual:sanity-moved-exports/'
const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

interface StandIn {
  from: string
  name: string
  id: string
  /** What the summary says the stand-in does instead. */
  description: string
  /** What the error tells the studio to use instead, when its own code imports the removed export. */
  replacement: string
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
    replacement: "`useWorkspace` from 'sanity', since each v7 workspace is a single source",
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
    replacement:
      "`useColorSchemeValue` from 'sanity', which returns the scheme; v7 has no public way to change it",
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
    replacement: `\`DocumentVersionsStatusIndicator\` from '${LAZY}', which takes every version of the document in one \`documentVersions\` array`,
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
  return STAND_INS.find(({id}) => id === specifier)?.code
}

export function findStandIn(specifier: string): StandIn | undefined {
  return STAND_INS.find(({id}) => id === specifier)
}
