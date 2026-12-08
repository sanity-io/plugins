import {createElement} from 'react'
// Imported the v6 way on purpose: `@sanity/vite-plugin-moved-exports` replaces it with its stand-in
import {DocumentStatusIndicator} from 'sanity'

function stub(_id) {
  return {_id, _rev: 'rev', _createdAt: '2026-01-01T00:00:00Z', _updatedAt: '2026-01-02T00:00:00Z'}
}

export default function StandInTool() {
  return createElement(
    'div',
    {'data-testid': 'moved-exports-document-status'},
    createElement(DocumentStatusIndicator, {
      draft: stub('drafts.moved-exports'),
      published: stub('moved-exports'),
      versions: {rMovedExports: stub('versions.rMovedExports.moved-exports')},
    }),
  )
}
