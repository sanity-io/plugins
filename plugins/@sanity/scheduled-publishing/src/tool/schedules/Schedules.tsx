import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {Card, Text, Container, Flex, Box} from '@sanity/ui'
import {Suspense, use} from 'react'
import {NO_UPSELL_DATA} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'

import {ScheduledPublishingModePromiseContext} from '../../contexts/pluginContexts'
import {UpsellPanel} from '../../upsell/UpsellPanel'
import {useSchedulePublishingUpsell} from '../contexts/SchedulePublishingUpsellProvider'
import {useSchedules} from '../contexts/schedules'
import EmptySchedules from './EmptySchedules'
import VirtualList from './VirtualList'

import {panel} from './Schedules.css'

export const Schedules = () => {
  const {activeSchedules, selectedDate, scheduleState} = useSchedules()
  const modePromise = use(ScheduledPublishingModePromiseContext)
  const mode = modePromise ? use(modePromise) : null
  const showWarning = mode === 'upsell' && scheduleState === 'scheduled'
  return (
    <Box style={{height: '100%'}}>
      {mode === 'upsell' && (
        <Suspense>
          <SchedulesUpsellPanel />
        </Suspense>
      )}
      {activeSchedules.length === 0 ? (
        <Container className={panel} width={1} padding={4} paddingTop={4}>
          <EmptySchedules scheduleState={scheduleState} selectedDate={selectedDate} />
        </Container>
      ) : (
        <>
          {showWarning && (
            <Card margin={4} marginBottom={2} padding={3} tone="caution" radius={3} shadow={1}>
              <Flex gap={3} align={'center'}>
                <Text size={1}>
                  <WarningOutlineIcon />
                </Text>
                <Text size={1} as="div">
                  Your scheduled documents won't be published automatically unless you upgrade your
                  plan. You can still publish them manually.
                </Text>
              </Flex>
            </Card>
          )}
          <Box paddingTop={showWarning ? 0 : 4}>
            <VirtualList />
          </Box>
        </>
      )}
    </Box>
  )
}

/** Waits for the upsell content at the leaf, so the schedules list renders without it */
function SchedulesUpsellPanel() {
  const {upsellDataPromise, telemetryLogs} = useSchedulePublishingUpsell()
  const {upsellData} = upsellDataPromise ? use(upsellDataPromise) : NO_UPSELL_DATA

  if (!upsellData) return null
  return (
    <Container className={panel} width={1} padding={4} paddingBottom={1}>
      <UpsellPanel
        layout="horizontal"
        data={upsellData}
        onPrimaryClick={telemetryLogs.panelPrimaryClicked}
        onSecondaryClick={telemetryLogs.panelSecondaryClicked}
      />
    </Container>
  )
}
