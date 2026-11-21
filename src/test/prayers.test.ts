import { describe, it, expect } from 'vitest'
import { allPrayerTopics } from '../data/prayers/index'

describe('allPrayerTopics content validation', () => {
  it('has at least 20 entries', () => {
    expect(allPrayerTopics.length).toBeGreaterThanOrEqual(20)
  })

  it('every topic has a non-empty id (string, length > 0)', () => {
    for (const topic of allPrayerTopics) {
      expect(typeof topic.id).toBe('string')
      expect(topic.id.length, `topic at index ${allPrayerTopics.indexOf(topic)} has empty id`).toBeGreaterThan(0)
    }
  })

  it('no two topics share the same id', () => {
    const ids = allPrayerTopics.map(t => t.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('every topic has a non-empty title and titleKiswahili', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.title, `${topic.id} missing title`).toBeTruthy()
      expect(topic.titleKiswahili, `${topic.id} missing titleKiswahili`).toBeTruthy()
    }
  })

  it('every topic has a non-empty prayerEnglish and prayerKiswahili', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.prayerEnglish, `${topic.id} missing prayerEnglish`).toBeTruthy()
      expect(topic.prayerKiswahili, `${topic.id} missing prayerKiswahili`).toBeTruthy()
    }
  })

  it('every topic has non-empty hymnEnglish.lyrics and hymnKiswahili.lyrics', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.hymnEnglish.lyrics, `${topic.id} missing hymnEnglish.lyrics`).toBeTruthy()
      expect(topic.hymnKiswahili.lyrics, `${topic.id} missing hymnKiswahili.lyrics`).toBeTruthy()
    }
  })

  it('every topic has a non-empty simpleEnglishExplanation and kiswahiliExplanation', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.simpleEnglishExplanation, `${topic.id} missing simpleEnglishExplanation`).toBeTruthy()
      expect(topic.kiswahiliExplanation, `${topic.id} missing kiswahiliExplanation`).toBeTruthy()
    }
  })

  it('every topic has a non-empty shortPrayer and extendedPrayer', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.shortPrayer, `${topic.id} missing shortPrayer`).toBeTruthy()
      expect(topic.extendedPrayer, `${topic.id} missing extendedPrayer`).toBeTruthy()
    }
  })

  it('every topic has a non-empty reflectionQuestion', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.reflectionQuestion, `${topic.id} missing reflectionQuestion`).toBeTruthy()
    }
  })

  it('every topic has bibleReferences with at least one entry, each with non-empty book and text', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.bibleReferences.length, `${topic.id} has empty bibleReferences`).toBeGreaterThanOrEqual(1)
      for (const ref of topic.bibleReferences) {
        expect(ref.book, `${topic.id} bibleReference missing book`).toBeTruthy()
        expect(ref.text, `${topic.id} bibleReference missing text`).toBeTruthy()
      }
    }
  })

  it('every COMPLETE topic has no stub marker ([...]) in any string field', () => {
    const stubPattern = /\[.*\]/
    const stringFields = [
      'title', 'titleKiswahili', 'prayerEnglish', 'prayerKiswahili',
      'simpleEnglishExplanation', 'kiswahiliExplanation',
      'shortPrayer', 'extendedPrayer', 'reflectionQuestion', 'blessing',
    ] as const
    for (const topic of allPrayerTopics) {
      if (topic.completenessStatus !== 'COMPLETE') continue
      for (const field of stringFields) {
        const value = topic[field] as string | undefined
        if (value) {
          expect(
            stubPattern.test(value),
            `COMPLETE topic ${topic.id}.${field} contains stub marker: ${value.slice(0, 80)}`
          ).toBe(false)
        }
      }
      // Also check hymn lyrics
      expect(
        stubPattern.test(topic.hymnEnglish.lyrics),
        `COMPLETE topic ${topic.id}.hymnEnglish.lyrics contains stub marker`
      ).toBe(false)
      expect(
        stubPattern.test(topic.hymnKiswahili.lyrics),
        `COMPLETE topic ${topic.id}.hymnKiswahili.lyrics contains stub marker`
      ).toBe(false)
    }
  })

  it('every hymnEnglish.year is a number greater than 0 and less than 1929', () => {
    for (const topic of allPrayerTopics) {
      const year = topic.hymnEnglish.year
      expect(typeof year, `${topic.id} hymnEnglish.year is not a number`).toBe('number')
      expect(year, `${topic.id} hymnEnglish.year is not > 0`).toBeGreaterThan(0)
      expect(year, `${topic.id} hymnEnglish.year must be < 1929 (public domain)`).toBeLessThan(1929)
    }
  })

  it('every topic has rightsMetadata with non-empty scriptureSource and hymnSource', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.rightsMetadata, `${topic.id} missing rightsMetadata`).toBeTruthy()
      expect(topic.rightsMetadata.scriptureSource, `${topic.id} missing rightsMetadata.scriptureSource`).toBeTruthy()
      expect(topic.rightsMetadata.hymnSource, `${topic.id} missing rightsMetadata.hymnSource`).toBeTruthy()
    }
  })

  it('every topic has practicalGuidance as an array with at least 2 entries', () => {
    for (const topic of allPrayerTopics) {
      expect(Array.isArray(topic.practicalGuidance), `${topic.id} practicalGuidance is not an array`).toBe(true)
      expect(topic.practicalGuidance.length, `${topic.id} practicalGuidance has fewer than 2 entries`).toBeGreaterThanOrEqual(2)
    }
  })

  it('every topic has a non-empty category', () => {
    for (const topic of allPrayerTopics) {
      expect(topic.category, `${topic.id} missing category`).toBeTruthy()
    }
  })
})
