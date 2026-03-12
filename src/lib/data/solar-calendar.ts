export const SOLAR_CALENDAR_CONFIG = {
  MIN_YEAR: 1920,
  MAX_YEAR: 2025,
  APPROXIMATE_LI_CHUN_MONTH: 1,
  APPROXIMATE_LI_CHUN_DAY: 4,
}

export function getSolarYear(date: Date): number {
  const gregorianYear = date.getFullYear()
  const approximateLiChun = new Date(
    gregorianYear,
    SOLAR_CALENDAR_CONFIG.APPROXIMATE_LI_CHUN_MONTH,
    SOLAR_CALENDAR_CONFIG.APPROXIMATE_LI_CHUN_DAY
  )
  return date < approximateLiChun ? gregorianYear - 1 : gregorianYear
}

export function isYearSupported(year: number): boolean {
  return year >= SOLAR_CALENDAR_CONFIG.MIN_YEAR && year <= SOLAR_CALENDAR_CONFIG.MAX_YEAR
}
