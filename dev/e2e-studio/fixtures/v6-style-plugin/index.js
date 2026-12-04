import {createElement, Fragment} from 'react'
// Imported the v6 way on purpose: `@sanity/vite-plugin-moved-exports` replaces them with stand-ins
import {DocumentStatusIndicator, useColorScheme, useSource} from 'sanity'

function stub(_id) {
  return {_id, _rev: 'rev', _createdAt: '2026-01-01T00:00:00Z', _updatedAt: '2026-01-02T00:00:00Z'}
}

export default function StandInTool() {
  const {name} = useSource()
  const {scheme, setScheme} = useColorScheme()
  return createElement(
    Fragment,
    null,
    createElement(
      'output',
      {'data-testid': 'moved-exports-hooks'},
      [name, scheme, typeof setScheme === 'function' ? 'settable' : String(setScheme)].join(' '),
    ),
    createElement(
      'div',
      {'data-testid': 'moved-exports-document-status'},
      createElement(DocumentStatusIndicator, {
        draft: stub('drafts.moved-exports'),
        published: stub('moved-exports'),
        versions: {rMovedExports: stub('versions.rMovedExports.moved-exports')},
      }),
    ),
  )
}
