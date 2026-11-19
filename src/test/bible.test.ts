import { describe, it, expect } from 'vitest'
import { books } from '../content'
import { getChapterVerses } from '../data/bible'

describe('KJV Bible data — completeness', () => {
  it('all 1,189 chapters return at least one verse', async () => {
    for (const book of books) {
      for (let ch = 1; ch <= book.chapters; ch++) {
        const verses = await getChapterVerses(book.name, ch)
        expect(verses.length, `${book.name} ${ch}`).toBeGreaterThan(0)
      }
    }
  }, 60_000)

  // AC-2
  it('Genesis 1 has 31 verses', async () => {
    expect((await getChapterVerses('Genesis', 1)).length).toBe(31)
  })

  // AC-3
  it('John 3:16 text is correct', async () => {
    const verses = await getChapterVerses('John', 3)
    const v16 = verses.find(v => v.verse === 16)!
    expect(v16.text).toBe(
      'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.'
    )
  })

  // AC-4
  it('Revelation 22 has 21 verses', async () => {
    expect((await getChapterVerses('Revelation', 22)).length).toBe(21)
  })

  // AC-5 — all 10 spot-check chapters
  it('Exodus 20 has 26 verses', async () => {
    expect((await getChapterVerses('Exodus', 20)).length).toBe(26)
  })
  it('Psalms 119 has 176 verses', async () => {
    expect((await getChapterVerses('Psalms', 119)).length).toBe(176)
  })
  it('Proverbs 31 has 31 verses', async () => {
    expect((await getChapterVerses('Proverbs', 31)).length).toBe(31)
  })
  it('Isaiah 53 has 12 verses', async () => {
    expect((await getChapterVerses('Isaiah', 53)).length).toBe(12)
  })
  it('Matthew 5 has 48 verses', async () => {
    expect((await getChapterVerses('Matthew', 5)).length).toBe(48)
  })
  it('John 11 has 57 verses', async () => {
    expect((await getChapterVerses('John', 11)).length).toBe(57)
  })
  it('Romans 8 has 39 verses', async () => {
    expect((await getChapterVerses('Romans', 8)).length).toBe(39)
  })
  it('1 Corinthians 13 has 13 verses', async () => {
    expect((await getChapterVerses('1 Corinthians', 13)).length).toBe(13)
  })
})
