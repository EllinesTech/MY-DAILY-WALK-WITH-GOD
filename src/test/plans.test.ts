import { beforeEach, describe, it, expect } from 'vitest'
import { readingPlanSchedules } from '../data/plans/schedules'
import { BIBLE_BOOKS } from '../data/bible'
import { I18N } from '../data/i18n'
import { loadPlanProgress, savePlanProgress } from '../storage'

const bookChapters = new Map(BIBLE_BOOKS.map(b => [b.name, b.chapters]))

beforeEach(() => {
  localStorage.clear()
})

describe('reading plan schedules', () => {
  it('exposes exactly the four expected plans (7/30/90/365-day)', () => {
    expect(readingPlanSchedules).toHaveLength(4)
    const durations = readingPlanSchedules.map(p => p.durationDays).sort((a, b) => a - b)
    expect(durations).toEqual([7, 30, 90, 365])
    const ids = readingPlanSchedules.map(p => p.id)
    expect(new Set(ids).size).toBe(4)
  })

  it('every plan has a day entry count matching its duration', () => {
    for (const plan of readingPlanSchedules) {
      expect(plan.days, plan.id).toHaveLength(plan.durationDays)
      const days = plan.days.map(d => d.day).sort((a, b) => a - b)
      expect(days, plan.id).toEqual(Array.from({ length: plan.durationDays }, (_, i) => i + 1))
    }
  })

  it('the 365-day plan has exactly 365 day entries with unique day numbers 1-365', () => {
    const plan = readingPlanSchedules.find(p => p.durationDays === 365)!
    expect(plan.days).toHaveLength(365)
    const dayNumbers = plan.days.map(d => d.day)
    expect(new Set(dayNumbers).size).toBe(365)
    expect(Math.min(...dayNumbers)).toBe(1)
    expect(Math.max(...dayNumbers)).toBe(365)
  })

  it('every reading references a real book and a chapter inside that book', () => {
    for (const plan of readingPlanSchedules) {
      for (const day of plan.days) {
        expect(day.readings.length, `${plan.id} day ${day.day}`).toBeGreaterThan(0)
        for (const reading of day.readings) {
          const label = `${plan.id} day ${day.day}: ${reading.book} ${reading.chapter}`
          const chapters = bookChapters.get(reading.book)
          expect(chapters, `unknown book — ${label}`).toBeDefined()
          expect(reading.chapter, label).toBeGreaterThanOrEqual(1)
          expect(reading.chapter, label).toBeLessThanOrEqual(chapters!)
        }
      }
    }
  })

  it('every plan title/desc key exists in both EN and SW translations', () => {
    for (const plan of readingPlanSchedules) {
      for (const lang of ['en', 'sw'] as const) {
        expect(I18N[lang][plan.titleKey as keyof typeof I18N[typeof lang]], `${plan.id} ${lang} titleKey`).toBeTruthy()
        expect(I18N[lang][plan.descKey as keyof typeof I18N[typeof lang]], `${plan.id} ${lang} descKey`).toBeTruthy()
      }
    }
  })
})

describe('plan progress storage', () => {
  it('returns null when nothing is stored', () => {
    expect(loadPlanProgress()).toBeNull()
  })

  it('round-trips: savePlanProgress then loadPlanProgress returns the same progress', () => {
    const progress = {
      planId: 'plan-365day',
      startDate: '2026-01-01',
      completedDays: [1, 2, 3],
      completedChapters: { 1: ['Genesis 1', 'Matthew 1'] },
    }
    savePlanProgress(progress)
    expect(loadPlanProgress()).toEqual(progress)
  })

  it('reset: saving null clears stored progress', () => {
    savePlanProgress({
      planId: 'plan-7day',
      startDate: '2026-02-01',
      completedDays: [1],
      completedChapters: {},
    })
    expect(loadPlanProgress()).not.toBeNull()
    savePlanProgress(null)
    expect(loadPlanProgress()).toBeNull()
  })

  it('falls back to null when stored JSON is corrupted', () => {
    localStorage.setItem('daily-walk-plan-progress', '{not json')
    expect(loadPlanProgress()).toBeNull()
  })

  it('falls back to safe defaults when stored JSON is not a plan object', () => {
    localStorage.setItem('daily-walk-plan-progress', JSON.stringify({ startDate: 'x' }))
    expect(loadPlanProgress()).toBeNull()
    localStorage.setItem('daily-walk-plan-progress', JSON.stringify({ planId: 'plan-7day', completedDays: ['a', 2] }))
    expect(loadPlanProgress()).toEqual({
      planId: 'plan-7day',
      startDate: '',
      completedDays: [2],
      completedChapters: {},
    })
  })
})
