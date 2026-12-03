import {ThemeProvider} from '@sanity/ui'
import {buildTheme} from '@sanity/ui/theme'
import {act, cleanup, render, screen} from '@testing-library/react'
import type {ReactNode} from 'react'
import type {UpsellDataResult} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
import {afterEach, describe, expect, test, vi} from 'vitest'

import {UpsellPanel} from './UpsellPanel'

vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver', () => ({
  LoadingBlock: () => <div data-testid="loading" />,
}))

vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy', () => ({
  UpsellDescriptionSerializer: () => null,
}))

const theme = buildTheme()

function settled<T>(value: T) {
  return Object.assign(Promise.resolve(value), {status: 'fulfilled' as const, value})
}

const UPSELL_DATA: NonNullable<UpsellDataResult['upsellData']> = {
  _createdAt: '2026-12-01T00:00:00Z',
  _id: 'upsell',
  _rev: 'rev',
  _type: 'upsell',
  _updatedAt: '2026-12-01T00:00:00Z',
  id: 'upsell',
  image: null,
  descriptionText: [],
  ctaButton: {text: 'Upgrade', url: 'https://www.sanity.io/pricing'},
  secondaryButton: {text: 'Learn more', url: 'https://www.sanity.io/docs'},
}

function wrapper(children: ReactNode) {
  return <div data-testid="wrapper">{children}</div>
}

async function renderPanel(result: UpsellDataResult) {
  const upsell = {
    upsellDataPromise: settled(result),
    requestUpsellData: vi.fn(),
    telemetryLogs: {panelPrimaryClicked: vi.fn(), panelSecondaryClicked: vi.fn()},
  }
  await act(async () => {
    render(
      <ThemeProvider theme={theme}>
        <UpsellPanel upsell={upsell} wrapper={wrapper} />
      </ThemeProvider>,
    )
  })
  return upsell
}

describe('UpsellPanel', () => {
  afterEach(cleanup)

  test('wraps the card when there is content', async () => {
    const upsell = await renderPanel({upsellData: UPSELL_DATA, hasError: false})

    expect(upsell.requestUpsellData).toHaveBeenCalled()
    expect(screen.getByTestId('wrapper').textContent).toContain('Upgrade')
  })

  test('renders no wrapper when the request failed', async () => {
    await renderPanel({upsellData: null, hasError: true})

    expect(screen.queryByTestId('wrapper')).toBeNull()
    expect(screen.queryByTestId('loading')).toBeNull()
  })

  test('renders no wrapper when the request returned no content', async () => {
    await renderPanel({upsellData: null, hasError: false})

    expect(screen.queryByTestId('wrapper')).toBeNull()
  })
})
