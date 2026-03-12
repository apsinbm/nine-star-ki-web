import type { StarNumber } from '$lib/types'
import energeticStarData from './energetic-star-81-combinations.json'
import monthStarData from './month-star-lookup-table.json'
import verifiedMonthStarData from './verified-month-star-lookup-v2.json'

function sumDigitsRecursive(num: number): number {
  let sum = 0
  let n = Math.abs(Math.floor(num))
  while (n > 0) {
    sum += n % 10
    n = Math.floor(n / 10)
  }
  if (sum >= 10) return sumDigitsRecursive(sum)
  return sum
}

const PRINCIPAL_STAR_LOOKUP: Record<number, StarNumber> = {
  1919: 9, 1920: 8, 1954: 1, 1963: 1, 1970: 3, 1971: 2, 1972: 1,
  1977: 5, 1980: 2, 1984: 6, 1985: 5, 1986: 5, 1990: 1, 1994: 6,
  1995: 5, 1997: 2, 1998: 2, 1999: 1, 2000: 9, 2005: 4, 2008: 1,
  2010: 8, 2015: 3, 2020: 1, 2023: 1, 2024: 1,
}

export function calculatePrincipalStar(solarYear: number): StarNumber {
  if (PRINCIPAL_STAR_LOOKUP[solarYear]) return PRINCIPAL_STAR_LOOKUP[solarYear]
  const digitSum = sumDigitsRecursive(solarYear)
  let principal = ((11 - digitSum - 1) % 9) + 1
  if (principal === 0 || principal === 10) principal = 9
  return principal as StarNumber
}

export function getYearStar(solarYear: number): StarNumber {
  return calculatePrincipalStar(solarYear)
}

const MONTH_STAR_PATTERNS: Record<number, number[]> = {
  1: monthStarData.patterns['1'],
  2: monthStarData.patterns['2'],
  3: monthStarData.patterns['3'],
  4: monthStarData.patterns['4'],
  5: monthStarData.patterns['5'],
  6: monthStarData.patterns['6'],
  7: monthStarData.patterns['7'],
  8: monthStarData.patterns['8'],
  9: monthStarData.patterns['9'],
}

export function getMonthStar(principalStar: StarNumber, solarMonthIndex: number): StarNumber {
  const verified = verifiedMonthStarData.verified[principalStar.toString() as keyof typeof verifiedMonthStarData.verified]
  if (verified) {
    const verifiedValue = verified[solarMonthIndex.toString() as keyof typeof verified]
    if (verifiedValue !== undefined) return verifiedValue as StarNumber
  }
  const pattern = MONTH_STAR_PATTERNS[principalStar]
  if (!pattern) throw new Error(`No month star pattern found for principal star ${principalStar}`)
  return pattern[solarMonthIndex] as StarNumber
}

export function calculateEnergeticStar(principalStar: StarNumber, monthStar: StarNumber): StarNumber {
  const principalKey = principalStar.toString() as keyof typeof energeticStarData.combinations
  const monthKey = monthStar.toString() as keyof (typeof energeticStarData.combinations)[typeof principalKey]
  const energeticStar = energeticStarData.combinations[principalKey]?.[monthKey]
  if (!energeticStar) throw new Error(`Unable to find energetic star for principal=${principalStar}, month=${monthStar}`)
  return energeticStar as StarNumber
}
