import {ThemeProvider} from '@sanity/ui'
import {buildTheme} from '@sanity/ui/theme'
import type {ReactNode} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {expect, test, vi} from 'vitest'

import {CrossDatasetDuplicatorAction} from './CrossDatasetDuplicatorAction'
import {CrossDatasetDuplicatorTool} from './CrossDatasetDuplicatorTool'

vi.mock('./CrossDatasetDuplicator', () => ({default: () => <div>duplicator</div>}))

const theme = buildTheme()

function renderMarkup(children: ReactNode) {
  return renderToStaticMarkup(<ThemeProvider theme={theme}>{children}</ThemeProvider>)
}

test.each([
  [
    'tool',
    <CrossDatasetDuplicatorTool
      key="tool"
      tool={{name: 'duplicator', title: 'Duplicator', component: () => null}}
    />,
  ],
  ['action', <CrossDatasetDuplicatorAction key="action" docs={[]} />],
])('the %s shows the deprecation notice and still renders the duplicator', (_name, element) => {
  const markup = renderMarkup(element)

  expect(markup).toContain('This plugin is deprecated')
  expect(markup).toContain('README.md#migrating-from-this-plugin')
  expect(markup).toContain('duplicator</div>')
})
