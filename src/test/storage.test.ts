import { beforeEach, describe, it, expect } from 'vitest'
import {
  loadPrayers, savePrayers, loadQuickSaves, saveQuickSaves,
  loadPlanProgress, loadAcademyProgress
} from '../storage'

beforeEach(() => {
  localStorage.clear()
})

describe('loadPrayers / savePrayers', () => {
  it('returns [] when key is absent', () => {
    expect(loadPrayers()).toEqual([])
  })

  it('returns [] when stored value is corrupted JSON', () => {
    localStorage.setItem('daily-walk-prayers', 'not-json')
    expect(loadPrayers()).toEqual([])
  })

  it('returns [] when key is null (key absent)', () => {
    // Confirm localStorage has no value for the key
    expect(localStorage.getItem('daily-walk-prayers')).toBeNull()
    expect(loadPrayers()).toEqual([])
  })

  it('roundtrips: savePrayers then loadPrayers returns the same array', () => {
    const prayers = [{ text: 'Lord, guide me', date: '2025-01-01T00:00:00.000Z' }]
    savePrayers(prayers)
    expect(loadPrayers()).toEqual(prayers)
  })
})

describe('loadQuickSaves / saveQuickSaves', () => {
  it('returns [] when key is absent', () => {
    expect(loadQuickSaves()).toEqual([])
  })

  it('returns [] when stored value is corrupted JSON', () => {
    localStorage.setItem('daily-walk-quick-saves', '{bad json')
    expect(loadQuickSaves()).toEqual([])
  })

  it('roundtrips: saveQuickSaves then loadQuickSaves returns the same array', () => {
    saveQuickSaves(['Proverbs 3:5'])
    expect(loadQuickSaves()).toEqual(['Proverbs 3:5'])
  })
})
describe('Phase 4 progress loaders — corrupted JSON falls back to safe defaults', () => {
  it('loadPlanProgress returns null when stored value is corrupted JSON', () => {
    localStorage.setItem('daily-walk-plan-progress', 'not-json')
    expect(loadPlanProgress()).toBeNull()
  })
  it('loadAcademyProgress returns empty progress when stored value is corrupted JSON', () => {
    localStorage.setItem('daily-walk-academy-progress', '{bad json')
    expect(loadAcademyProgress()).toEqual({ completedLessons: [] })
  })
  it('loadAcademyProgress drops non-string lesson ids from a malformed array', () => {
    localStorage.setItem('daily-walk-academy-progress', JSON.stringify({ completedLessons: ['fnd-1-god', 7, null] }))
    expect(loadAcademyProgress()).toEqual({ completedLessons: ['fnd-1-god'] })
  })
})
