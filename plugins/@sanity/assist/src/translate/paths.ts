// oxlint-disable no-accumulating-spread
import {extractWithPath} from '@sanity/mutator'
import {isKeySegment} from '@sanity/types'
import {
  isDocumentSchemaType,
  isObjectSchemaType,
  type ObjectField,
  type ObjectSchemaType,
  type Path,
  pathToString,
  type SanityDocumentLike,
  type SchemaType,
} from 'sanity'
import {isRecord} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'

import {randomKey} from '../_lib/randomKey'
import {isSchemaAssistEnabled} from '../helpers/assistSupported'
import type {DocumentMember, TranslationOutput, TranslationOutputsFunction} from './types'

export interface FieldLanguageMap {
  inputLanguageId: string
  inputPath: Path
  outputs: TranslationOutput[]
  relativeLanguagePath?: Path
}

const DEFAULT_MAX_DEPTH = 6
const ABSOLUTE_MAX_DEPTH = 50

export function getDocumentMembersFlat(
  doc: SanityDocumentLike,
  schemaType: ObjectSchemaType,
  maxDepth = DEFAULT_MAX_DEPTH,
) {
  if (!isDocumentSchemaType(schemaType)) {
    console.error(`Schema type is not a document`)
    return []
  }

  // A locked document has no writable fields to translate.
  if (isStaticAssistLocked(schemaType)) {
    return []
  }

  return extractPaths(doc, schemaType, [], Math.min(maxDepth, ABSOLUTE_MAX_DEPTH))
}

/**
 * Literal `readOnly` / `hidden` fields are skipped by AI Assist, and
 * `options.aiAssist.exclude` drops the field from the serialized schema.
 * Translate fields sends an explicit path map, so these fields must be left
 * out here. Otherwise the API overwrites them (and can write a value that
 * fails validation), or fails because the excluded field has no schema.
 * Conditional (`function`) readOnly/hidden is reported separately via
 * conditionalMembers and is not treated as locked here.
 */
function isStaticAssistLocked(schemaType: SchemaType): boolean {
  return (
    schemaType.readOnly === true || schemaType.hidden === true || !isSchemaAssistEnabled(schemaType)
  )
}

/**
 * A fieldset's literal `hidden` / `readOnly` is not copied onto `field.type`.
 * Schema serialization overlays fieldset `hidden` onto each child; translation
 * must do the same, and also honor a read-only fieldset, or those children
 * stay in the field language map.
 * A function on the fieldset stays conditional and is not treated as locked.
 */
function isFieldLockedForTranslation(parent: ObjectSchemaType, field: ObjectField): boolean {
  const fieldset = field.fieldset
    ? parent.fieldsets?.find((candidate) => !candidate.single && candidate.name === field.fieldset)
    : undefined
  if (fieldset && !fieldset.single && (fieldset.hidden === true || fieldset.readOnly === true)) {
    return true
  }
  return isStaticAssistLocked(field.type)
}

type MembersByPath = Map<string, DocumentMember>

/** Members keyed by their path string. The first member wins for a duplicate path. */
function indexMembersByPath(documentMembers: DocumentMember[]): MembersByPath {
  const membersByPath: MembersByPath = new Map()
  for (const member of documentMembers) {
    const key = pathToString(member.path)
    if (!membersByPath.has(key)) {
      membersByPath.set(key, member)
    }
  }
  return membersByPath
}

function outputTargetsLockedField(
  documentSchema: ObjectSchemaType,
  outputPath: Path,
  membersByPath: MembersByPath,
): boolean {
  return schemaPathLocked(documentSchema, outputPath, membersByPath, [])
}

/**
 * `outputPath` is a full document path. A custom output function can point at
 * a different object than the source field, so the lock check walks from the
 * document schema and applies field and fieldset locks along that path.
 * Keyed array items use the existing item's `_type` from the array value.
 * When the item is not in the document yet, the output is dropped if any
 * candidate item type is locked.
 */
