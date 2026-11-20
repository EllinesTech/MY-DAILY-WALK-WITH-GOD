import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { books } from '../content'
import { getAllVersesFlat } from '../data/bible'
import { dateSeed, pickDailyIndex, todayKey } from '../utils/dailyVerse'

const bookNames = new Set(books.map(b => b.name))

describe('dailyVerse — pickDailyIndex', () => {
  it('is stable across repeated calls (AC3)', () => {
    const a = pickDailyIndex('2026-11-20', 31102)
    const b = pickDailyIndex('2026-11-20', 31102)
    expect(a).toBe(b)
    expect(a).toBe(pickDailyIndex('2026-11-20', 31102))
  })

  it('returns an index within [0, total) over a range of dates', () => {
    for (let d = 1; d <= 60; d++) {
      const dateStr = `2026-01-${String(d).padStart(2, '0')}`
      const idx = pickDailyIndex(dateStr, 31102)
      expect(idx).toBeGreaterThanOrEqual(0)
      expect(idx).toBeLessThan(31102)
      expect(Number.isInteger(idx)).toBe(true)
    }
  })

  it('deterministically maps adjacent days to distinct indices for at least one pair in a week (AC4)', () => {
    const days = ['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20', '2026-11-21', '2026-11-22']
    const values = days.map(d => pickDailyIndex(d, 31102))
    let distinctAdjacent = 0
    for (let i = 1; i < values.length; i++) {
      if (values[i] !== values[i - 1]) distinctAdjacent++
    }
    expect(distinctAdjacent).toBeGreaterThanOrEqual(1)
    // Determinism smoke: values are derived from the implementation.
    expect(values).toEqual(days.map(d => pickDailyIndex(d, 31102)))
  })

  it('throws RangeError for malformed dates and total = 0', () => {
    expect(() => pickDailyIndex('2026/11/20', 31102)).toThrow(RangeError)
    expect(() => pickDailyIndex('', 31102)).toThrow(RangeError)
    expect(() => pickDailyIndex('2026-11-20', 0)).toThrow(RangeError)
    expect(() => pickDailyIndex('2026-11-20', -1)).toThrow(RangeError)
  })
})

describe('dailyVerse — todayKey', () => {
  it('formats with zero-padded local date fields', () => {
    expect(todayKey(new Date(2026, 10, 5))).toBe('2026-11-05')
    expect(todayKey(new Date(2026, 0, 3))).toBe('2026-01-03')
  })
})

describe('dailyVerse — dateSeed', () => {
  it('returns a 32-bit unsigned integer', () => {
    const seed = dateSeed('2026-11-20')
    expect(seed).toBe(dateSeed('2026-11-20'))
    expect(seed).toBeGreaterThanOrEqual(0)
    expect(Number.isInteger(seed)).toBe(true)
  })
})

describe('getAllVersesFlat — integration with real JSON', () => {
  it('resolves over 31,000 verses (FR4/FR5)', async () => {
    const flat = await getAllVersesFlat()
    expect(flat.length).toBeGreaterThan(31_000)
    for (const v of flat) {
      expect(v.text.length).toBeGreaterThan(0)
      expect(bookNames.has(v.book)).toBe(true)
    }
  }, 60_000)

  it('memoizes: a second call returns the same array reference', async () => {
    const a = await getAllVersesFlat()
    const b = await getAllVersesFlat()
    expect(b).toBe(a)
  }, 60_000)

  it('the picked verse for today is valid', async () => {
    const flat = await getAllVersesFlat()
    const pick = flat[pickDailyIndex(todayKey(new Date(2026, 10, 20)), flat.length)]
    expect(pick.text.length).toBeGreaterThan(0)
    expect(bookNames.has(pick.book)).toBe(true)
    expect(pick.chapter).toBeGreaterThan(0)
    expect(pick.verse).toBeGreaterThan(0)
  }, 60_000)
})

describe('AC6 — no verse text outside bible-kjv.json in new sources', () => {
  const testDir = path.dirname(fileURLToPath(import.meta.url))
  const files = [
    path.resolve(testDir, '../utils/dailyVerse.ts'),
    path.resolve(testDir, '../components/layout/DailyVerse.tsx')
  ]
  const verseSamples = ['For God so loved', 'In the beginning']

  for (const file of files) {
    it(`${path.basename(file)} has no long or verse-bearing string literals`, () => {
      const src = readFileSync(file, 'utf8')
      const literals = [...src.matchAll(/'([^']*)'|"([^"]*)"|`([^`]*)`/g)]
        .map(m => m[1] ?? m[2] ?? m[3])
      for (const lit of literals) {
        expect(lit.length, `string literal too long (${lit.length}): ${lit.slice(0, 60)}`).toBeLessThanOrEqual(80)
        for (const sample of verseSamples) {
          expect(lit.includes(sample)).toBe(false)
        }
      }
    })
  }
})
