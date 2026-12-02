import {CalendarIcon} from '@sanity/icons/Calendar'
import {lazy, useEffect, useMemo} from 'react'
import {preloadObservablePromise, useObservablePromise} from 'react-rx'
import {definePlugin, type ProviderProps} from 'sanity'
import {route} from 'sanity/router'

import {SCHEDULED_PUBLISHING_TOOL_NAME, TOOL_TITLE} from '../constants'
import {
  DEFAULT_INPUT_DATE_TIME_FORMAT,
  ScheduledPublishingModePromiseContext,
  ScheduledPublishingOptionsContext,
  type ScheduledPublishingResolvedOptions,
} from '../contexts/pluginContexts'
import {useScheduledPublishingModeObservable} from '../hooks/useScheduledPublishingMode'
import {scheduledPublishingUsEnglishLocaleBundle} from '../i18n'
import {SchedulePublishingUpsellProvider} from '../tool/contexts/SchedulePublishingUpsellProvider'
import resolveDocumentActions from './documentActions/schedule'
import resolveDocumentBadges from './documentBadges/scheduled'

const Tool = lazy(() => import('../tool/Tool'))

const lazyDocumentBannerInput = () => import('./inputResolver')
const DocumentBannerInput = lazy(lazyDocumentBannerInput)

/**
 * Options for the `scheduledPublishing()` plugin.
 *
 * @public
 */
export interface ScheduledPublishingPluginOptions {
  /**
   * Date format to use for input fields. This must be a valid `date-fns`
   * {@link https://date-fns.org/docs/format | formatted string}.
   *
   * @defaultValue 'dd/MM/yyyy HH:mm'
   */
  inputDateTimeFormat?: string
}

// Studio core looks for a plugin with exactly this name: v6 leaves out its built-in scheduled
// publishing when it is installed, and the `Workspace Features Observed` telemetry reports it.
const SCHEDULED_PUBLISHING_NAME = '@sanity/scheduled-publishing'

/**
 * Adds the Schedules tool, the Schedule document action, the Scheduled document badge and the
 * schedule banner on documents with an upcoming schedule.
 *
 * @public
 */
export const scheduledPublishing = definePlugin<ScheduledPublishingPluginOptions | void>(
  (options) => {
    const resolvedOptions: ScheduledPublishingResolvedOptions = {
      inputDateTimeFormat: options?.inputDateTimeFormat ?? DEFAULT_INPUT_DATE_TIME_FORMAT,
    }

    function SchedulePublishingStudioProvider(props: ProviderProps) {
      return <ScheduledPublishingProvider {...props} options={resolvedOptions} />
    }

    return {
      name: SCHEDULED_PUBLISHING_NAME,

      document: {
        actions: (prev, context) => resolveDocumentActions(prev, context),
        badges: (prev) => resolveDocumentBadges(prev),
      },

      form: {
        components: {
          input: DocumentBannerInput,
        },
      },

      i18n: {
        bundles: [scheduledPublishingUsEnglishLocaleBundle],
      },

      studio: {
        components: {
          provider: SchedulePublishingStudioProvider,
        },
      },

      tools: (prev) => [
        ...prev,
        {
          name: SCHEDULED_PUBLISHING_TOOL_NAME,
          title: TOOL_TITLE,
          icon: CalendarIcon,
          component: Tool,
          router: route.create('/', [route.create('/state/:state'), route.create('/date/:date')]),
        },
      ],
    }
  },
)

/**
 * The plugin options and the mode from the feature check, as a promise for `use()`, for the
 * whole studio. The upsell provider is mounted in both modes so the tree never waits for the
 * feature check; its dialog reads the mode at the leaf.
 */
function ScheduledPublishingProvider(
  props: ProviderProps & {options: ScheduledPublishingResolvedOptions},
) {
  const {options, ...providerProps} = props
  const mode$ = useScheduledPublishingModeObservable()
  const modePromise = useObservablePromise(mode$)
  useEffect(() => {
    void preloadObservablePromise(mode$)
  }, [mode$])
  useEffect(() => {
    // Preload lazy components (fire-and-forget: the lazy() render reports a failed import)
    void lazyDocumentBannerInput()
  }, [])
  const optionsValue = useMemo(
    () => ({inputDateTimeFormat: options.inputDateTimeFormat}),
    [options.inputDateTimeFormat],
  )

  return (
    <ScheduledPublishingOptionsContext value={optionsValue}>
      <ScheduledPublishingModePromiseContext value={modePromise}>
        <SchedulePublishingUpsellProvider>
          {providerProps.renderDefault(providerProps)}
        </SchedulePublishingUpsellProvider>
      </ScheduledPublishingModePromiseContext>
    </ScheduledPublishingOptionsContext>
  )
}
