import {gtSanityExample} from './gt-sanity'
import {sanityLighthouseExample} from './sanity-lighthouse-plugin'
import {aiInputExample} from './sanity-plugin-ai-input'
import {allInOneAccessibilityExample} from './sanity-plugin-all-in-one-accessibility'
import {assetSourceOpenaiExample} from './sanity-plugin-asset-source-openai'
import {autocompleteInputExample} from './sanity-plugin-autocomplete-input'
import {availabilityExample} from './sanity-plugin-availability'
import {bulkActionsTableExample} from './sanity-plugin-bulk-actions-table'
import {bulkDeleteExample} from './sanity-plugin-bulk-delete'
import {chatgptAssistExample} from './sanity-plugin-chatgpt-assist'
import {cincopaUploaderExample} from './sanity-plugin-cincopa-uploader'
import {colorInputExample} from './sanity-plugin-color-input'
import {computedFieldExample} from './sanity-plugin-computed-field'
import {documentReferenceByExample} from './sanity-plugin-document-reference-by'
import {editorOnboardingExample} from './sanity-plugin-editor-onboarding'
import {fieldworkExample} from './sanity-plugin-fieldwork'
import {geminiAiImagesExample} from './sanity-plugin-gemini-ai-images'
import {graphiqlExample} from './sanity-plugin-graphiql'
import type {ThirdPartyExample} from './types'

/** Batch B of the SAPP-5002 rehearsal, see `dev/third-party-harness/plugins.json` */
export const batchB: ThirdPartyExample[] = [
  gtSanityExample,
  sanityLighthouseExample,
  aiInputExample,
  allInOneAccessibilityExample,
  assetSourceOpenaiExample,
  autocompleteInputExample,
  availabilityExample,
  bulkActionsTableExample,
  bulkDeleteExample,
  chatgptAssistExample,
  cincopaUploaderExample,
  colorInputExample,
  computedFieldExample,
  documentReferenceByExample,
  editorOnboardingExample,
  fieldworkExample,
  geminiAiImagesExample,
  graphiqlExample,
]
