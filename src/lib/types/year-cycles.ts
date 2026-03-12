import type { StarNumber } from './nine-star-ki';

export interface YearCycle {
  number: StarNumber;
  name: string;
  element: string;
  direction: string;
  season: string;
  keywords: string[];
  theme: string;
  guidance: string;
}

export interface YearCycleInfo extends YearCycle {
  solarYear: number;
  startDate: Date;
  endDate: Date;
  daysRemaining?: number;
}
