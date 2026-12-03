import {createContext} from 'react'
import type {ObservablePromise} from 'react-rx'
import type {DocumentActionProps, UpsellDialogViewedInfo} from 'sanity'
import type {UpsellDataResult} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import type {ScheduledPublishingMode} from '../core/types'
import type {SchedulesContextValue} from './Schedules'

export const DocumentActionPropsContext = createContext<DocumentActionProps | undefined>(undefined)

/**
 * The mode from the feature check, as a promise for `use()`, or `null` outside the plugin's
 * studio provider.
 */
export const ScheduledPublishingModePromiseContext =
  createContext<Promise<ScheduledPublishingMode> | null>(null)

export const SchedulesContext = createContext<SchedulesContextValue | undefined>(undefined)

export interface SchedulePublishUpsellContextValue {
  upsellDialogOpen: boolean
  handleOpenDialog: (source: UpsellDialogViewedInfo['source']) => void
  handleClose: () => void
  /**
   * The upsell content, settled once its request has answered, or `null` outside the provider.
   * Read it with `use()` in the leaf that renders the content, under a `Suspense` boundary.
   */
  upsellDataPromise: ObservablePromise<UpsellDataResult> | null
  /** Starts the content request when the provider did not preload it */
  requestUpsellData: () => void
  telemetryLogs: {
    dialogSecondaryClicked: () => void
    dialogPrimaryClicked: () => void
    panelViewed: (source: UpsellDialogViewedInfo['source']) => void
    panelDismissed: () => void
    panelPrimaryClicked: () => void
    panelSecondaryClicked: () => void
  }
}

export const SchedulePublishUpsellContext = createContext<SchedulePublishUpsellContextValue>({
  upsellDataPromise: null,
  requestUpsellData: () => null,
  handleOpenDialog: () => null,
  handleClose: () => null,
  upsellDialogOpen: false,
  telemetryLogs: {
    dialogSecondaryClicked: () => null,
    dialogPrimaryClicked: () => null,
    panelViewed: () => null,
    panelDismissed: () => null,
    panelPrimaryClicked: () => null,
    panelSecondaryClicked: () => null,
  },
})

export const DEFAULT_INPUT_DATE_TIME_FORMAT = 'dd/MM/yyyy HH:mm'

/**
 * The resolved options of the `scheduledPublishing()` plugin.
 */
export interface ScheduledPublishingResolvedOptions {
  inputDateTimeFormat: string
}

export const ScheduledPublishingOptionsContext = createContext<ScheduledPublishingResolvedOptions>({
  inputDateTimeFormat: DEFAULT_INPUT_DATE_TIME_FORMAT,
})
