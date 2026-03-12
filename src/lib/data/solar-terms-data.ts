export interface SolarTerm {
  name: string
  chineseName: string
  date: Date
}

export interface YearSolarTerms {
  year: number
  liChun: Date
  jingZhe: Date
  qingMing: Date
  liXia: Date
  mangZhong: Date
  xiaoShu: Date
  liQiu: Date
  baiLu: Date
  hanLu: Date
  liDong: Date
  daXue: Date
  xiaoHan: Date
}

function generateSolarTermsForYear(year: number): YearSolarTerms {
  return {
    year,
    liChun: new Date(Date.UTC(year, 1, 4, 12, 0, 0)),
    jingZhe: new Date(Date.UTC(year, 2, 5, 12, 0, 0)),
    qingMing: new Date(Date.UTC(year, 3, 5, 12, 0, 0)),
    liXia: new Date(Date.UTC(year, 4, 5, 12, 0, 0)),
    mangZhong: new Date(Date.UTC(year, 5, 6, 12, 0, 0)),
    xiaoShu: new Date(Date.UTC(year, 6, 7, 12, 0, 0)),
    liQiu: new Date(Date.UTC(year, 7, 8, 12, 0, 0)),
    baiLu: new Date(Date.UTC(year, 8, 8, 12, 0, 0)),
    hanLu: new Date(Date.UTC(year, 9, 8, 12, 0, 0)),
    liDong: new Date(Date.UTC(year, 10, 7, 12, 0, 0)),
    daXue: new Date(Date.UTC(year, 11, 7, 12, 0, 0)),
    xiaoHan: new Date(Date.UTC(year + 1, 0, 5, 12, 0, 0)),
  }
}

const solarTermsCache = new Map<number, YearSolarTerms>()

export function getSolarTermsForYear(year: number): YearSolarTerms {
  if (solarTermsCache.has(year)) {
    return solarTermsCache.get(year)!
  }
  const terms = generateSolarTermsForYear(year)
  solarTermsCache.set(year, terms)
  return terms
}

export function getLiChunForYear(year: number): Date {
  return new Date(Date.UTC(year, 1, 4, 12, 0, 0))
}

export function getMonthBoundaries(solarYear: number): Date[] {
  const terms = getSolarTermsForYear(solarYear)
  return [
    terms.liChun, terms.jingZhe, terms.qingMing, terms.liXia,
    terms.mangZhong, terms.xiaoShu, terms.liQiu, terms.baiLu,
    terms.hanLu, terms.liDong, terms.daXue, terms.xiaoHan,
  ]
}

export const SOLAR_TERM_NAMES = {
  liChun: { en: 'Start of Spring' },
  jingZhe: { en: 'Awakening of Insects' },
  qingMing: { en: 'Clear and Bright' },
  liXia: { en: 'Start of Summer' },
  mangZhong: { en: 'Grain in Ear' },
  xiaoShu: { en: 'Lesser Heat' },
  liQiu: { en: 'Start of Autumn' },
  baiLu: { en: 'White Dew' },
  hanLu: { en: 'Cold Dew' },
  liDong: { en: 'Start of Winter' },
  daXue: { en: 'Greater Snow' },
  xiaoHan: { en: 'Lesser Cold' },
} as const
