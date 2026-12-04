import type {ESTree} from 'vite'

/** Studio config options v7 moved or removed that the config bridge handles, by what the summary says. */
export type ConfigOption =
  | 'reactActivityMode'
  | 'scheduledPublishingDisabled'
  | 'scheduledPublishing'

function keyOf(property: ESTree.ObjectProperty): string | undefined {
  const {key} = property
  if (key.type === 'Identifier') return key.name
  if (key.type === 'Literal' && typeof key.value === 'string') return key.value
  return undefined
}

function propertiesOf(node: ESTree.Expression | ESTree.AssignmentPattern | ESTree.ObjectPattern) {
  return node.type === 'ObjectExpression'
    ? node.properties.filter((property) => property.type === 'Property')
    : []
}

function isObjectProperty(node: unknown): node is ESTree.ObjectProperty {
  return (
    typeof node === 'object' &&
    node !== null &&
    'type' in node &&
    node.type === 'Property' &&
    'key' in node &&
    'value' in node
  )
}

/**
 * Finds the options in object literals that the config bridge changes or reports, so the build
 * summary can name them. The bridge itself runs when the config is evaluated.
 */
export function findConfigOptions(program: ESTree.Program): ConfigOption[] {
  const found = new Set<ConfigOption>()
  const visit = (node: unknown): void => {
    if (Array.isArray(node)) {
      for (const child of node) visit(child)
      return
    }
    if (typeof node !== 'object' || node === null) return
    if (isObjectProperty(node)) {
      const key = keyOf(node)
      const properties = propertiesOf(node.value)
      if (
        key === 'beta' &&
        properties.some((property) => keyOf(property) === 'reactActivityMode')
      ) {
        found.add('reactActivityMode')
      }
      if (key === 'scheduledPublishing') {
        const disabled = properties.some(
          (property) =>
            keyOf(property) === 'enabled' &&
            property.value.type === 'Literal' &&
            property.value.value === false,
        )
        found.add(disabled ? 'scheduledPublishingDisabled' : 'scheduledPublishing')
      }
    }
    for (const value of Object.values(node)) {
      if (typeof value === 'object') visit(value)
    }
  }
  visit(program.body)
  return [...found]
}
