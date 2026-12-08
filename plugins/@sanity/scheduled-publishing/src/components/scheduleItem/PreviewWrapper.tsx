import {type SchemaType} from '@sanity/types'
import {Badge, Card, Text, Box, Flex, Stack} from '@sanity/ui'
import {type ComponentPropsWithoutRef, type ElementType, type ReactNode, use, useState} from 'react'
import {type DocumentPairPermissionsListener, useDocumentVersions} from 'sanity'
import {useTimeZone} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
import {
  SanityDefaultPreview,
  DocumentVersionsStatus,
  DocumentVersionsStatusIndicator,
} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import {
  DOCUMENT_HAS_ERRORS_TEXT,
  DOCUMENT_HAS_WARNINGS_TEXT,
  SCHEDULE_ACTION_DICTIONARY,
} from '../../constants'
import {ScheduledPublishingModePromiseContext} from '../../contexts/pluginContexts'
import {type Schedule} from '../../types'
import {Tooltip} from '../../ui-components/tooltip/Tooltip'
import {getLastExecuteDate} from '../../utils/scheduleUtils'
import {EMPTY_VALIDATION_STATUS, useValidationState} from '../../utils/validationUtils'
import {ValidateScheduleDoc} from '../validation/SchedulesValidation'
import {ValidationInfo} from '../validation/ValidationInfo'
import DateWithTooltip from './dateWithTooltip/DateWithTooltip'
import StateReasonFailedInfo from './StateReasonFailedInfo'
import User from './User'

import * as styles from './PreviewWrapper.module.css'

interface Props<TLink extends ElementType | undefined = undefined> {
  children?: ReactNode
  contextMenu?: ReactNode
  linkComponent?: TLink
  linkProps?: TLink extends ElementType ? ComponentPropsWithoutRef<TLink> : undefined
  onClick?: () => void
  publishedDocumentId?: string
  schedule: Schedule
  schemaType?: SchemaType
  useElementQueries?: boolean
  validationListener: DocumentPairPermissionsListener
}

