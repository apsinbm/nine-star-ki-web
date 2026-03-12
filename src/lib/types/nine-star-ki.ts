export type StarNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

export type Element = 'Water' | 'Earth' | 'Wood' | 'Fire' | 'Metal'

export type Polarity = 'Yin' | 'Yang'

export type Trigram =
  | 'Kan' | 'Kun' | 'Zhen' | 'Xun'
  | 'Qian' | 'Dui' | 'Gen' | 'Li'
  | null

export type Direction =
  | 'North' | 'Southwest' | 'East' | 'Southeast'
  | 'Center' | 'Northwest' | 'West' | 'Northeast' | 'South'

export interface StarMetadata {
  number: StarNumber
  element: Element
  polarity: Polarity
  trigram: Trigram
  direction: Direction
  color: string
  description: string
  characteristics: string[]
  keywords: string[]
}

export interface BoundaryWarning {
  type: 'solar_term_boundary' | 'li_chun_boundary'
  term: string
  termDate: Date
  daysDifference: number
  hoursToTerm: number
  minutesToTerm: number
  direction: 'before' | 'after'
  termTime: string
  impactZone: 'high' | 'medium' | 'low'
  message: string
}

export type ConfidenceLevel = 'very_high' | 'high' | 'medium' | 'low' | 'very_low'

export interface ConfidenceScore {
  level: ConfidenceLevel
  percentage: number
  daysFromBoundary: number
  nearestBoundary?: {
    name: string
    date: Date
    affectedStar: 'principal' | 'month' | 'both'
  }
  recommendation: string
}

export interface ConfidenceBreakdown {
  overall: ConfidenceScore
  principal: ConfidenceScore
  month: ConfidenceScore
  energetic: ConfidenceScore
}

export type CalculationMethod = 'traditional' | 'chinese-ascending'

export interface NineStarKiProfile {
  principalStar: StarNumber
  monthStar: StarNumber
  energeticStar: StarNumber
  yearStar: StarNumber
  birthDate: Date
  birthTime?: string
  timezone?: string
  solarYear: number
  solarMonth: number
  solarYearStart: Date
  method: CalculationMethod
  warnings: BoundaryWarning[]
  calculatedAt: Date
  metadata: {
    principal: StarMetadata
    month: StarMetadata
    energetic: StarMetadata
  }
  confidence?: ConfidenceBreakdown
}

export interface CalculationInput {
  date: Date | string
  time?: string
  timezone?: string
  method?: CalculationMethod
}
