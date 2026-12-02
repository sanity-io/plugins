import {defineLocaleResourceBundle} from 'sanity/i18n'

/**
 * The locale namespace for the scheduled publishing plugin.
 *
 * @public
 */
export const scheduledPublishingLocaleNamespace = 'scheduled-publishing' as const

/**
 * The default locale bundle for the scheduled publishing plugin, which is US English.
 *
 * @internal
 */
export const scheduledPublishingUsEnglishLocaleBundle = defineLocaleResourceBundle({
  locale: 'en-US',
  namespace: scheduledPublishingLocaleNamespace,
  resources: () => import('./resources'),
})
