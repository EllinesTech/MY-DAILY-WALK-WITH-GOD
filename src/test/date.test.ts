import { describe, it, expect } from 'vitest'
import { formatDateLocale, todayUTC } from '../utils/date'

describe('formatDateLocale', () => {
  it('formats in English', () => {
    const d = new Date(Date.UTC(2025, 0, 15))
    expect(formatDateLocale(d, 'en')).toBe('15 January 2025')
  })
  it('formats in Kiswahili locale without throwing', () => {
    const d = new Date(Date.UTC(2025, 0, 15))
    expect(() => formatDateLocale(d, 'sw')).not.toThrow()
  })
  it('todayUTC returns a Date', () => {
    expect(todayUTC()).toBeInstanceOf(Date)
  })
})
