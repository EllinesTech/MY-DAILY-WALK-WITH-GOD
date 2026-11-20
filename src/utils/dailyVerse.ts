/**
 * Pure, date-seeded helpers for the daily footer verse.
 *
 * The verse text itself lives only in bible-kjv.json (loaded by the data
 * layer); nothing here knows any verse content.
 */

/** FNV-1a 32-bit hash of a 'YYYY-MM-DD' string. */
export function dateSeed(dateStr: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < dateStr.length; i++) {
    h = (h ^ dateStr.charCodeAt(i)) * 16777619
  }
  return h >>> 0
}

/** Deterministic index for the given date key. Throws on bad input. */
export function pickDailyIndex(dateStr: string, total: number): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr) || total <= 0) {
    throw new RangeError('Invalid date key or total')
  }
  return dateSeed(dateStr) % total
}

/** Local-time 'YYYY-MM-DD' key for the given date (default now). */
export function todayKey(now: Date = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
