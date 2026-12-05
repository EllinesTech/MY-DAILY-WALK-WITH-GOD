import { describe, it, expect } from 'vitest'
import { allDevotions } from '../data/devotions'
import {
  getDayOfYear,
  getTodaysDevotion,
  getDevotionByDay
} from '../services/devotionService'

describe('allDevotions — 365-day completeness', () => {
  it('has exactly 365 entries', () => {
    expect(allDevotions).toHaveLength(365)
  })

  it('covers day numbers 1-365 with no gaps and no duplicates', () => {
    const dayNumbers = allDevotions.map((d) => d.dayNumber).sort((a, b) => a - b)
    expect(dayNumbers).toEqual(Array.from({ length: 365 }, (_, i) => i + 1))
  })

  it('every entry has non-empty title, mainScripture.text, reflection and prayer', () => {
    for (const d of allDevotions) {
      expect(d.title.trim().length).toBeGreaterThan(0)
      expect(d.mainScripture.text.trim().length).toBeGreaterThan(0)
      expect(d.mainScripture.reference.trim().length).toBeGreaterThan(0)
      expect(d.mainScripture.translation).toBe('KJV')
      expect(d.reflection.trim().length).toBeGreaterThan(0)
      expect(d.prayer.trim().length).toBeGreaterThan(0)
      expect(d.reflectionQuestions.length).toBeGreaterThanOrEqual(2)
      expect(d.practicalApplication.trim().length).toBeGreaterThan(0)
      expect(d.tags.length).toBeGreaterThan(0)
      expect(d.status).toBe('COMPLETE')
    }
  })

  it('every entry has non-empty Kiswahili fields', () => {
    for (const d of allDevotions) {
      expect(d.titleKiswahili.trim().length).toBeGreaterThan(0)
      expect(d.reflectionKiswahili.trim().length).toBeGreaterThan(0)
      expect(d.practicalApplicationKiswahili.trim().length).toBeGreaterThan(0)
      expect(d.prayerKiswahili.trim().length).toBeGreaterThan(0)
      expect(d.reflectionQuestionsKiswahili.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('every entry has a distinct date for its month position', () => {
    const dates = allDevotions.map((d) => d.date)
    const unique = new Set(dates)
    expect(unique.size).toBe(365)
  })
})

describe('devotionService — day lookup and rotation', () => {
  it('getDevotionByDay(1) returns the January 1 entry', () => {
    const entry = getDevotionByDay(1)
    expect(entry).not.toBeNull()
    expect(entry!.dayNumber).toBe(1)
    expect(entry!.date).toBe('01-01')
  })

  it('getDevotionByDay(365) returns the December 31 entry', () => {
    const entry = getDevotionByDay(365)
    expect(entry).not.toBeNull()
    expect(entry!.dayNumber).toBe(365)
    expect(entry!.date).toBe('12-31')
  })

  it('getDayOfYear maps Jan 1 to 1 and Dec 31 to 365 (non-leap year)', () => {
    expect(getDayOfYear(new Date('2026-01-01'))).toBe(1)
    expect(getDayOfYear(new Date('2026-12-31'))).toBe(365)
  })

  it('getTodaysDevotion returns a valid COMPLETE entry', () => {
    const today = getTodaysDevotion()
    expect(today).toBeDefined()
    expect(today.status).toBe('COMPLETE')
    expect(today.title.trim().length).toBeGreaterThan(0)
    expect(today.mainScripture.text.trim().length).toBeGreaterThan(0)
  })
})
