import { describe, it, expect } from 'vitest'
import { formatDateLocale, todayUTC, todayLocal } from '../utils/date'

describe('formatDateLocale', () => {
  it('formats in English', () => {
    // Use local constructor so the date is not timezone-shifted
    const d = new Date(2025, 0, 15) // Jan 15 2025 local midnight
    expect(formatDateLocale(d, 'en')).toBe('15 January 2025')
  })
  it('formats in Kiswahili locale without throwing', () => {
    const d = new Date(2025, 0, 15)
    expect(() => formatDateLocale(d, 'sw')).not.toThrow()
  })
  it('todayUTC returns a Date', () => {
    expect(todayUTC()).toBeInstanceOf(Date)
  })
})

describe('todayLocal', () => {
  it('returns a Date with no time component (midnight boundary)', () => {
    const d = todayLocal()
    expect(d).toBeInstanceOf(Date)
    expect(d.getHours()).toBe(0)
    expect(d.getMinutes()).toBe(0)
    expect(d.getSeconds()).toBe(0)
    expect(d.getMilliseconds()).toBe(0)
  })
})

describe('formatDateLocale — leap year', () => {
  it('formats Feb 29 2024 in English correctly', () => {
    const d = new Date(2024, 1, 29) // Feb 29 2024 (leap year), local midnight
    expect(formatDateLocale(d, 'en')).toBe('29 February 2024')
  })

  it('formats Feb 29 2024 in Kiswahili without throwing', () => {
    const d = new Date(2024, 1, 29)
    expect(() => formatDateLocale(d, 'sw')).not.toThrow()
  })
})