function PreviewWrapper<TLink extends ElementType | undefined = undefined>(props: Props<TLink>) {
  const {
    children,
    contextMenu,
    linkComponent,
    linkProps,
    onClick,
    publishedDocumentId,
    schedule,
    schemaType,
    useElementQueries,
    validationListener,
  } = props
  const modePromise = use(ScheduledPublishingModePromiseContext)
  const mode = modePromise ? use(modePromise) : null
  const [validationStatus, setValidationStatus] = useState(EMPTY_VALIDATION_STATUS)
  const {validation} = validationStatus
  const {hasError, validationTone} = useValidationState(validation)
  const {formatDateTz} = useTimeZone({type: 'scheduledPublishing'})

  const executeDate = getLastExecuteDate(schedule)
  const scheduleDate = executeDate ? new Date(executeDate) : null

  return (
    <Card
      padding={1}
      radius={2}
      shadow={1}
      tone={validationTone}
      style={mode === 'upsell' && schedule.state === 'scheduled' ? {opacity: 0.7} : undefined}
    >
      <Flex align="center" gap={1} justify="space-between">
        <Tooltip
          delay={{open: 400}}
          placement="bottom-end"
          content={
            publishedDocumentId ? (
              <DocumentVersionsStatus documentGroupId={publishedDocumentId} />
            ) : null
          }
          disabled={!publishedDocumentId}
        >
          <Card
            {...(linkProps as object | undefined)}
            __unstable_focusRing
            // oxlint-disable-next-line typescript/no-unnecessary-type-assertion -- the type check needs it
            as={linkComponent ? (linkComponent as ElementType) : undefined}
            data-as={onClick || linkComponent ? 'a' : undefined}
            flex={1}
            onClick={onClick}
            padding={1}
            radius={2}
            tabIndex={0}
            tone={validationTone}
          >
            <Flex align="center" gap={3} justify="flex-start" paddingLeft={children ? 0 : [1, 2]}>
              {children && <Box style={{flexBasis: 'auto', flexGrow: 1}}>{children}</Box>}

              {/* Badge */}
              {schedule.action === 'unpublish' && (
                <Flex style={{flexShrink: 0}}>
                  <Badge fontSize={0} tone={SCHEDULE_ACTION_DICTIONARY[schedule.action].badgeTone}>
                    {schedule.action}
                  </Badge>
                </Flex>
              )}

              {/* Schedule date */}
              <Box display={['block', 'none']} style={{flexShrink: 0, width: '90px'}}>
                <Stack gap={2}>
                  {scheduleDate ? (
                    <>
                      <Text size={1} as="div">
                        {formatDateTz({date: scheduleDate, format: 'dd/MM/yyyy'})}
                      </Text>
                      <Text size={1} as="div">
                        {formatDateTz({date: scheduleDate, format: 'p'})}
                      </Text>
                    </>
                  ) : (
                    <Text muted size={1} as="div">
                      <em>No date specified</em>
                    </Text>
                  )}
                </Stack>
              </Box>
              <Box
                display={['none', 'block']}
                style={{flexShrink: 0, maxWidth: '250px', width: children ? '35%' : 'auto'}}
              >
                {scheduleDate ? (
                  <DateWithTooltip date={scheduleDate} useElementQueries={useElementQueries} />
                ) : (
                  <Text muted size={1} as="div">
                    <em>No date specified</em>
                  </Text>
                )}
              </Box>

              {/* HACK: render invisible preview wrapper when no children are provided to ensure consistent height */}
              {!children && (
                <Box style={{visibility: 'hidden'}}>
                  <SanityDefaultPreview isPlaceholder />
                </Box>
              )}

              <Flex align="center" style={{flexShrink: 0, marginLeft: 'auto'}}>
                {/* Avatar */}
                <Box display={['none', 'none', 'block']} marginX={3} style={{flexShrink: 0}}>
                  <User id={schedule?.author} />
                </Box>

                {/* Document status */}
                <Box display={['none', 'block']} marginX={[2, 2, 3]} style={{flexShrink: 0}}>
                  {publishedDocumentId ? (
                    <ScheduleItemStatusIndicator publishedDocumentId={publishedDocumentId} />
                  ) : (
                    <Box className={styles.statusDotPlaceholder} />
                  )}
                </Box>
              </Flex>
            </Flex>
          </Card>
        </Tooltip>

        <Flex justify="center" style={{width: '38px'}}>
          {/* Validation status (only displayed on upcoming schedules) */}
          {schedule.state === 'scheduled' && (
            <Box>
              <ValidateScheduleDoc
                schedule={schedule}
                updateValidation={setValidationStatus}
                listener={validationListener}
              />
              <ValidationInfo
                markers={validation}
                type={schemaType}
                documentId={publishedDocumentId}
                menuHeader={
                  <Box padding={2}>
                    <Text size={1} as="div">
                      {hasError ? DOCUMENT_HAS_ERRORS_TEXT : DOCUMENT_HAS_WARNINGS_TEXT}
                    </Text>
                  </Box>
                }
              />
            </Box>
          )}

          {/* Failed state reason (only displayed on cancelled schedules) */}
          {schedule.state === 'cancelled' && (
            <StateReasonFailedInfo stateReason={schedule.stateReason} />
          )}
        </Flex>

        {/* Context menu */}
        {contextMenu && (
          <Box style={{flexShrink: 0}} paddingRight={2}>
            {contextMenu}
          </Box>
        )}
      </Flex>
    </Card>
  )
}

export default PreviewWrapper

function ScheduleItemStatusIndicator({publishedDocumentId}: {publishedDocumentId: string}) {
  const {versions} = useDocumentVersions({documentId: publishedDocumentId})
  return <DocumentVersionsStatusIndicator documentVersions={versions} />
}
