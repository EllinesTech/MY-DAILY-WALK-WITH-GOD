import { describe, it, expect } from 'vitest'
import { allPrayerTopics } from '../data/prayers/index'

// Smoke tests only — full validation lives in prayers.test.ts
describe('allPrayerTopics (smoke)', () => {
  it('has at least 20 entries', () => {
    expect(allPrayerTopics.length).toBeGreaterThanOrEqual(20)
  })

  it('no two topics share the same id', () => {
    const ids = allPrayerTopics.map(t => t.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('every topic has a non-empty title', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.title, `${topic.id} missing title`).toBeTruthy()
    }
  })
})
