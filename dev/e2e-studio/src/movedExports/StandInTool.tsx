import type {ComponentType} from 'react'
// Imported the v6 way on purpose: `@sanity/vite-plugin-moved-exports` replaces it with its stand-in
import {DocumentStatusIndicator as RemovedInV7} from 'sanity'

interface DocumentStub {
  _id: string
  _rev: string
  _createdAt: string
  _updatedAt: string
}

interface DocumentStatusProps {
  draft?: DocumentStub
  published?: DocumentStub
  versions?: Record<string, DocumentStub>
}

// oxlint-disable-next-line no-deprecated -- the v6 import the plugin bridges is what this tool exercises
const DocumentStatusIndicator: ComponentType<DocumentStatusProps> = RemovedInV7

function stub(_id: string): DocumentStub {
  return {_id, _rev: 'rev', _createdAt: '2026-01-01T00:00:00Z', _updatedAt: '2026-01-02T00:00:00Z'}
}

export default function StandInTool() {
  return (
    <div data-testid="moved-exports-document-status">
      <DocumentStatusIndicator
        draft={stub('drafts.moved-exports')}
        published={stub('moved-exports')}
        versions={{rMovedExports: stub('versions.rMovedExports.moved-exports')}}
      />
    </div>
  )
}
