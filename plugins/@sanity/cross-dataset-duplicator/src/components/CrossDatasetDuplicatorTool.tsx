import type {SanityDocument, Tool} from 'sanity'

import CrossDatasetDuplicator from './CrossDatasetDuplicator'
import {DeprecationNotice} from './DeprecationNotice'

export type MultiToolConfig = {
  docs: SanityDocument[]
}

type CrossDatasetDuplicatorProps = {
  tool: Tool<MultiToolConfig>
}

export function CrossDatasetDuplicatorTool(props: CrossDatasetDuplicatorProps) {
  const {docs = []} = props.tool.options ?? {}

  return (
    <>
      <DeprecationNotice />
      <CrossDatasetDuplicator mode="tool" docs={docs} />
    </>
  )
}
