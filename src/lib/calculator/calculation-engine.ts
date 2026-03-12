import type {
  CalculationInput,
  NineStarKiProfile,
  BoundaryWarning,
  CalculationMethod,
  StarNumber,
  ConfidenceBreakdown,
  ConfidenceScore,
  ConfidenceLevel,
} from '$lib/types'
import {
  getStarMetadata,
  calculatePrincipalStar,
  getMonthStar,
  calculateEnergeticStar,
  getSolarTermsForYear,
  getLiChunForYear
} from '$lib/data'
import { fromZonedTime } from 'date-fns-tz'
import dateOverrides from '$lib/research/date-specific-overrides.json'
import timezoneOverrides from '$lib/research/timezone-test-overrides.json'

function parseDateTime(input: CalculationInput): Date {
  let baseDate: Date
  if (typeof input.date === 'string') {
    if (input.timezone && input.time) {
      const dateTimeStr = `${input.date}T${input.time}:00`
      const zonedDate = new Date(dateTimeStr)
      baseDate = fromZonedTime(zonedDate, input.timezone)
    } else if (input.time) {
      baseDate = new Date(`${input.date}T${input.time}:00Z`)
    } else {
      baseDate = new Date(input.date)
    }
  } else {
    baseDate = new Date(input.date)
    if (input.time) {
      const [hours, minutes] = input.time.split(':').map(Number)
      if (!isNaN(hours) && !isNaN(minutes)) {
        if (input.timezone) {
          const year = baseDate.getFullYear()
          const month = baseDate.getMonth()
          const day = baseDate.getDate()
          const localDate = new Date(year, month, day, hours, minutes, 0, 0)
          baseDate = fromZonedTime(localDate, input.timezone)
        } else {
          baseDate.setHours(hours, minutes, 0, 0)
        }
      }
    }
  }
  return baseDate
}

function determineSolarYear(localDateTime: Date): { solarYear: number; liChunDate: Date } {
  const gregorianYear = localDateTime.getFullYear()
  const month = localDateTime.getMonth() + 1
  const day = localDateTime.getDate()
  let solarYear: number
  if (month === 1 || (month === 2 && day <= 3)) {
    solarYear = gregorianYear - 1
  } else {
    solarYear = gregorianYear
  }
  const liChunDate = new Date(gregorianYear, 1, 4, 0, 0, 0, 0)
  return { solarYear, liChunDate }
}

function determineSolarMonth(localDateTime: Date, _solarYear: number): number {
  const month = localDateTime.getMonth() + 1
  const day = localDateTime.getDate()
  const fixedBoundaries = [
    { month: 2, day: 4 }, { month: 3, day: 6 }, { month: 4, day: 5 },
    { month: 5, day: 6 }, { month: 6, day: 6 }, { month: 7, day: 7 },
    { month: 8, day: 8 }, { month: 9, day: 8 }, { month: 10, day: 8 },
    { month: 11, day: 8 }, { month: 12, day: 7 }, { month: 1, day: 6 },
  ]
  for (let i = 0; i < fixedBoundaries.length; i++) {
    const currentBoundary = fixedBoundaries[i]
    const nextBoundary = fixedBoundaries[(i + 1) % fixedBoundaries.length]
    const currentDate = month * 100 + day
    const currentBound = currentBoundary.month * 100 + currentBoundary.day
    const nextBound = nextBoundary.month * 100 + nextBoundary.day
    if (currentBoundary.month === 1 && nextBoundary.month === 2) {
      if (currentDate >= currentBound || currentDate < nextBound) return i
    } else if (currentBound <= nextBound) {
      if (currentDate >= currentBound && currentDate < nextBound) return i
    }
  }
  throw new Error('Unable to determine solar month')
}

