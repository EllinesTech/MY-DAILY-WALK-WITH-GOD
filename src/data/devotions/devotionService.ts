import { allDevotions } from './index';
import type { DailyDevotion } from './devotionTypes';

/** Returns the day-of-year (1-based) for the given date. */
export function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

/** Returns the devotion for today, or undefined if not covered yet. */
export function getTodaysDevotion(): DailyDevotion | undefined {
  const day = getDayOfYear(new Date());
  return allDevotions.find(d => d.dayNumber === day);
}

/** Returns the devotion for a specific 1-based day number. */
export function getDevotionByDay(day: number): DailyDevotion | undefined {
  return allDevotions.find(d => d.dayNumber === day);
}