function schemaPathLocked(
  current: SchemaType,
  path: Path,
  membersByPath: MembersByPath,
  walked: Path,
): boolean {
  const segment = path[0]
  if (segment === undefined) {
    return false
  }
  const rest = path.slice(1)
  const nextWalked = [...walked, segment]

  if (typeof segment === 'string') {
    if (!isObjectSchemaType(current)) {
      return false
    }
    const field = current.fields.find((candidate) => candidate.name === segment)
    if (!field) {
      return false
    }
    if (isFieldLockedForTranslation(current, field)) {
      return true
    }
    return schemaPathLocked(field.type, rest, membersByPath, nextWalked)
  }

  if (
    (isKeySegment(segment) || typeof segment === 'number') &&
    current.jsonType === 'array' &&
    'of' in current
  ) {
    const itemType = arrayItemSchema(current, nextWalked, membersByPath)
    if (itemType) {
      return (
        isStaticAssistLocked(itemType) ||
        schemaPathLocked(itemType, rest, membersByPath, nextWalked)
      )
    }
    const itemTypes = current.of.filter((item) => isObjectSchemaType(item) || rest.length === 0)
    if (itemTypes.length === 0) {
      return false
    }
    return itemTypes.some(
      (item) =>
        isStaticAssistLocked(item) || schemaPathLocked(item, rest, membersByPath, nextWalked),
    )
  }

  return false
}

function arrayItemSchema(
  arraySchema: SchemaType & {of: SchemaType[]},
  itemPath: Path,
  membersByPath: MembersByPath,
): SchemaType | undefined {
  const member = membersByPath.get(pathToString(itemPath))
  if (member) {
    return member.schemaType
  }

  const parent = membersByPath.get(pathToString(itemPath.slice(0, -1)))
  if (!parent || !Array.isArray(parent.value)) {
    return undefined
  }

  const segment = itemPath.at(-1)
  if (segment === undefined) {
    return undefined
  }
  const item = isKeySegment(segment)
    ? parent.value.find((entry) => isRecord(entry) && entry['_key'] === segment._key)
    : typeof segment === 'number'
      ? parent.value[segment]
      : undefined
  if (!isRecord(item)) {
    return undefined
  }
  if (typeof item['_type'] === 'string') {
    return arraySchema.of.find((candidate) => candidate.name === item['_type'])
  }
  return arraySchema.of.length === 1 ? arraySchema.of[0] : undefined
}

function extractPaths(
  doc: SanityDocumentLike,
  schemaType: ObjectSchemaType,
  path: Path,
  maxDepth: number,
): DocumentMember[] {
  if (path.length >= maxDepth) {
    return []
  }

  return schemaType.fields.reduce<DocumentMember[]>((acc, field) => {
    const fieldPath = [...path, field.name]
    const fieldSchema = field.type
    const parentValue = path.length ? extractWithPath(pathToString(path), doc)[0]?.value : doc
    const value = isRecord(parentValue) ? parentValue[field.name] : undefined

    if (value === undefined || value === null || isFieldLockedForTranslation(schemaType, field)) {
      return acc
    }

    const thisFieldWithPath: DocumentMember = {
      path: fieldPath,
      name: field.name,
      schemaType: fieldSchema,
      value,
      parentValue,
    }

    if (fieldSchema.jsonType === 'object') {
      const innerFields = extractPaths(doc, fieldSchema, fieldPath, maxDepth)

      return [...acc, thisFieldWithPath, ...innerFields]
    } else if (
      fieldSchema.jsonType === 'array' &&
      fieldSchema.of.length &&
      fieldSchema.of.some((item) => 'fields' in item) &&
      // no reason to drill into arrays if the item fields will be culled by maxDepth, ie we need 1 extra path headroom
      path.length + 1 < maxDepth
    ) {
      const {value: arrayValue} = extractWithPath(pathToString(fieldPath), doc)[0] ?? {}

      let arrayPaths: DocumentMember[] = []
      // oxlint-disable-next-line no-unsafe-type-assertion
      if ((arrayValue as any)?.length) {
        // oxlint-disable-next-line no-unsafe-type-assertion
        for (const item of arrayValue as any[]) {
          const itemPath = [...fieldPath, {_key: item._key}]
          let itemSchema = fieldSchema.of.find((t) => t.name === item._type)
          if (!item._type) {
            itemSchema = fieldSchema.of[0]
            console.warn(
              'Array item is missing _type - using the first defined type in the array.of schema',
              {
                itemPath,
                item,
                itemSchema,
              },
            )
          }
          if (item._key && itemSchema && !isStaticAssistLocked(itemSchema)) {
            const innerFields = extractPaths(
              doc,
              // oxlint-disable-next-line no-unsafe-type-assertion
              itemSchema as ObjectSchemaType,
              itemPath,
              maxDepth,
            )
            const arrayMember = {
              path: itemPath,
              name: item._key,
              schemaType: itemSchema,
              value: item,
              parentValue: arrayValue,
            }
            arrayPaths = [...arrayPaths, arrayMember, ...innerFields]
          }
        }
      }

      return [...acc, thisFieldWithPath, ...arrayPaths]
    }

    return [...acc, thisFieldWithPath]
  }, [])
}

