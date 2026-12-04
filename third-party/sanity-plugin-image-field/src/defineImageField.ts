import {
  defineField,
  type ImageDefinition,
  type ImageOptions,
  type ImageValue,
} from "sanity"
import { ImageFieldInput } from "./LazyImageFieldInput"
import {
  describeAspectRatio,
  describeDimensions,
  dimensionsAtLeast,
  ratioMatchesConstraint,
  resolveAspectRatio,
} from "./cropMath"
import { validateAspectRatio, validateMinimumDimensions } from "./utils"
import { croppedDimensionsFromValue } from "./imageUrl"
import {
  assetRefMatchesAllowedFormats,
  describeAllowedFormats,
  normalizeAllowedFormats,
} from "./upload"
import {
  type ImageFieldOptions,
  type ImageFormat,
  type MinimumDimensions,
  type ResolvedImageFieldConfig,
} from "./types"

/**
 * Parameters for {@link defineImageField}. It is an image field definition
 * without `type` and `components`, which {@link defineImageField} sets. The
 * {@link ImageFieldOptions} constraints are added as top-level props. They are
 * not accepted under `options.imageField`; that key is reserved for the output
 * {@link defineImageField} writes. A `validation` builder is optional. When
 * given, it is merged with the rules derived from the constraints, not replaced
 * by them.
 */
export type DefineImageFieldParams = Omit<
  ImageDefinition,
  "type" | "components" | "options"
> &
  ImageFieldOptions & {
    /**
     * Native Sanity image options such as `hotspot`, `accept`, and `sources`.
     * The image-field constraints go in the top-level props, so `imageField` is
     * omitted here.
     */
    options?: Omit<ImageOptions, "imageField">
  }

/**
 * Builder for an image field that uses {@link ImageFieldInput}. It sets
 * `components.input` and writes the constraints to `options.imageField`. It also
 * builds document-level `validation` from `requiredDimensions`,
 * `recommendedDimensions`, and `aspectRatio`. {@link ImageFieldInput} on its own
 * does not build that validation. A supplied `validation` is merged with those
 * derived rules, not replaced.
 *
 * The result goes in a `fields: [...]` array.
 *
 * @example
 * ```ts
 * defineType({
 *   name: "page",
 *   type: "document",
 *   fields: [
 *     defineImageField({
 *       name: "hero",
 *       title: "Hero image",
 *       aspectRatio: { min: 4 / 3, max: 16 / 9 },
 *       recommendedDimensions: { width: 1600, height: 900 },
 *       requiredDimensions: { width: 800, height: 450 },
 *       validation: (Rule) => Rule.required(),
 *     }),
 *   ],
 * })
 * ```
 */
export const defineImageField = ({
  allowedFormats,
  aspectRatio,
  recommendedDimensions,
  requiredDimensions,
  options,
  validation,
  ...overrides
}: DefineImageFieldParams) => {
  if (options && "imageField" in options) {
    throw new Error(
      "defineImageField does not read options.imageField. Pass allowedFormats, aspectRatio, recommendedDimensions, and requiredDimensions as top-level props instead."
    )
  }

  const normalizedAllowedFormats =
    allowedFormats === undefined
      ? undefined
      : normalizeAllowedFormats(allowedFormats)

  if (
    normalizedAllowedFormats !== undefined &&
    normalizedAllowedFormats.length === 0
  ) {
    throw new Error("allowedFormats must not be an empty array.")
  }

  if (aspectRatio !== undefined) {
    validateAspectRatio(aspectRatio)
  }

  if (recommendedDimensions !== undefined) {
    validateMinimumDimensions("recommendedDimensions", recommendedDimensions)
  }

  if (requiredDimensions !== undefined) {
    validateMinimumDimensions("requiredDimensions", requiredDimensions)
  }

  const imageField: ImageFieldOptions = {
    allowedFormats: normalizedAllowedFormats,
    aspectRatio,
    recommendedDimensions,
    requiredDimensions,
  }

  return defineField({
    ...overrides,
    type: "image",
    options: { ...options, imageField },
    components: { input: ImageFieldInput },
    validation: (rule, context) => {
      const rules: ReturnType<typeof rule.required>[] = []

      if (normalizedAllowedFormats) {
        rules.push(
          rule.custom((value: ImageValue | undefined) =>
            validateImageFormat(value, normalizedAllowedFormats)
          )
        )
      }

      if (requiredDimensions) {
        rules.push(
          rule.custom((value: ImageValue | undefined) =>
            validateCroppedSize(value, requiredDimensions, "error")
          )
        )
      }

      if (recommendedDimensions) {
        rules.push(
          rule
            .custom((value: ImageValue | undefined) =>
              validateCroppedSize(value, recommendedDimensions, "warning")
            )
            .warning()
        )
      }

      if (aspectRatio !== undefined) {
        const config = resolveAspectRatio(aspectRatio)
        rules.push(
          rule.custom((value: ImageValue | undefined) =>
            validateCropAspectRatio(value, config)
          )
        )
      }

      if (validation) {
        const userRules = validation(rule, context)
        rules.push(...(Array.isArray(userRules) ? userRules : [userRules]))
      }
      return rules
    },
  })
}

const validateImageFormat = (
  value: ImageValue | undefined,
  allowedFormats: readonly ImageFormat[]
): true | string => {
  if (assetRefMatchesAllowedFormats(value?.asset?._ref, allowedFormats)) {
    return true
  }

  return `Image must use ${describeAllowedFormats(allowedFormats)} format`
}

/**
 * Check the cropped image dimensions against the given limits. Returns true when
 * there is no asset or when the asset dimensions are unknown. An empty field
 * passes unless a separate `required` rule rejects it.
 */
const validateCroppedSize = (
  value: ImageValue | undefined,
  threshold: MinimumDimensions,
  level: "error" | "warning"
): true | string => {
  const dimensions = croppedDimensionsFromValue(value)
  if (!dimensions || dimensionsAtLeast(dimensions, threshold)) {
    return true
  }
  const verb = level === "warning" ? "should" : "must"
  const suffix = level === "warning" ? " for best results" : ""
  return `Cropped image ${verb} be at least ${describeDimensions(threshold)}${suffix}`
}

/**
 * Check the cropped image ratio against the field's aspect-ratio constraint.
 * Returns true when there is no asset or when the asset dimensions are unknown.
 * An uncropped value is checked against its source ratio, which nudges the
 * editor to crop when the source is off the constraint.
 */
const validateCropAspectRatio = (
  value: ImageValue | undefined,
  config: ResolvedImageFieldConfig
): true | string => {
  const dimensions = croppedDimensionsFromValue(value)
  if (!dimensions) {
    return true
  }
  if (ratioMatchesConstraint(dimensions.width / dimensions.height, config)) {
    return true
  }
  return `Cropped image must use a ${describeAspectRatio(config)} aspect ratio`
}
