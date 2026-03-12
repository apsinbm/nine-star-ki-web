import type { StarNumber } from '$lib/types';
import type { YearCycle } from '$lib/types';
import yearCyclesData from '$lib/data/year-cycles.json';

export function getCurrentSolarYear(today: Date): number {
  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();
  if (month < 1 || (month === 1 && day < 4)) return year - 1;
  return year;
}

export function getCycleNumber(principalStar: StarNumber, solarYear: number): StarNumber {
  const baseYear = 2022;
  const base = principalStar;
  const yearsDiff = solarYear - baseYear;
  let cycleNum = (base + yearsDiff) % 9;
  if (cycleNum <= 0) cycleNum += 9;
  return cycleNum as StarNumber;
}

export function getYearCycleData(cycleNumber: StarNumber): YearCycle | undefined {
  return (yearCyclesData as YearCycle[]).find((cycle) => cycle.number === cycleNumber);
}

export function getCurrentYearCycle(principalStar: StarNumber, date: Date = new Date()): YearCycle {
  const solarYear = getCurrentSolarYear(date);
  const cycleNum = getCycleNumber(principalStar, solarYear);
  const cycleData = getYearCycleData(cycleNum);
  if (!cycleData) throw new Error(`Year cycle data not found for cycle number ${cycleNum}`);
  return cycleData;
}

export function getAllYearCycles(
  principalStar: StarNumber,
  birthYear: number,
  yearsAhead: number = 30
): Array<{
  calendarYear: number;
  solarYear: number;
  cycleNumber: StarNumber;
  cycleData: YearCycle;
}> {
  const currentCalendarYear = new Date().getFullYear();
  const endYear = currentCalendarYear + yearsAhead;
  const cycles: Array<{ calendarYear: number; solarYear: number; cycleNumber: StarNumber; cycleData: YearCycle; }> = [];
  for (let year = birthYear; year <= endYear; year++) {
    const cycleNumber = getCycleNumber(principalStar, year);
    const cycleData = getYearCycleData(cycleNumber);
    if (cycleData) cycles.push({ calendarYear: year, solarYear: year, cycleNumber, cycleData });
  }
  return cycles;
}
