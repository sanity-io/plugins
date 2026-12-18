import {AddIcon} from '@sanity/icons/Add'
import {TranslateIcon} from '@sanity/icons/Translate'
import {useCallback} from 'react'
import {
  defineDocumentFieldAction,
  type DocumentFieldActionItem,
  type DocumentFieldActionProps,
  PatchEvent,
  setIfMissing,
  useFormValue,
} from 'sanity'

import {
  type InternationalizedArrayContextProps,
  useInternationalizedArrayContext,
} from '../components/InternationalizedArrayContext'
import {LANGUAGE_FIELD_NAME} from '../constants'
import type {InternationalizedArrayItem} from '../types'
import {checkAllLanguagesArePresent} from '../utils/checkAllLanguagesArePresent'
import {createAddAllTitle} from '../utils/createAddAllTitle'
import {createAddLanguagePatches} from '../utils/createAddLanguagePatches'

const createTranslateFieldActions: (
  fieldActionProps: DocumentFieldActionProps,
  context: InternationalizedArrayContextProps,
) => DocumentFieldActionItem[] = (fieldActionProps, context) =>
  context.languages.map((language) => {
    const {languages, filteredLanguages, onDocumentChange, documentReadOnly} = context
    // oxlint-disable-next-line typescript-eslint/no-unsafe-type-assertion
    const value = useFormValue(fieldActionProps.path) as InternationalizedArrayItem[]
    const disabled =
      documentReadOnly ||
      (value && Array.isArray(value)
        ? Boolean(value?.find((item) => item[LANGUAGE_FIELD_NAME] === language.id))
        : false)
    const hidden = !filteredLanguages.some((f) => f.id === language.id)

    const onAction = useCallback(() => {
      const {schemaType, path} = fieldActionProps

      const addLanguageKeys = [language.id]
      const patches = createAddLanguagePatches({
        addLanguageKeys,
        schemaTypeName: schemaType.name,
        languages,
        filteredLanguages,
        value,
        path,
      })

      onDocumentChange(PatchEvent.from([setIfMissing([], path), ...patches]))
    }, [language.id, value, onDocumentChange, languages, filteredLanguages])

    return {
      type: 'action',
      icon: AddIcon,
      onAction,
      title: language.title,
      hidden,
      disabled,
    }
  })

const AddMissingTranslationsFieldAction: (
  fieldActionProps: DocumentFieldActionProps,
  context: InternationalizedArrayContextProps,
) => DocumentFieldActionItem = (
  fieldActionProps,
  {languages, filteredLanguages, onDocumentChange, documentReadOnly},
) => {
  // oxlint-disable-next-line typescript-eslint/no-unsafe-type-assertion
  const value = useFormValue(fieldActionProps.path) as InternationalizedArrayItem[]
  const disabled = documentReadOnly || (value && value.length === filteredLanguages.length)
  const hidden = checkAllLanguagesArePresent(filteredLanguages, value)

  const onAction = useCallback(() => {
    const {schemaType, path} = fieldActionProps

    const addLanguageKeys: string[] = []
    const patches = createAddLanguagePatches({
      addLanguageKeys,
      schemaTypeName: schemaType.name,
      languages,
      filteredLanguages,
      value,
      path,
    })

    onDocumentChange(PatchEvent.from([setIfMissing([], path), ...patches]))
  }, [fieldActionProps, filteredLanguages, languages, onDocumentChange, value])

  return {
    type: 'action',
    icon: AddIcon,
    onAction,
    title: createAddAllTitle(value, filteredLanguages),
    disabled,
    hidden,
  }
}

export const internationalizedArrayFieldAction = defineDocumentFieldAction({
  name: 'internationalizedArray',
  useAction(fieldActionProps) {
    const isInternationalizedArrayField =
      fieldActionProps?.schemaType?.type?.name.startsWith('internationalizedArray')
    const context = useInternationalizedArrayContext()

    const translateFieldActions = createTranslateFieldActions(fieldActionProps, context)

    return {
      type: 'group',
      icon: TranslateIcon,
      title: 'Add Translation',
      renderAsButton: true,
      children: isInternationalizedArrayField
        ? [...translateFieldActions, AddMissingTranslationsFieldAction(fieldActionProps, context)]
        : [],
      hidden: !isInternationalizedArrayField,
    }
  },
})
