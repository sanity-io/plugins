import {act, renderHook} from '@testing-library/react'
import {beforeEach, describe, expect, it, vi} from 'vitest'

import {type Schedule} from '../types'
import useScheduleOperation from './useScheduleOperation'

const mockLog = vi.fn()
vi.mock('@sanity/telemetry/react', () => ({
  useTelemetry: vi.fn(() => ({log: mockLog})),
}))

vi.mock('@sanity/ui/toast', () => ({
  useToast: () => ({push: vi.fn()}),
}))

vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver', () => ({
  useTimeZone: () => ({formatDateTz: ({date}: {date: Date}) => date.toISOString()}),
}))

const SCHEDULES_URL = '/schedules/mock-project-id/mock-data-set'

const requests: {url: string; method: string}[] = []
let failingUrls: string[] = []

const client = {
  config: () => ({dataset: 'mock-data-set', projectId: 'mock-project-id'}),
  request: ({url, method}: {url: string; method: string}) => {
    requests.push({url, method})
    return failingUrls.includes(url)
      ? Promise.reject(new Error('Internal server error'))
      : Promise.resolve({executeAt: '2024-12-31T10:00:00Z'})
  },
}

vi.mock('sanity', () => ({
  useClient: () => client,
}))

function createSchedule(id: string): Schedule {
  return {
    author: 'author-id',
    action: 'publish',
    createdAt: '2024-12-01T10:00:00Z',
    dataset: 'mock-data-set',
    description: '',
    documents: [{documentId: `document-${id}`, documentType: 'article'}],
    executeAt: '2024-12-31T10:00:00Z',
    id,
    name: 'Schedule',
    projectId: 'mock-project-id',
    state: 'scheduled',
    stateReason: '',
  }
}

/**
 * Renders the hook against a client that resolves every schedules API request, except the
 * request URLs listed in `failing`, which reject.
 */
function renderScheduleOperation(source: 'document_action' | 'tool', failing: string[] = []) {
  failingUrls = failing
  const {result} = renderHook(() => useScheduleOperation(source))
  return {result}
}

function eventLogs(name: string) {
  return mockLog.mock.calls.filter(([event]) => event.name === name)
}

describe('useScheduleOperation telemetry', () => {
  beforeEach(() => {
    mockLog.mockClear()
    requests.length = 0
    failingUrls = []
  })

  it('logs a created schedule after the schedules API creates it', async () => {
    const {result} = renderScheduleOperation('document_action')

    await act(async () => {
      await result.current.createSchedule({date: '2024-12-31T10:00:00Z', documentId: 'doc'})
    })

    expect(requests).toEqual([{method: 'POST', url: SCHEDULES_URL}])
    expect(mockLog).toHaveBeenCalledTimes(1)
    expect(mockLog).toHaveBeenCalledWith(
      expect.objectContaining({name: 'Scheduled Publishing Schedule Created'}),
      {source: 'document_action'},
    )
  })

  it('logs nothing when creating a schedule fails', async () => {
    const {result} = renderScheduleOperation('document_action', [SCHEDULES_URL])

    await act(async () => {
      await result.current.createSchedule({date: '2024-12-31T10:00:00Z', documentId: 'doc'})
    })

    expect(mockLog).not.toHaveBeenCalled()
  })

  it('logs a rescheduled schedule after the schedules API updates it', async () => {
    const {result} = renderScheduleOperation('tool')

    await act(async () => {
      await result.current.updateSchedule({date: '2025-01-15T12:00:00Z', scheduleId: 'a'})
    })

    expect(requests).toEqual([{method: 'PATCH', url: `${SCHEDULES_URL}/a`}])
    expect(mockLog).toHaveBeenCalledTimes(1)
    expect(mockLog).toHaveBeenCalledWith(
      expect.objectContaining({name: 'Scheduled Publishing Schedule Rescheduled'}),
      {source: 'tool'},
    )
  })

  it('logs nothing when rescheduling fails', async () => {
    const {result} = renderScheduleOperation('tool', [`${SCHEDULES_URL}/a`])

    await act(async () => {
      await result.current.updateSchedule({date: '2025-01-15T12:00:00Z', scheduleId: 'a'})
    })

    expect(mockLog).not.toHaveBeenCalled()
  })

  it('logs one deleted schedule after the schedules API deletes it', async () => {
    const {result} = renderScheduleOperation('document_action')

    await act(async () => {
      await result.current.deleteSchedule({schedule: createSchedule('a')})
    })

    expect(requests).toEqual([{method: 'DELETE', url: `${SCHEDULES_URL}/a`}])
    expect(mockLog).toHaveBeenCalledTimes(1)
    expect(mockLog).toHaveBeenCalledWith(
      expect.objectContaining({name: 'Scheduled Publishing Schedule Deleted'}),
      {source: 'document_action', count: 1},
    )
  })

  it('logs nothing when deleting a schedule fails', async () => {
    const {result} = renderScheduleOperation('document_action', [`${SCHEDULES_URL}/a`])

    await act(async () => {
      await result.current.deleteSchedule({schedule: createSchedule('a')})
    })

    expect(mockLog).not.toHaveBeenCalled()
  })

  it('counts only the schedules the API deleted when deleting several at once', async () => {
    const {result} = renderScheduleOperation('tool', [`${SCHEDULES_URL}/b`])

    await act(async () => {
      await result.current.deleteSchedules({
        schedules: [createSchedule('a'), createSchedule('b'), createSchedule('c')],
      })
    })

    expect(eventLogs('Scheduled Publishing Schedule Deleted')).toEqual([
      [
        expect.objectContaining({name: 'Scheduled Publishing Schedule Deleted'}),
        {source: 'tool', count: 2},
      ],
    ])
  })

  it('logs nothing when every schedule in a bulk delete fails', async () => {
    const {result} = renderScheduleOperation('tool', [`${SCHEDULES_URL}/a`, `${SCHEDULES_URL}/b`])

    await act(async () => {
      await result.current.deleteSchedules({schedules: [createSchedule('a'), createSchedule('b')]})
    })

    expect(mockLog).not.toHaveBeenCalled()
  })

  it('logs a schedule published now after the schedules API publishes it', async () => {
    const {result} = renderScheduleOperation('tool')

    await act(async () => {
      await result.current.publishSchedule({schedule: createSchedule('a')})
    })

    expect(requests).toEqual([{method: 'POST', url: `${SCHEDULES_URL}/a/publish`}])
    expect(mockLog).toHaveBeenCalledTimes(1)
    expect(mockLog).toHaveBeenCalledWith(
      expect.objectContaining({name: 'Scheduled Publishing Schedule Published Now'}),
      {source: 'tool'},
    )
  })

  it('logs nothing when publishing a schedule now fails', async () => {
    const {result} = renderScheduleOperation('tool', [`${SCHEDULES_URL}/a/publish`])

    await act(async () => {
      await result.current.publishSchedule({schedule: createSchedule('a')})
    })

    expect(mockLog).not.toHaveBeenCalled()
  })
})
