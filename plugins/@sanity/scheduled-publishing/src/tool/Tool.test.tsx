import {ThemeProvider} from '@sanity/ui'
import {buildTheme} from '@sanity/ui/theme'
import {cleanup, render, screen} from '@testing-library/react'
import {act, Activity, type ReactNode, Suspense} from 'react'
import {route, RouterProvider} from 'sanity/router'
import {afterEach, beforeEach, describe, expect, test, vi} from 'vitest'

import {NavigatedToScheduledPublishingTool} from '../__telemetry__/scheduledPublishing.telemetry'
import {ScheduledPublishingModePromiseContext} from '../contexts/pluginContexts'
import {type ScheduledPublishingMode} from '../core/types'
import Tool from './Tool'

const mockLog = vi.fn()
vi.mock('@sanity/telemetry/react', () => ({
  useTelemetry: vi.fn(() => ({log: mockLog})),
}))
vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver', () => ({
  useScheduledDraftsEnabled: () => false,
  useTimeZone: () => ({
    formatDateTz: ({date}: {date: Date}) => date.toISOString().slice(0, 10),
    timeZone: {alternativeName: 'Coordinated Universal Time', offset: '+00:00'},
  }),
}))
vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy', () => ({
  TimeZoneButton: () => null,
}))
vi.mock(import('sanity/i18n'), async (importOriginal) => ({
  ...(await importOriginal()),
  useTranslation: () => ({t: (key: string) => key}) as never,
}))
vi.mock('../hooks/usePollSchedules', () => ({
  default: () => ({error: null, isInitialLoading: false, schedules: []}),
}))
vi.mock('./toolCalendar', () => ({ToolCalendar: () => null}))
vi.mock('./schedules', () => ({Schedules: () => <div data-testid="schedules" />}))
vi.mock('./scheduleFilters', () => ({ScheduleFilters: () => null}))
vi.mock('./schedulesContextMenu/SchedulesContextMenu', () => ({default: () => null}))
vi.mock('../components/dialogs/TimeZoneButtonElementQuery', () => ({
  default: ({children}: {children: ReactNode}) => <div>{children}</div>,
}))

const theme = buildTheme()

function settled<T>(value: T) {
  return Object.assign(Promise.resolve(value), {status: 'fulfilled' as const, value})
}

// The same routes the plugin declares for the tool
const toolRouter = route.create('/', [
  route.intents('/intent'),
  route.create('/state/:state'),
  route.create('/date/:date'),
])

async function renderTool(
  routerState: Record<string, unknown>,
  mode: ScheduledPublishingMode = 'default',
) {
  const onNavigate = vi.fn()
  const modePromise = settled(mode)

  const ui = (activityMode: 'visible' | 'hidden') => (
    <ThemeProvider theme={theme}>
      <RouterProvider router={toolRouter} state={routerState} onNavigate={onNavigate}>
        <ScheduledPublishingModePromiseContext value={modePromise}>
          <Activity mode={activityMode}>
            <Suspense fallback={null}>
              <Tool />
            </Suspense>
          </Activity>
        </ScheduledPublishingModePromiseContext>
      </RouterProvider>
    </ThemeProvider>
  )

  let rerender: ReturnType<typeof render>['rerender'] | undefined
  await act(async () => {
    rerender = render(ui('visible')).rerender
  })

  const setActivityMode = async (activityMode: 'visible' | 'hidden') => {
    await act(async () => {
      rerender?.(ui(activityMode))
    })
  }

  return {onNavigate, setActivityMode}
}

function navigationLogs() {
  return mockLog.mock.calls.filter(([event]) => event === NavigatedToScheduledPublishingTool)
}

describe('scheduled publishing tool', () => {
  beforeEach(() => {
    mockLog.mockClear()
  })
  afterEach(cleanup)

  test('renders a known schedule state from the url', async () => {
    const {onNavigate} = await renderTool({state: 'succeeded'})

    expect(screen.getByTestId('schedules')).toBeTruthy()
    expect(onNavigate).not.toHaveBeenCalled()
  })

  test('falls back to the first filter for an unknown schedule state in the url', async () => {
    const {onNavigate} = await renderTool({state: 'not-a-schedule-state'})

    expect(onNavigate).toHaveBeenCalledWith(expect.objectContaining({path: '/state/scheduled'}))
  })

  test('falls back to the first filter for a date in the url that does not parse', async () => {
    const {onNavigate} = await renderTool({date: 'not-a-date'})

    expect(onNavigate).toHaveBeenCalledWith(expect.objectContaining({path: '/state/scheduled'}))
  })

  test('still renders the schedules on plans without the feature, which show the upsell', async () => {
    await renderTool({state: 'scheduled'}, 'upsell')

    expect(screen.getByTestId('schedules')).toBeTruthy()
  })

  test('shows an error when the feature check failed', async () => {
    await renderTool({state: 'scheduled'}, null)

    expect(screen.getByText('Permissions check failed')).toBeTruthy()
    expect(screen.queryByTestId('schedules')).toBeNull()
  })

  test('logs one navigation event when the tool mounts', async () => {
    await renderTool({state: 'scheduled'})

    expect(navigationLogs()).toEqual([[NavigatedToScheduledPublishingTool]])
  })

  test('logs one navigation event per mount when the tool is hidden and shown again', async () => {
    const {setActivityMode} = await renderTool({state: 'scheduled'})

    await setActivityMode('hidden')
    await setActivityMode('visible')

    expect(navigationLogs()).toHaveLength(1)
  })

  test('logs a navigation event on plans without the feature, which still show the schedules', async () => {
    await renderTool({state: 'scheduled'}, 'upsell')

    expect(navigationLogs()).toHaveLength(1)
  })

  test('logs no navigation event when the feature check failed', async () => {
    await renderTool({state: 'scheduled'}, null)

    expect(navigationLogs()).toEqual([])
  })
})
