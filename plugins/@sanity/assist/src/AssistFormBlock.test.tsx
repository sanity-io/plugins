// @vitest-environment jsdom
/* oxlint-disable typescript-eslint/no-unsafe-type-assertion */
import {ThemeProvider} from '@sanity/ui'
import {buildTheme} from '@sanity/ui/theme'
import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react'
import {type ReactNode, useEffect} from 'react'
import type {BlockProps, PatchEvent} from 'sanity'
import {afterEach, beforeAll, describe, expect, test, vi} from 'vitest'

import {AssistFormBlock, loadAssistFormBlock} from './lazyComponents'

const mocks = vi.hoisted(() => ({onChange: vi.fn()}))

vi.mock('sanity', async (importOriginal) => {
  const actual = await importOriginal<typeof import('sanity')>()
  return {...actual, useFormCallbacks: () => ({onChange: mocks.onChange})}
})

vi.mock('./presence/useAssistPresence', () => ({useAssistPresence: () => []}))

const theme = buildTheme()

function BrokenBlock(): ReactNode {
  throw new Error('broken block')
}

function renderBlock(renderDefault: () => ReactNode) {
  const props = {
    value: {_key: 'block-1', _type: 'block'},
    path: [{_key: 'block-1'}],
    renderDefault,
  } as unknown as BlockProps
  return render(
    <ThemeProvider theme={theme}>
      <AssistFormBlock {...props} />
    </ThemeProvider>,
  )
}

beforeAll(async () => {
  await loadAssistFormBlock()
})

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('AssistFormBlock', () => {
  test('mounts the default block once when the chunk is preloaded', () => {
    const lifecycle: string[] = []
    function DefaultBlock() {
      useEffect(() => {
        lifecycle.push('mount')
        return () => {
          lifecycle.push('unmount')
        }
      }, [])
      return <span data-testid="default-block">text</span>
    }
    renderBlock(() => <DefaultBlock />)

    expect(screen.getByTestId('default-block').isConnected).toBe(true)
    expect(lifecycle).toEqual(['mount'])
  })

  test('unsets the block through the form callbacks after a render error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    renderBlock(() => <BrokenBlock />)

    fireEvent.click(await screen.findByRole('button', {name: 'Unset value'}))

    await waitFor(() => expect(mocks.onChange).toHaveBeenCalledTimes(1))
    const [patchEvent] = mocks.onChange.mock.calls[0] as [PatchEvent]
    expect(patchEvent.patches).toMatchObject([{type: 'unset', path: [{_key: 'block-1'}]}])
  })
})
