import {useTelemetry} from '@sanity/telemetry/react'
import {Card, useTheme, Text, Container, Box, Flex} from '@sanity/ui'
import {use, useEffect, useMemo, useRef} from 'react'
import {
  useScheduledDraftsEnabled,
  useTimeZone,
} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
import {TimeZoneButton} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
import {useTranslation} from 'sanity/i18n'
import {Link, type RouterContextValue, useRouter} from 'sanity/router'

import {NavigatedToScheduledPublishingTool} from '../__telemetry__/scheduledPublishing.telemetry'
import TimeZoneButtonElementQuery from '../components/dialogs/TimeZoneButtonElementQuery'
import ErrorCallout from '../components/errorCallout/ErrorCallout'
import {
  RELEASES_SCHEDULED_DRAFTS_INTENT,
  SCHEDULE_FILTERS,
  SCHEDULED_PUBLISHING_TIME_ZONE_SCOPE,
  TOOL_HEADER_HEIGHT,
} from '../constants'
import {ScheduledPublishingModePromiseContext} from '../contexts/pluginContexts'
import usePollSchedules from '../hooks/usePollSchedules'
import {scheduledPublishingLocaleNamespace} from '../i18n'
import {type ScheduleState} from '../types'
import {SchedulesProvider} from './contexts/schedules'
import {ScheduleFilters} from './scheduleFilters'
import {
  DATE_SLUG_FORMAT,
  getScheduleStateFromRouterState,
  getSelectedDateFromRouterState,
} from './scheduleRouterState'
import {Schedules} from './schedules'
import SchedulesContextMenu from './schedulesContextMenu/SchedulesContextMenu'
import {ToolCalendar} from './toolCalendar'

import * as styles from './Tool.module.css'

function ScheduledDraftsBanner() {
  const router = useRouter()
  const isScheduledDraftsEnabled = useScheduledDraftsEnabled()

  const releasesUrl = router.resolveIntentLink(RELEASES_SCHEDULED_DRAFTS_INTENT, {view: 'drafts'})

  if (isScheduledDraftsEnabled) {
    return (
      <Card padding={4} tone="caution">
        <Flex gap={3} align="center" justify="center">
          <Text size={1} weight="medium" as="div">
            Scheduled Drafts is enabled for this Studio. All new Scheduled Drafts will be{' '}
            <Link href={releasesUrl}>available here</Link>
          </Text>
        </Flex>
      </Card>
    )
  }
  return null
}

