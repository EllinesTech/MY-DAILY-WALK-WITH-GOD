import { describe, it, expect } from 'vitest'
import { allPrayerTopics } from '../data/prayers/index'

describe('allPrayerTopics', () => {
  it('has at least 20 entries', () => {
    expect(allPrayerTopics.length).toBeGreaterThanOrEqual(20)
  })

  it('every topic has a non-empty title and prayerEnglish', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.title, `${topic.id} missing title`).toBeTruthy()
      expect(topic.prayerEnglish, `${topic.id} missing prayerEnglish`).toBeTruthy()
    }
  })

  it('no COMPLETE topic has a stub marker ([) in any field', () => {
    const stubPattern = /\[/
    const stringFields = [
      'title', 'prayerEnglish', 'prayerKiswahili', 'kiswahiliExplanation',
      'simpleEnglishExplanation', 'blessing', 'shortPrayer', 'extendedPrayer',
      'reflectionQuestion'
    ] as const
    for (const topic of allPrayerTopics) {
      if (topic.completenessStatus !== 'COMPLETE') continue
      for (const field of stringFields) {
        const value = topic[field] as string | undefined
        if (value) {
          expect(
            stubPattern.test(value),
            `COMPLETE topic ${topic.id}.${field} contains stub marker '[': ${value.slice(0, 80)}`
          ).toBe(false)
        }
      }
    }
  })
})
