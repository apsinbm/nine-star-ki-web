import type { NineStarKiProfile, CalculationInput } from '$lib/types'
import { calculateNineStarKiProfile, validateCalculationInput, formatProfileShorthand } from './calculation-engine'

export function calculateProfile(input: CalculationInput): NineStarKiProfile {
  const validation = validateCalculationInput(input)
  if (!validation.isValid) throw new Error(validation.error)
  return calculateNineStarKiProfile(input)
}

export function formatProfile(profile: NineStarKiProfile): string {
  return formatProfileShorthand(profile)
}

export function validateInput(input: CalculationInput): { isValid: boolean; error?: string } {
  return validateCalculationInput(input)
}
