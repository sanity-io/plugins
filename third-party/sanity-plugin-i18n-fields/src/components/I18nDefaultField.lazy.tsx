import {ObjectFieldProps} from 'sanity'
import {I18nFieldType, I18nFieldsConfig} from '../types/I18nFields'
import I18nDefaultField from './I18nDefaultField'

export default function I18nDefaultFieldComponent({
  props,
  pluginConfig,
  fieldType,
}: {
  props: ObjectFieldProps
  pluginConfig: I18nFieldsConfig
  fieldType: I18nFieldType
}) {
  return I18nDefaultField(props, pluginConfig, fieldType)
}
