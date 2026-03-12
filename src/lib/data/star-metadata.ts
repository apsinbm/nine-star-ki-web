import type { StarMetadata, StarNumber } from '$lib/types'

export const STAR_METADATA: Record<StarNumber, StarMetadata> = {
  1: {
    number: 1, element: 'Water', polarity: 'Yang', trigram: 'Kan', direction: 'North',
    color: '#1e40af', description: 'Water Energy - Depth and Flow',
    characteristics: ['Adaptable and flowing', 'Deep thinker', 'Intuitive nature'],
    keywords: ['wisdom', 'depth', 'flexibility'],
  },
  2: {
    number: 2, element: 'Earth', polarity: 'Yin', trigram: 'Kun', direction: 'Southwest',
    color: '#78716c', description: 'Earth Energy - Nurturing Foundation',
    characteristics: ['Nurturing and supportive', 'Patient and steady', 'Service-oriented'],
    keywords: ['receptivity', 'nurture', 'devotion'],
  },
  3: {
    number: 3, element: 'Wood', polarity: 'Yang', trigram: 'Zhen', direction: 'East',
    color: '#059669', description: 'Wood Energy - Growth and Action',
    characteristics: ['Dynamic and energetic', 'Pioneer spirit', 'Quick to act'],
    keywords: ['growth', 'initiative', 'vitality'],
  },
  4: {
    number: 4, element: 'Wood', polarity: 'Yin', trigram: 'Xun', direction: 'Southeast',
    color: '#10b981', description: 'Wood Energy - Gentle Influence',
    characteristics: ['Gentle and persistent', 'Communicative', 'Adaptable'],
    keywords: ['communication', 'flexibility', 'influence'],
  },
  5: {
    number: 5, element: 'Earth', polarity: 'Yang', trigram: null, direction: 'Center',
    color: '#ca8a04', description: 'Earth Energy - Power and Transformation',
    characteristics: ['Powerful presence', 'Transformative', 'Central focus'],
    keywords: ['power', 'transformation', 'control'],
  },
  6: {
    number: 6, element: 'Metal', polarity: 'Yang', trigram: 'Qian', direction: 'Northwest',
    color: '#71717a', description: 'Metal Energy - Leadership and Authority',
    characteristics: ['Natural leader', 'Dignified', 'Authoritative'],
    keywords: ['leadership', 'dignity', 'heaven'],
  },
  7: {
    number: 7, element: 'Metal', polarity: 'Yin', trigram: 'Dui', direction: 'West',
    color: '#a1a1aa', description: 'Metal Energy - Joy and Expression',
    characteristics: ['Joyful expression', 'Social and charming', 'Creative'],
    keywords: ['joy', 'pleasure', 'expression'],
  },
  8: {
    number: 8, element: 'Earth', polarity: 'Yang', trigram: 'Gen', direction: 'Northeast',
    color: '#57534e', description: 'Earth Energy - Stillness and Contemplation',
    characteristics: ['Still and contemplative', 'Self-disciplined', 'Introspective'],
    keywords: ['stillness', 'introspection', 'completion'],
  },
  9: {
    number: 9, element: 'Fire', polarity: 'Yin', trigram: 'Li', direction: 'South',
    color: '#dc2626', description: 'Fire Energy - Illumination and Clarity',
    characteristics: ['Bright and illuminating', 'Passionate', 'Clear vision'],
    keywords: ['illumination', 'passion', 'clarity'],
  },
}

export function getStarMetadata(star: StarNumber): StarMetadata {
  return STAR_METADATA[star]
}

export function getStarsByElement(element: StarMetadata['element']): StarMetadata[] {
  return Object.values(STAR_METADATA).filter((star) => star.element === element)
}
