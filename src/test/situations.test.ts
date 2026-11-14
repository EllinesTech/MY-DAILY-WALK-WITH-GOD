import { describe, it, expect } from 'vitest'
import { SITUATIONS } from '../data/situations'

describe('SITUATIONS', () => {
  it('has 20 prayer packs', () => {
    expect(SITUATIONS.length).toBe(20)
  })
  it('each situation has required fields', () => {
    for (const s of SITUATIONS) {
      expect(s.id).toBeTruthy()
      expect(s.title).toBeTruthy()
      expect(Array.isArray(s.bibleRefs)).toBe(true)
      expect(s.prayerEn).toBeTruthy()
      expect(s.prayerSw).toBeTruthy()
    }
  })
})
