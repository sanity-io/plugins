const PREFIX = 'virtual:temporary-studio-v7-compat/'

interface StandIn {
  from: string
  name: string
  id: string
  /** What the summary says the stand-in does instead. */
  description: string
  code: string
}

/**
 * Exports v7 removed that have a one-to-one public successor, served as virtual modules that adapt
 * it. One only applies when the installed `sanity` lists its export as removed.
 */
const STAND_INS: StandIn[] = [
  {
    from: 'sanity',
    name: 'useSource',
    id: `${PREFIX}use-source`,
    description: 'returns `useWorkspace()`: each v7 workspace is a single source',
    code: `export {useWorkspace as useSource} from 'sanity'
`,
  },
  {
    from: 'sanity',
    name: 'useColorScheme',
    id: `${PREFIX}use-color-scheme`,
    description:
      'returns `{scheme: useColorSchemeValue(), setScheme: false}`: v7 has no public way to change the scheme',
    code: `import {useMemo} from 'react'
import {useColorSchemeValue} from 'sanity'

// \`setScheme: false\` is how v6 said the scheme could not be changed
export function useColorScheme() {
  const scheme = useColorSchemeValue()
  return useMemo(() => ({scheme, setScheme: false}), [scheme])
}
`,
  },
]

export function findStandIn(from: string, name: string): StandIn | undefined {
  return STAND_INS.find((standIn) => standIn.from === from && standIn.name === name)
}

export function isStandIn(specifier: string): boolean {
  return specifier.startsWith(PREFIX)
}

export function standInById(id: string): StandIn | undefined {
  return STAND_INS.find((standIn) => standIn.id === id)
}
