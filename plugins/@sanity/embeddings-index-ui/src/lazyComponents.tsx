import {Card, Flex, Spinner} from '@sanity/ui'
import {type ComponentProps, lazy, Suspense} from 'react'

const EmbeddingsIndexToolImplementation = lazy(
  () => import('./embeddingsIndexDashboard/EmbeddingsIndexTool.lazy'),
)
const SemanticSearchReferenceInputImplementation = lazy(
  () => import('./referenceInput/SemanticSearchReferenceInput.lazy'),
)

export function EmbeddingsIndexTool() {
  return (
    <Suspense
      fallback={
        <Flex align="center" justify="center" height="fill">
          <Spinner muted />
        </Flex>
      }
    >
      <EmbeddingsIndexToolImplementation />
    </Suspense>
  )
}

export function SemanticSearchReferenceInput(
  props: ComponentProps<typeof SemanticSearchReferenceInputImplementation>,
) {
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
      <SemanticSearchReferenceInputImplementation {...props} />
    </Suspense>
  )
}
