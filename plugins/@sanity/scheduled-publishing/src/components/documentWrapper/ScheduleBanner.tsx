import {CalendarIcon} from '@sanity/icons/Calendar'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {type ValidationMarker} from '@sanity/types'
import {Badge, Card, Inline, Text, Box, Flex, Stack} from '@sanity/ui'
import {format} from 'date-fns/format'
import {use} from 'react'

import {DATE_FORMAT, DOCUMENT_HAS_ERRORS_TEXT} from '../../constants'
import {ScheduledPublishingModePromiseContext} from '../../contexts/pluginContexts'
import usePollSchedules from '../../hooks/usePollSchedules'
import {usePublishedId} from '../../hooks/usePublishedId'
import {useValidationState} from '../../utils/validationUtils'

interface Props {
  id: string
  markers: ValidationMarker[]
}

export function ScheduleBanner(props: Props) {
  const {id, markers} = props
  const publishedId = usePublishedId(id)
  const {hasError} = useValidationState(markers)
  const {schedules} = usePollSchedules({documentId: publishedId, state: 'scheduled'})
  const modePromise = use(ScheduledPublishingModePromiseContext)
  const mode = modePromise ? use(modePromise) : null

  const hasSchedules = schedules.length > 0
  if (!hasSchedules) {
    return null
  }

  return (
    <Box marginBottom={4}>
      {mode === 'upsell' && (
        <Card tone="caution" padding={3} radius={3} shadow={1} marginBottom={3}>
          <Flex align="center" gap={3} padding={1}>
            <Text size={1} muted>
              <WarningOutlineIcon />
            </Text>
            <Text muted size={1} weight="medium" as="div">
              Scheduled publishing is not available on your current plan
            </Text>
          </Flex>
        </Card>
      )}
      <Card
        padding={3}
        radius={1}
        shadow={1}
        tone={hasError ? 'critical' : 'primary'}
        style={mode === 'upsell' ? {opacity: 0.7} : undefined}
      >
        <Stack gap={2}>
          <Flex align="center" gap={3} marginBottom={1} padding={1}>
            <Text
              size={1}
              muted
              style={hasError ? undefined : {color: 'var(--card-muted-fg-color)'}}
            >
              <CalendarIcon />
            </Text>
            <Text
              muted
              size={1}
              as="div"
              style={hasError ? undefined : {color: 'var(--card-muted-fg-color)'}}
            >
              <span style={{fontWeight: 600}}>Upcoming schedule</span> (local time)
            </Text>
          </Flex>

          <Stack gap={2}>
            {schedules.map((schedule) => {
              if (!schedule.executeAt) {
                return null
              }
              const formattedDateTime = format(new Date(schedule.executeAt), DATE_FORMAT.LARGE)
              return (
                <Inline key={schedule.id} gap={2}>
                  <Text
                    muted
                    size={1}
                    as="div"
                    style={hasError ? undefined : {color: 'var(--card-muted-fg-color)'}}
                  >
                    {formattedDateTime}
                  </Text>
                  {/* HACK: Hide non unpublish schedules to maintain layout */}
                  <Flex style={{opacity: schedule.action === 'unpublish' ? 1 : 0}}>
                    <Badge fontSize={0}>{schedule.action}</Badge>
                  </Flex>
                </Inline>
              )
            })}
          </Stack>

          {hasError && (
            <Box marginTop={3}>
              <Text muted size={1} weight="regular" as="div">
                {DOCUMENT_HAS_ERRORS_TEXT}
              </Text>
            </Box>
          )}
        </Stack>
      </Card>
    </Box>
  )
}
