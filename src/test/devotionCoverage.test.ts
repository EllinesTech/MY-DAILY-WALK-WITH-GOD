import { describe, it, expect } from 'vitest'
import { allDevotions } from '../data/devotions'
import { getDevotionByDay } from '../data/devotions/devotionService'
import { BIBLE_BOOKS } from '../data/bible'

const bookChapters = new Map(BIBLE_BOOKS.map(b => [b.name, b.chapters]))
// Devotion references cite a single psalm as "Psalm N:M"; the book list uses "Psalms".
const bookAliases: Record<string, string> = { Psalm: 'Psalms' }

function parseScriptureRef(ref: string): { book: string; chapter: number } | null {
  const match = ref.match(/^((?:[1-3] )?[A-Za-z ]+?) (\d+):(\d+)/)
  if (!match) return null
  return { book: match[1].trim(), chapter: Number(match[2]) }
}

describe('devotion coverage — 365-day completeness', () => {
  it('returns exactly 365 entries', () => {
    expect(allDevotions).toHaveLength(365)
  })

  it('day numbers are exactly 1-365 with no duplicates', () => {
    const dayNumbers = allDevotions.map(d => d.dayNumber).sort((a, b) => a - b)
    expect(new Set(dayNumbers).size).toBe(365)
    expect(dayNumbers).toEqual(Array.from({ length: 365 }, (_, i) => i + 1))
  })

  it('every entry has non-empty title, scriptureRef, reflection, application and prayer', () => {
    for (const devotion of allDevotions) {
      const label = `day ${devotion.dayNumber}`
      expect(devotion.title.trim().length, label).toBeGreaterThan(0)
      expect(devotion.mainScripture.reference.trim().length, label).toBeGreaterThan(0)
      expect(devotion.reflection.trim().length, label).toBeGreaterThan(0)
      expect(devotion.practicalApplication.trim().length, label).toBeGreaterThan(0)
      expect(devotion.prayer.trim().length, label).toBeGreaterThan(0)
    }
  })

  it('every scripture reference resolves to a real book and chapter', () => {
    for (const devotion of allDevotions) {
      const label = `day ${devotion.dayNumber}: ${devotion.mainScripture.reference}`
      const parsed = parseScriptureRef(devotion.mainScripture.reference)
      expect(parsed, `unparseable reference — ${label}`).not.toBeNull()
      const bookName = bookAliases[parsed!.book] ?? parsed!.book
      const chapters = bookChapters.get(bookName)
      expect(chapters, `unknown book — ${label}`).toBeDefined()
      expect(parsed!.chapter, label).toBeGreaterThanOrEqual(1)
      expect(parsed!.chapter, label).toBeLessThanOrEqual(chapters!)
    }
  })

  it('service lookups resolve the first and last days of the year', () => {
    expect(getDevotionByDay(1)?.date).toBe('01-01')
    expect(getDevotionByDay(365)?.date).toBe('12-31')
  })
})