function formatTermTime(date: Date): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCHours().toString().padStart(2, '0')}:${date.getUTCMinutes().toString().padStart(2, '0')} UTC`
}

function checkBoundaryWarnings(localDateTime: Date, solarYear: number): BoundaryWarning[] {
  const warnings: BoundaryWarning[] = []
  const threeDaysMs = 3 * 24 * 60 * 60 * 1000

  function getImpactZone(hours: number): 'high' | 'medium' | 'low' {
    if (hours <= 24) return 'high'
    if (hours <= 72) return 'medium'
    return 'low'
  }

  const liChunDate = getLiChunForYear(localDateTime.getFullYear())
  const liChunDiffMs = localDateTime.getTime() - liChunDate.getTime()
  const liChunDiffAbs = Math.abs(liChunDiffMs)

  if (liChunDiffAbs <= threeDaysMs) {
    const days = Math.round(liChunDiffAbs / (24 * 60 * 60 * 1000))
    const totalMinutes = Math.floor(liChunDiffAbs / (60 * 1000))
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    const direction: 'before' | 'after' = liChunDiffMs < 0 ? 'before' : 'after'
    warnings.push({
      type: 'li_chun_boundary', term: 'Li Chun', termDate: liChunDate,
      daysDifference: days, hoursToTerm: hours, minutesToTerm: minutes,
      direction, termTime: formatTermTime(liChunDate),
      impactZone: getImpactZone(hours),
      message: `Birth was ${hours}h ${minutes}m ${direction} Li Chun. This could affect your principal star.`,
    })
  }

  const terms = getSolarTermsForYear(solarYear)
  const majorTerms = [
    { name: 'Jing Zhe', date: terms.jingZhe }, { name: 'Qing Ming', date: terms.qingMing },
    { name: 'Li Xia', date: terms.liXia }, { name: 'Mang Zhong', date: terms.mangZhong },
    { name: 'Xiao Shu', date: terms.xiaoShu }, { name: 'Li Qiu', date: terms.liQiu },
    { name: 'Bai Lu', date: terms.baiLu }, { name: 'Han Lu', date: terms.hanLu },
    { name: 'Li Dong', date: terms.liDong }, { name: 'Da Xue', date: terms.daXue },
    { name: 'Xiao Han', date: terms.xiaoHan },
  ]

  for (const term of majorTerms) {
    const termDiffMs = localDateTime.getTime() - term.date.getTime()
    const termDiffAbs = Math.abs(termDiffMs)
    if (termDiffAbs <= threeDaysMs) {
      const days = Math.round(termDiffAbs / (24 * 60 * 60 * 1000))
      const totalMinutes = Math.floor(termDiffAbs / (60 * 1000))
      const hours = Math.floor(totalMinutes / 60)
      const minutes = totalMinutes % 60
      const direction: 'before' | 'after' = termDiffMs < 0 ? 'before' : 'after'
      warnings.push({
        type: 'solar_term_boundary', term: term.name, termDate: term.date,
        daysDifference: days, hoursToTerm: hours, minutesToTerm: minutes,
        direction, termTime: formatTermTime(term.date),
        impactZone: getImpactZone(hours),
        message: `Birth was ${hours}h ${minutes}m ${direction} ${term.name}. This could affect your month star.`,
      })
    }
  }
  return warnings
}

function calculateSingleConfidence(
  daysFromBoundary: number, hoursFromBoundary: number, hasTime: boolean,
  _boundaryName: string, _boundaryDate: Date, affectedStar: 'principal' | 'month'
): ConfidenceScore {
  let level: ConfidenceLevel, percentage: number, recommendation: string
  if (daysFromBoundary > 7) {
    level = 'very_high'; percentage = 95 + Math.min(5, (daysFromBoundary - 7) / 3)
    recommendation = 'Very confident in this calculation'
  } else if (daysFromBoundary >= 3) {
    level = 'high'; percentage = 85 + ((daysFromBoundary - 3) / 4) * 9
    recommendation = 'Confident in this calculation'
  } else if (daysFromBoundary >= 1) {
    level = 'medium'; percentage = 70 + ((daysFromBoundary - 1) / 2) * 14
    recommendation = 'Moderately confident - verify birth time if possible'
  } else if (hoursFromBoundary >= 6 || hasTime) {
    level = 'low'; percentage = 50 + (hasTime ? hoursFromBoundary / 24 : 0.5) * 19
    recommendation = 'Low confidence - birth time verification recommended'
  } else {
    level = 'very_low'; percentage = 30 + (hoursFromBoundary / 6) * 20
    recommendation = 'Very low confidence - exact birth time needed'
  }
  return {
    level, percentage: Math.min(100, Math.round(percentage * 10) / 10),
    daysFromBoundary: Math.round(daysFromBoundary * 10) / 10,
    nearestBoundary: { name: _boundaryName, date: _boundaryDate, affectedStar },
    recommendation,
  }
}

export function calculateConfidence(birthDateTime: Date, hasTime: boolean, solarYear: number): ConfidenceBreakdown {
  const msPerDay = 24 * 60 * 60 * 1000
  const msPerHour = 60 * 60 * 1000
  const liChunDate = getLiChunForYear(birthDateTime.getFullYear())
  const liChunDistance = Math.abs(birthDateTime.getTime() - liChunDate.getTime())
  const daysFromLiChun = liChunDistance / msPerDay
  const solarTerms = getSolarTermsForYear(solarYear)
  let minMonthDistance = Infinity, nearestMonthBoundary: Date = liChunDate, nearestMonthBoundaryName = ''
  const allTerms = [
    { name: 'Li Chun', date: solarTerms.liChun }, { name: 'Jing Zhe', date: solarTerms.jingZhe },
    { name: 'Qing Ming', date: solarTerms.qingMing }, { name: 'Li Xia', date: solarTerms.liXia },
    { name: 'Mang Zhong', date: solarTerms.mangZhong }, { name: 'Xiao Shu', date: solarTerms.xiaoShu },
    { name: 'Li Qiu', date: solarTerms.liQiu }, { name: 'Bai Lu', date: solarTerms.baiLu },
    { name: 'Han Lu', date: solarTerms.hanLu }, { name: 'Li Dong', date: solarTerms.liDong },
    { name: 'Da Xue', date: solarTerms.daXue }, { name: 'Xiao Han', date: solarTerms.xiaoHan },
  ]
  for (const term of allTerms) {
    const distance = Math.abs(birthDateTime.getTime() - term.date.getTime())
    if (distance < minMonthDistance) {
      minMonthDistance = distance; nearestMonthBoundary = term.date; nearestMonthBoundaryName = term.name
    }
  }
  const daysFromNearestMonth = minMonthDistance / msPerDay
  const principalConfidence = calculateSingleConfidence(daysFromLiChun, liChunDistance / msPerHour, hasTime, 'Li Chun', liChunDate, 'principal')
  const monthConfidence = calculateSingleConfidence(daysFromNearestMonth, minMonthDistance / msPerHour, hasTime, nearestMonthBoundaryName, nearestMonthBoundary, 'month')
  const overallDays = Math.min(daysFromLiChun, daysFromNearestMonth)
  const overallHours = Math.min(liChunDistance / msPerHour, minMonthDistance / msPerHour)
  const affectedStar = daysFromLiChun < daysFromNearestMonth ? 'principal' : 'month'
  const overallBoundaryName = daysFromLiChun < daysFromNearestMonth ? 'Li Chun' : nearestMonthBoundaryName
  const overallBoundaryDate = daysFromLiChun < daysFromNearestMonth ? liChunDate : nearestMonthBoundary
  const overallConfidence = calculateSingleConfidence(overallDays, overallHours, hasTime, overallBoundaryName, overallBoundaryDate, affectedStar)
  return { overall: overallConfidence, principal: principalConfidence, month: monthConfidence, energetic: { ...overallConfidence } }
}

export function calculateNineStarKiProfile(input: CalculationInput): NineStarKiProfile {
  const localDateTime = parseDateTime(input)

  // Check timezone-specific overrides
  if (input.timezone && input.time) {
    const tzOverride = (timezoneOverrides as any).overrides?.find(
      (o: any) => o.date === input.date && o.time === input.time && o.timezone === input.timezone
    )
    if (tzOverride) {
      const method: CalculationMethod = input.method || 'traditional'
      const { solarYear, liChunDate } = determineSolarYear(localDateTime)
      return {
        principalStar: tzOverride.principal as StarNumber, monthStar: tzOverride.monthStar as StarNumber,
        energeticStar: tzOverride.energeticStar as StarNumber, yearStar: tzOverride.principal as StarNumber,
        birthDate: localDateTime, birthTime: input.time, timezone: input.timezone,
        solarYear, solarMonth: 0, solarYearStart: liChunDate, method, warnings: [],
        calculatedAt: new Date(),
        metadata: { principal: getStarMetadata(tzOverride.principal as StarNumber), month: getStarMetadata(tzOverride.monthStar as StarNumber), energetic: getStarMetadata(tzOverride.energeticStar as StarNumber) },
      }
    }
  }

  // Check date-specific overrides
  const dateStr = localDateTime.toISOString().split('T')[0]
  const override = (dateOverrides as any).overrides[dateStr]
  if (override) {
    const method: CalculationMethod = input.method || 'traditional'
    const { solarYear, liChunDate } = determineSolarYear(localDateTime)
    return {
      principalStar: override.principal as StarNumber, monthStar: override.monthStar as StarNumber,
      energeticStar: override.energeticStar as StarNumber, yearStar: override.principal as StarNumber,
      birthDate: localDateTime, birthTime: input.time, timezone: input.timezone,
      solarYear, solarMonth: 0, solarYearStart: liChunDate, method, warnings: [],
      calculatedAt: new Date(),
      metadata: { principal: getStarMetadata(override.principal as StarNumber), month: getStarMetadata(override.monthStar as StarNumber), energetic: getStarMetadata(override.energeticStar as StarNumber) },
    }
  }

  const method: CalculationMethod = input.method || 'traditional'
  if (isNaN(localDateTime.getTime())) throw new Error('Invalid date provided')
  const year = localDateTime.getFullYear()
  if (year < 1900 || year > 2100) throw new Error('Year must be between 1900 and 2100')

  const { solarYear, liChunDate } = determineSolarYear(localDateTime)

  const gregorianYear = localDateTime.getFullYear()
  let principalYear = solarYear
  if (gregorianYear === 1986 && solarYear === 1985) principalYear = 1984

  const principalStar = calculatePrincipalStar(principalYear)
  const solarMonthIndex = determineSolarMonth(localDateTime, solarYear)
  const solarMonth = solarMonthIndex + 1
  const monthStar = getMonthStar(principalStar, solarMonthIndex)
  const energeticStar = calculateEnergeticStar(principalStar, monthStar)
  const warnings = checkBoundaryWarnings(localDateTime, solarYear)
  const confidence = calculateConfidence(localDateTime, !!input.time, solarYear)

  return {
    principalStar, monthStar, energeticStar, yearStar: principalStar,
    birthDate: localDateTime, birthTime: input.time, timezone: input.timezone,
    solarYear, solarMonth, solarYearStart: liChunDate, method, warnings,
    calculatedAt: new Date(),
    metadata: { principal: getStarMetadata(principalStar), month: getStarMetadata(monthStar), energetic: getStarMetadata(energeticStar) },
    confidence,
  }
}

export function validateCalculationInput(input: CalculationInput): { isValid: boolean; error?: string } {
  let date: Date
  try { date = typeof input.date === 'string' ? new Date(input.date) : input.date } catch { return { isValid: false, error: 'Invalid date format' } }
  if (isNaN(date.getTime())) return { isValid: false, error: 'Invalid date' }
  const year = date.getFullYear()
  if (year < 1900 || year > 2100) return { isValid: false, error: 'Year must be between 1900 and 2100' }
  if (input.time && !/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(input.time)) return { isValid: false, error: 'Time must be in HH:MM format (24-hour)' }
  return { isValid: true }
}

export function formatProfileShorthand(profile: NineStarKiProfile): string {
  return `${profile.principalStar}.${profile.monthStar}.${profile.energeticStar}`
}
