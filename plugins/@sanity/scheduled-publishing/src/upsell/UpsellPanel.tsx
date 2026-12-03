import {LaunchIcon} from '@sanity/icons/Launch'
import {Card, Flex, Box, type FlexDirection} from '@sanity/ui'
import {type ReactNode, Suspense, use, useEffect} from 'react'
import type {ObservablePromise} from 'react-rx'
import {
  LoadingBlock,
  type UpsellTelemetryLogs,
} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
import {
  UpsellDescriptionSerializer,
  type UpsellDataResult,
} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import {Button} from '../ui-components/button/Button'

import {descriptionRoot, imageLayout} from './UpsellPanel.css'

type UpsellData = NonNullable<UpsellDataResult['upsellData']>

type Layout = 'vertical' | 'horizontal'

/** What the panel needs from a feature's upsell context */
interface UpsellPanelSource {
  /** `null` outside the provider, where the panel renders `unavailable` */
  upsellDataPromise: ObservablePromise<UpsellDataResult> | null
  requestUpsellData: () => void
  telemetryLogs: Pick<UpsellTelemetryLogs, 'panelPrimaryClicked' | 'panelSecondaryClicked'>
}

interface UpsellCardProps {
  layout?: Layout
  border?: boolean
  align?: 'center' | 'flex-start'
}

interface UpsellPanelProps extends UpsellCardProps {
  /** The feature's upsell context value, as returned by its `use*Upsell()` hook */
  upsell: UpsellPanelSource
  /** Rendered when the content cannot be loaded. Nothing by default */
  unavailable?: ReactNode
  /** Wraps the card and its loading state, so a host's padding is left out with the content */
  wrapper?: (children: ReactNode) => ReactNode
}

const NO_WRAPPER = (children: ReactNode) => children

/**
 * First 2 viewport sizes are always vertical, 3rd is horizontal
 */
const HORIZONTAL_PADDING_Y: [3, 3, 5] = [3, 3, 5]

/**
 * The inline upsell card for a feature. It starts the content request when it mounts (a no-op
 * when the provider preloaded it), shows a loading state until the content arrives, and renders
 * `unavailable` when it cannot be loaded, so a host only renders it.
 */
export function UpsellPanel(props: UpsellPanelProps) {
  const {upsell, unavailable = null, wrapper = NO_WRAPPER, ...cardProps} = props
  const {requestUpsellData, upsellDataPromise, telemetryLogs} = upsell

  useEffect(() => {
    requestUpsellData()
  }, [requestUpsellData])

  if (!upsellDataPromise) return unavailable
  // The content is read in a child: this component has to commit for its effect to start the request
  return (
    <Suspense fallback={wrapper(<LoadingBlock />)}>
      <UpsellPanelContent
        {...cardProps}
        upsellDataPromise={upsellDataPromise}
        telemetryLogs={telemetryLogs}
        unavailable={unavailable}
        wrapper={wrapper}
      />
    </Suspense>
  )
}

function UpsellPanelContent(
  props: UpsellCardProps & {
    upsellDataPromise: ObservablePromise<UpsellDataResult>
    telemetryLogs: UpsellPanelSource['telemetryLogs']
    unavailable: ReactNode
    wrapper: (children: ReactNode) => ReactNode
  },
) {
  const {upsellDataPromise, telemetryLogs, unavailable, wrapper, ...cardProps} = props
  const {upsellData} = use(upsellDataPromise)

  if (!upsellData) return unavailable
  return wrapper(
    <UpsellCard
      {...cardProps}
      data={upsellData}
      onPrimaryClick={telemetryLogs.panelPrimaryClicked}
      onSecondaryClick={telemetryLogs.panelSecondaryClicked}
    />,
  )
}

function UpsellCard(
  props: UpsellCardProps & {
    data: UpsellData
    onPrimaryClick: () => void
    onSecondaryClick: () => void
  },
) {
  const {
    data,
    onPrimaryClick,
    onSecondaryClick,
    layout = 'vertical',
    border = true,
    align = 'flex-start',
  } = props
  const direction: FlexDirection[] = [
    'column',
    'column',
    layout === 'horizontal' ? 'row' : 'column',
  ]

  return (
    <Card radius={3} overflow={'hidden'} border={border}>
      <Flex direction={direction} gap={2}>
        {data.image && (
          <img
            className={imageLayout[layout]}
            src={data.image.asset.url}
            alt={data.image.asset.altText ?? ''}
          />
        )}
        <Box
          className={descriptionRoot}
          paddingX={3}
          paddingY={layout === 'horizontal' ? HORIZONTAL_PADDING_Y : 3}
        >
          <Flex gap={4} direction={'column'} align={align}>
            <UpsellDescriptionSerializer blocks={data.descriptionText} />
          </Flex>
          <Flex gap={2} justify={align === 'center' ? 'center' : 'flex-end'} marginTop={5}>
            {data.secondaryButton.text && (
              <Button
                mode="bleed"
                text={data.secondaryButton.text}
                tone="default"
                iconRight={LaunchIcon}
                {...(data.secondaryButton.url && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  as: 'a',
                  href: data.secondaryButton.url,
                })}
                onClick={onSecondaryClick}
              />
            )}
            <Button
              text={data.ctaButton.text}
              tone="default"
              {...(data.ctaButton.url && {
                target: '_blank',
                rel: 'noopener noreferrer',
                as: 'a',
                href: data.ctaButton.url,
              })}
              onClick={onPrimaryClick}
            />
          </Flex>
        </Box>
      </Flex>
    </Card>
  )
}