export default function Tool() {
  const router = useRouter()

  const {sanity: theme} = useTheme()
  const {error, isInitialLoading, schedules} = usePollSchedules()
  const {t} = useTranslation(scheduledPublishingLocaleNamespace)
  // Settles under the tool's own loading block (`RenderTool` wraps each tool in a `Suspense`)
  const modePromise = use(ScheduledPublishingModePromiseContext)
  const mode = modePromise ? use(modePromise) : null
  const enabled = mode !== null
  const telemetry = useTelemetry()

  // The studio keeps visited tools mounted in a hidden `<Activity>`, which reruns effects on every
  // switch back to the tool, so the ref keeps this to one event per mount
  const hasLoggedNavigation = useRef(false)
  useEffect(() => {
    if (enabled && !hasLoggedNavigation.current) {
      hasLoggedNavigation.current = true
      telemetry.log(NavigatedToScheduledPublishingTool)
    }
  }, [enabled, telemetry])

  const lastScheduleState = useRef<ScheduleState | undefined>(undefined)

  const scheduleState = getScheduleStateFromRouterState(router.state['state'])
  const selectedDate = getSelectedDateFromRouterState(router.state['date'])

  //Store last active schedule state
  useEffect(() => {
    if (scheduleState) {
      lastScheduleState.current = scheduleState
    }
  }, [scheduleState])

  // Default to first filter type ('upcoming') if no existing schedule state or
  // selected date can be inferred from current route.
  useFallbackNavigation(router, scheduleState, selectedDate)
  const timeZoneScope = SCHEDULED_PUBLISHING_TIME_ZONE_SCOPE
  const {formatDateTz, timeZone} = useTimeZone(timeZoneScope)

  const schedulesContext = useMemo(
    () => ({
      schedules,
      scheduleState,
      selectedDate,
    }),
    [schedules, scheduleState, selectedDate],
  )

  const handleClearDate = () => {
    router.navigate({state: lastScheduleState?.current || SCHEDULE_FILTERS[0]})
  }

  const handleSelectDate = (date?: Date) => {
    if (date) {
      router.navigate({date: formatDateTz({date, format: DATE_SLUG_FORMAT})})
    } else {
      router.navigate({state: lastScheduleState?.current || SCHEDULE_FILTERS[0]})
    }
  }

  // The feature check failed. Plans without the feature still get the tool, which shows the upsell
  if (!enabled) {
    return (
      <Container width={1} paddingTop={4}>
        <Box paddingTop={4} paddingX={4}>
          <ErrorCallout
            description="Something went wrong loading permissions, please try again."
            title="Permissions check failed"
          />
        </Box>
      </Container>
    )
  }

  return (
    <SchedulesProvider value={schedulesContext}>
      <Flex direction="column" height="fill" flex={1} overflow="hidden">
        <Flex flex={1} height="fill">
          {/* LHS Column */}
          <Box
            className={styles.column}
            display={['none', 'none', 'none', 'flex']}
            style={{
              flexDirection: 'column',
              position: 'sticky',
              top: 0,
              width: '350px',
            }}
          >
            <ToolCalendar
              onSelect={handleSelectDate}
              timeZoneScope={timeZoneScope}
              selectedDate={selectedDate}
            />
          </Box>
          {/* RHS Column */}
          <Flex className={styles.column} direction="column" flex={1} overflow="hidden">
            <ScheduledDraftsBanner />
            <TimeZoneButtonElementQuery
              style={{
                background: theme.color.card.enabled.bg,
                position: 'sticky',
                top: 0,
                zIndex: 1,
              }}
            >
              {/* Header */}
              <Flex
                align="center"
                paddingLeft={4}
                paddingRight={3}
                style={{
                  borderBottom: '1px solid var(--card-border-color)',
                  minHeight: `${TOOL_HEADER_HEIGHT}px`,
                }}
              >
                <Flex align="center" flex={1} justify="space-between">
                  {/* Filters */}
                  <ScheduleFilters onClearDate={handleClearDate} selectedDate={selectedDate} />

                  {/* Time zone select + context menu */}
                  <Flex align="center" gap={1}>
                    <TimeZoneButton
                      tooltipContent={t('time-zone.time-zone-tooltip-content-releases', {
                        alternativeName: timeZone.alternativeName,
                        offset: timeZone.offset,
                      })}
                      timeZoneScope={timeZoneScope}
                      useElementQueries
                    />
                    <SchedulesContextMenu />
                  </Flex>
                </Flex>
              </Flex>
            </TimeZoneButtonElementQuery>
            <Flex direction="column" flex={1}>
              {/* Error */}
              {error && (
                <Box paddingTop={4} paddingX={4}>
                  <ErrorCallout
                    description="More information in the developer console."
                    title="Something went wrong, unable to retrieve schedules."
                  />
                </Box>
              )}

              <Box flex={1} overflow="auto">
                {isInitialLoading ? (
                  <Box padding={4}>
                    <Text muted as="div">
                      Loading...
                    </Text>
                  </Box>
                ) : (
                  // Loaded schedules
                  <Schedules />
                )}
              </Box>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </SchedulesProvider>
  )
}

function useFallbackNavigation(
  router: RouterContextValue,
  filter?: ScheduleState,
  selectedDate?: Date,
) {
  useEffect(() => {
    if (!filter && !selectedDate) {
      router.navigate({state: SCHEDULE_FILTERS[0]}, {replace: true})
    }
  }, [selectedDate, router, filter])
}
