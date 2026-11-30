import {type ValidationMarker} from '@sanity/types'
import {type ButtonTone} from '@sanity/ui'
import {useMemo} from 'react'

import {type ValidationStatus} from '../types'

// Same as the `@sanity/types` helpers, which `sanity` exports from different entries on v6 and v7
export function isValidationErrorMarker(marker: ValidationMarker): boolean {
  return marker.level === 'error'
}

export function isValidationWarningMarker(marker: ValidationMarker): boolean {
  return marker.level === 'warning'
}

export function isValidationInfoMarker(marker: ValidationMarker): boolean {
  return marker.level === 'info'
}

export const EMPTY_VALIDATION_STATUS: ValidationStatus = {
  validation: [],
  isValidating: false,
}

interface ValidationState {
  markers: ValidationMarker[]
  validationTone: ButtonTone
  hasError: boolean
  hasWarning: boolean
}

function getValidationState(
  validationMarkers: ValidationMarker[] = EMPTY_VALIDATION_STATUS.validation,
): ValidationState {
  const hasError = validationMarkers.filter(isValidationErrorMarker).length > 0
  const hasWarning = validationMarkers.filter(isValidationWarningMarker).length > 0

  let validationTone: ButtonTone = 'default'
  if (hasWarning) {
    validationTone = 'default' //not using 'caution' for now
  }
  if (hasError) {
    validationTone = 'critical'
  }

  return {
    markers: validationMarkers,
    validationTone,
    hasError,
    hasWarning,
  }
}

export function useValidationState(markers: ValidationMarker[]): ValidationState {
  return useMemo(() => getValidationState(markers), [markers])
}
