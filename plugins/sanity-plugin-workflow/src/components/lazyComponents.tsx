import {Card, Flex, Spinner} from '@sanity/ui'
import {type ComponentProps, lazy, Suspense} from 'react'
import type {StringInputProps} from 'sanity'

// Both reach Studio preview and validation internals, which stay out of what a studio loads up
// front.
const WorkflowToolImplementation = lazy(() => import('./WorkflowTool'))
const FieldImplementation = lazy(() => import('./DocumentCard/Field'))

export function WorkflowTool(props: ComponentProps<typeof WorkflowToolImplementation>) {
  return (
    <Suspense
      fallback={
        <Flex align="center" justify="center" height="fill">
          <Spinner muted />
        </Flex>
      }
    >
      <WorkflowToolImplementation {...props} />
    </Suspense>
  )
}

export function Field(props: StringInputProps) {
  return (
    <Suspense
      fallback={
        <Card border padding={3} radius={2}>
          <Flex justify="center">
            <Spinner muted />
          </Flex>
        </Card>
      }
    >
      <FieldImplementation {...props} />
    </Suspense>
  )
}