type InternationalizedArrayItemValue = {
  language?: string // Available in >=v5
  _key?: string // In <v5 this represents the language identifier
  value?: unknown
}

const isInternationalizedArrayItemValue = (
  value: unknown,
): value is InternationalizedArrayItemValue =>
  typeof value === 'object' && value !== null && ('language' in value || '_key' in value)

export const defaultLanguageOutputs: TranslationOutputsFunction = function (
  member,
  enclosingType,
  translateFromLanguageId,
  translateToLanguageIds,
) {
  if (
    member.schemaType.jsonType === 'object' &&
    member.schemaType.name.startsWith('internationalizedArray') &&
    isInternationalizedArrayItemValue(member.value)
  ) {
    const isV5InternationalizedArrayItem = member.value.language !== undefined

    if (isV5InternationalizedArrayItem) {
      const language = member.value.language
      return language === translateFromLanguageId
        ? translateToLanguageIds.map((translateToId) => {
            const outputPathKey =
              (Array.isArray(member.parentValue)
                ? member.parentValue
                : ([] as InternationalizedArrayItemValue[])
              )
                // Uses parent value to verify if the item is already translated to the target language and reuse the key if it is
                .find((item) => item.language === translateToId)?._key || randomKey()

            return {
              id: translateToId,
              outputPath: [...member.path.slice(0, -1), {_key: outputPathKey}],
            }
          })
        : undefined
    }

    const pathEnd = member.path.slice(-1)

    const language = pathEnd[0] && isKeySegment(pathEnd[0]) ? pathEnd[0]._key : null
    return language === translateFromLanguageId
      ? translateToLanguageIds.map((translateToId) => ({
          id: translateToId,
          outputPath: [...member.path.slice(0, -1), {_key: translateToId}],
        }))
      : undefined
  }

  if (enclosingType.jsonType === 'object' && enclosingType.name.startsWith('locale')) {
    return translateFromLanguageId === member.name
      ? translateToLanguageIds.map((translateToId) => ({
          id: translateToId,
          outputPath: [...member.path.slice(0, -1), translateToId],
        }))
      : undefined
  }

  return undefined
}

export function getFieldLanguageMap(
  documentSchema: ObjectSchemaType,
  documentMembers: DocumentMember[],
  translateFromLanguageId: string,
  outputLanguageIds: string[],
  langFn: TranslationOutputsFunction,
): FieldLanguageMap[] {
  const translationMaps: FieldLanguageMap[] = []
  const membersByPath = indexMembersByPath(documentMembers)
  for (const member of documentMembers) {
    const parentPath = member.path.slice(0, -1)
    const enclosingType = membersByPath.get(pathToString(parentPath))?.schemaType ?? documentSchema

    const isV5InternationalizedArrayItem =
      member.schemaType.jsonType === 'object' &&
      member.schemaType.name.startsWith('internationalizedArray') &&
      isInternationalizedArrayItemValue(member.value) &&
      member.value.language !== undefined

    const translations = langFn(
      member,
      enclosingType,
      translateFromLanguageId,
      outputLanguageIds,
    )?.filter(
      (translation) =>
        translation.id !== translateFromLanguageId &&
        !outputTargetsLockedField(documentSchema, translation.outputPath, membersByPath),
    )

    if (translations?.length) {
      translationMaps.push({
        inputLanguageId: translateFromLanguageId,
        inputPath: member.path,
        outputs: translations,
        ...(isV5InternationalizedArrayItem ? {relativeLanguagePath: ['language']} : {}),
      })
    }
  }

  return translationMaps
}

/** Maps whose input is the translate path or a field under it. */
export function fieldLanguageMapsUnderPath(
  maps: FieldLanguageMap[],
  basePath: Path,
): FieldLanguageMap[] {
  const prefix = pathToString(basePath)
  if (!prefix) {
    return maps
  }
  return maps.filter((map) => {
    const path = pathToString(map.inputPath)
    return path === prefix || path.startsWith(`${prefix}.`) || path.startsWith(`${prefix}[`)
  })
}

/** Keep only outputs for the selected languages, and drop maps that then have none. */
export function fieldLanguageMapsForLanguages(
  maps: FieldLanguageMap[],
  languageIds: readonly string[],
): FieldLanguageMap[] {
  const selected = new Set(languageIds)
  return maps.flatMap((map) => {
    const outputs = map.outputs.filter((output) => selected.has(output.id))
    return outputs.length ? [{...map, outputs}] : []
  })
}
