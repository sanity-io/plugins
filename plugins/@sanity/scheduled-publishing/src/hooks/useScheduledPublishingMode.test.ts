import {renderHook} from '@testing-library/react'
import {firstValueFrom, NEVER, of, throwError} from 'rxjs'
import {beforeEach, describe, expect, test, vi} from 'vitest'

import {useScheduledPublishingModeObservable} from './useScheduledPublishingMode'

const request = vi.fn()
let projectId = 'project-a'

vi.mock('sanity', () => ({
  useClient: () => ({
    config: () => ({projectId}),
    observable: {request},
  }),
}))

vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver', () => ({
  DEFAULT_STUDIO_CLIENT_OPTIONS: {apiVersion: '2023-11-13'},
}))

function mode() {
  const {result} = renderHook(() => useScheduledPublishingModeObservable())
  return firstValueFrom(result.current)
}

describe('useScheduledPublishingModeObservable', () => {
  beforeEach(() => {
    request.mockReset()
  })

  test("is 'default' when the project has the feature", async () => {
    projectId = 'with-feature'
    request.mockReturnValue(of(['scheduledPublishing', 'sanityTasks']))
    await expect(mode()).resolves.toBe('default')
  })

  test("is 'upsell' when the project does not have the feature", async () => {
    projectId = 'without-feature'
    request.mockReturnValue(of(['sanityTasks']))
    await expect(mode()).resolves.toBe('upsell')
  })

  test('is null when the feature check fails', async () => {
    projectId = 'failing'
    request.mockReturnValue(throwError(() => new Error('nope')))
    await expect(mode()).resolves.toBeNull()
  })

  test('is null when the feature check times out', async () => {
    vi.useFakeTimers()
    try {
      projectId = 'stalled'
      request.mockReturnValue(NEVER)
      const result = mode()
      await vi.advanceTimersByTimeAsync(10_000)
      await expect(result).resolves.toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  test('asks again after a failed feature check', async () => {
    projectId = 'retry'
    request.mockReturnValueOnce(throwError(() => new Error('nope')))
    await expect(mode()).resolves.toBeNull()
    request.mockReturnValueOnce(of(['scheduledPublishing']))
    await expect(mode()).resolves.toBe('default')
    expect(request).toHaveBeenCalledTimes(2)
  })

  test('sends one request per project', async () => {
    projectId = 'cached'
    request.mockReturnValue(of(['scheduledPublishing']))
    await mode()
    await mode()
    expect(request).toHaveBeenCalledTimes(1)
  })
})
