import type {ComponentType} from 'react'
// Imported the v6 way on purpose: `@sanity/vite-plugin-moved-exports` replaces them with stand-ins
import {
  DocumentStatusIndicator as RemovedIndicator,
  useColorScheme as removedUseColorScheme,
  useSource as removedUseSource,
} from 'sanity'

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
const DocumentStatusIndicator: ComponentType<DocumentStatusProps> = RemovedIndicator
// oxlint-disable-next-line no-deprecated -- the v6 import the plugin bridges is what this tool exercises
const useSource: () => {name: string} = removedUseSource
// oxlint-disable-next-line no-deprecated -- the v6 import the plugin bridges is what this tool exercises
const useColorScheme: () => {scheme: string; setScheme: unknown} = removedUseColorScheme

function stub(_id: string): DocumentStub {
  return {_id, _rev: 'rev', _createdAt: '2026-01-01T00:00:00Z', _updatedAt: '2026-01-02T00:00:00Z'}
}

export default function StandInTool() {
  const {name} = useSource()
  const {scheme, setScheme} = useColorScheme()
  return (
    <>
      <output data-testid="moved-exports-hooks">
        {[name, scheme, typeof setScheme === 'function' ? 'settable' : String(setScheme)].join(' ')}
      </output>
      <div data-testid="moved-exports-document-status">
        <DocumentStatusIndicator
          draft={stub('drafts.moved-exports')}
          published={stub('moved-exports')}
          versions={{rMovedExports: stub('versions.rMovedExports.moved-exports')}}
        />
      </div>
    </>
  )
}
