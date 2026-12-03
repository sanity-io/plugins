import {act, renderHook} from '@testing-library/react'
import {defer, of} from 'rxjs'
import {beforeEach, describe, expect, test, vi} from 'vitest'

import {useUpsellContext} from './useUpsellContext'

let requests = 0
// react-rx caches by observable identity, so every test gets its own
let upsellData$ = createUpsellData()
function createUpsellData() {
  return defer(() => {
    requests += 1
    return of({upsellData: null, hasError: false})
  })
}
const telemetryLogs = {
  dialogViewed: vi.fn(),
  dialogDismissed: vi.fn(),
}

vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver', () => ({
  useUpsellData: () => ({upsellData$, telemetryLogs}),
}))

function render(preLoadData: boolean) {
  return renderHook(() =>
    useUpsellContext({
      dataUri: '/journey/scheduled-publishing',
      feature: 'scheduled_publishing',
      preLoadData,
    }),
  )
}

describe('useUpsellContext', () => {
  beforeEach(() => {
    requests = 0
    upsellData$ = createUpsellData()
  })

  test('requests the content when the provider commits with preLoadData', () => {
    render(true)
    expect(requests).toBe(1)
  })

  test('requests nothing without preLoadData until requestUpsellData runs', () => {
    const {result} = render(false)
    expect(requests).toBe(0)

    act(() => result.current.requestUpsellData())
    expect(requests).toBe(1)
  })

  test('requests the content when the dialog opens', () => {
    const {result} = render(false)
    expect(requests).toBe(0)

    act(() => result.current.handleOpenDialog('document_action'))
    expect(requests).toBe(1)
    expect(result.current.upsellDialogOpen).toBe(true)
  })
})
