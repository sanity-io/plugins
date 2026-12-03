import {Suspense, use, useEffect, useState} from 'react'

import {
  ScheduledPublishingModePromiseContext,
  SchedulePublishUpsellContext,
  type SchedulePublishUpsellContextValue,
} from '../../contexts/pluginContexts'
import type {ScheduledPublishingMode} from '../../core/types'
import {UpsellContextDialog} from '../../upsell/UpsellContextDialog'
import {type UpsellContextValue, useUpsellContext} from '../../upsell/useUpsellContext'

/**
 * Mounted in both plan modes by the plugin's studio provider, so the studio never waits for the
 * feature check. The UI that opens the dialog already knows it is in upsell mode; the dialog leaf
 * below checks once more, at the leaf, so a plan that has the feature never shows it.
 *
 * @beta
 */
export function SchedulePublishingUpsellProvider(props: {children: React.ReactNode}) {
  const mode = useSettledMode(use(ScheduledPublishingModePromiseContext))
  const contextValue = useUpsellContext({
    dataUri: '/journey/scheduled-publishing',
    feature: 'scheduled_publishing',
    preLoadData: mode === 'upsell',
  })

  return (
    <SchedulePublishUpsellContext.Provider value={contextValue}>
      {props.children}
      <Suspense>
        <SchedulePublishingUpsellDialog contextValue={contextValue} />
      </Suspense>
    </SchedulePublishUpsellContext.Provider>
  )
}

/** The mode once the feature check has settled, without suspending: `undefined` until then */
function useSettledMode(
  modePromise: Promise<ScheduledPublishingMode> | null,
): ScheduledPublishingMode | undefined {
  const [mode, setMode] = useState<ScheduledPublishingMode | undefined>(undefined)
  useEffect(() => {
    if (!modePromise) return undefined
    let active = true
    void modePromise.then((settled) => {
      if (active) setMode(settled)
      return settled
    })
    return () => {
      active = false
    }
  }, [modePromise])
  return mode
}

function SchedulePublishingUpsellDialog({contextValue}: {contextValue: UpsellContextValue}) {
  const modePromise = use(ScheduledPublishingModePromiseContext)
  const mode = modePromise ? use(modePromise) : null
  // Only the upsell mode has a dialog to show; a plan with the feature, or a failed check, never does
  if (mode !== 'upsell') return null
  return <UpsellContextDialog contextValue={contextValue} />
}

export function useSchedulePublishingUpsell(): SchedulePublishUpsellContextValue {
  const context = use(SchedulePublishUpsellContext)
  return context
}
