import '@sanity/ui/styles.css'
export {coreConcepts, type CoreConceptId, type CoreConceptsOptions} from './concepts/tours'
export {OnboardingTarget, type OnboardingTargetProps} from './core/OnboardingTarget'
export {
  targetAssetBrowse,
  targetCustom,
  targetDocumentActionsMenu,
  targetDocumentHistory,
  targetDocumentStatus,
  targetDocumentType,
  targetDraftChip,
  targetField,
  targetFieldGroupWithError,
  targetFieldValidationError,
  targetGuidesButton,
  targetImageAltText,
  targetImageCrop,
  targetMediaTool,
  targetNavbar,
  targetNewDocument,
  targetPerspectiveMenu,
  targetPublishButton,
  targetPublishedChip,
  targetReleases,
  targetSearch,
  targetPresence,
  targetTasks,
  targetUnpublishButton,
  targetToolMenu,
  targetValidationErrors,
} from './core/targeting'
export type {
  AutoStart,
  AutoStartContext,
  ConventionFinderOptions,
  FieldGuide,
  OnboardingConfig,
  OnboardingStep,
  OnboardingToolOptions,
  OnboardingTour,
  TourStatus,
} from './core/types'
export {ONBOARDING_NAMESPACE} from './i18n/index'
export type {OnboardingResourceKey} from './i18n/locales/en-US'
export type {LocalizedText} from './i18n/useLocalizedText'
export {useOnboardingTarget} from './core/useOnboardingTarget'
export {useStartTour} from './core/useStartTour'
export {onboardingTool} from './plugin'
