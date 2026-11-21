import type { DailyDevotion } from '../data/devotions/devotionTypes';
import { allDevotions } from '../data/devotions/index';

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
 * Returns today's devotion using the local date.
 * Day 366 in a leap year clamps to day 365 so a devotion is always returned.
 */
export function getTodaysDevotion(): DailyDevotion {
  const day = getDayOfYear(new Date());
  const clamped = Math.min(day, 365);
  const devotion = allDevotions.find((d) => d.dayNumber === clamped);
  if (devotion) return devotion;
  // Fallback: return the first available devotion so the UI never crashes.
  return allDevotions[0];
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
 * matching day is not yet in allDevotions.
 */
export function getDevotionByDate(date: Date): DailyDevotion | null {
  const day = getDayOfYear(date);
  const clamped = Math.min(day, 365);
  return getDevotionByDay(clamped);
}

/**
 * Returns all devotions belonging to the given month (1-12).
 */
export function getMonthDevotions(month: number): DailyDevotion[] {
  const pad = String(month).padStart(2, '0');
  return allDevotions.filter((d) => d.date.startsWith(pad + '-'));
}
