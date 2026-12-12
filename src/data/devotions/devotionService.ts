import { allDevotions } from './index';
import type { DailyDevotion } from './devotionTypes';

/**
 * Returns the 1-based day-of-year for the given date.
 * Jan 1 = 1, Dec 31 = 365 (or 366 in a leap year).
 */
export function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay) + 1;
}

/**
 * Returns today's day number clamped to the 365-day devotion calendar, so
 * Dec 31 of a leap year (day 366) still resolves to a devotion.
 */
export function getTodaysDayNumber(): number {
  return Math.min(getDayOfYear(new Date()), 365);
}

/**
 * Returns today's devotion using the local date.
 * Day 366 in a leap year clamps to day 365 so a devotion is always returned.
 */
export function getTodaysDevotion(): DailyDevotion {
  const devotion = getDevotionByDay(getTodaysDayNumber());
  // Fallback: return the first available devotion so the UI never crashes.
  return devotion ?? allDevotions[0];
}

/**
 * Returns the devotion for the given 1-based day number, or null if not yet
 * populated in allDevotions.
 */
export function getDevotionByDay(day: number): DailyDevotion | null {
  return allDevotions.find((d) => d.dayNumber === day) ?? null;
}

/**
 * Returns the devotion corresponding to the given date, or null if the
 * matching day is not yet in allDevotions. Day 366 of a leap year clamps
 * to day 365.
 */
export function getDevotionByDate(date: Date): DailyDevotion | null {
  const clamped = Math.min(getDayOfYear(date), 365);
  return getDevotionByDay(clamped);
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
 * or undefined if no such devotion exists. Handles non-contiguous data gaps.
 */
export function getNextDevotion(day: number): DailyDevotion | undefined {
  const candidates = allDevotions.filter(d => d.dayNumber > day);
  if (candidates.length === 0) return undefined;
  return candidates.reduce((best, d) => d.dayNumber < best.dayNumber ? d : best);
}
