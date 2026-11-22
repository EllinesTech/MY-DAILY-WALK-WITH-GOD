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

/**
 * Returns the nearest available devotion with dayNumber strictly less than `day`,
 * or undefined if no such devotion exists. Handles non-contiguous data gaps.
 */
export function getPrevDevotion(day: number): DailyDevotion | undefined {
  const candidates = allDevotions.filter(d => d.dayNumber < day);
  if (candidates.length === 0) return undefined;
  return candidates.reduce((best, d) => d.dayNumber > best.dayNumber ? d : best);
}

/**
 * Returns the nearest available devotion with dayNumber strictly greater than `day`,
 * or undefined if no such devotion exists.
 */
export function getNextDevotion(day: number): DailyDevotion | undefined {
  const candidates = allDevotions.filter(d => d.dayNumber > day);
  if (candidates.length === 0) return undefined;
  return candidates.reduce((best, d) => d.dayNumber < best.dayNumber ? d : best);
}
