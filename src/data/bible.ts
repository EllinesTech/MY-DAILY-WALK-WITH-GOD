/**
 * Bible data access layer.
 *
 * The source JSON files are ~4 MB each, so we load them via dynamic import()
 * so Vite code-splits each into a separate chunk fetched only when needed.
 *
 * Data source: thiagobodruk/bible on GitHub (public domain)
 * https://github.com/thiagobodruk/bible
 */

import { books } from '../content'
interface KjvBook {
  abbrev: string
  name: string
  chapters: string[][]
}
/** Canonical book list (name + chapter count) for validating plan/devotion references. */
export const BIBLE_BOOKS: { name: string; chapters: number }[] = books.map(b => ({
  name: b.name,
  chapters: b.chapters,
}))

export interface VerseEntry {
  verse: number
  text: string
}

export interface FlatVerse {
  book: string
  chapter: number
  verse: number
  text: string
}

export type BibleVersion = 'KJV' | 'WEB' | 'ASV' | 'BBE' | 'DARBY' | 'YLT' | 'GNV' | 'DRA' | 'RV1885' | 'BSB' | 'LSV'

const dataCache = new Map<BibleVersion, KjvBook[]>()

async function loadBibleData(version: BibleVersion = 'KJV'): Promise<KjvBook[]> {
  const cached = dataCache.get(version)
  if (cached !== undefined) return cached
  // Dynamic import lets Vite split the large JSON into its own chunk.
  let module: { default: KjvBook[] }
  if (version === 'ASV') {
    module = await import('./bible-asv.json')
  } else if (version === 'WEB') {
    module = await import('./bible-web.json')
  } else if (version === 'BBE') {
    module = await import('./bible-bbe.json')
  } else if (version === 'DARBY') {
    module = await import('./bible-darby.json')
  } else if (version === 'YLT') {
    module = await import('./bible-ylt.json')
  } else if (version === 'GNV') {
    module = await import('./bible-gnv.json')
  } else if (version === 'DRA') {
    module = await import('./bible-dra.json')
  } else if (version === 'RV1885') {
    module = await import('./bible-rv1885.json')
  } else if (version === 'BSB') {
    module = await import('./bible-bsb.json')
  } else if (version === 'LSV') {
    module = await import('./bible-lsv.json')
  } else {
    module = await import('./bible-kjv.json')
  }
  const data = module.default as KjvBook[]
  dataCache.set(version, data)
  return data
}

/**
 * Returns the verses for a given book and chapter number (1-indexed).
 * Returns an empty array when no data is available for the combination.
 */
export async function getChapterVersesByVersion(
  bookName: string,
  chapterNumber: number,
  version: BibleVersion
): Promise<VerseEntry[]> {
  const data = await loadBibleData(version)
  const book = data.find(b => b.name === bookName)
  if (!book) return []
  const chapter = book.chapters[chapterNumber - 1]
  if (!chapter) return []
  return chapter.map((text, i) => ({ verse: i + 1, text }))
}

/** Backwards-compatible wrapper defaulting to KJV. */
export async function getChapterVerses(
  bookName: string,
  chapterNumber: number
): Promise<VerseEntry[]> {
  return getChapterVersesByVersion(bookName, chapterNumber, 'KJV')
}

const flatCache = new Map<BibleVersion, FlatVerse[]>()

/**
 * Returns every verse of the Bible as a flat array in book/chapter/verse order.
 * Results are cached per version.
 */
export async function getAllVersesFlatByVersion(version: BibleVersion): Promise<FlatVerse[]> {
  const cached = flatCache.get(version)
  if (cached !== undefined) return cached
  const data = await loadBibleData(version)
  const flat: FlatVerse[] = []
  for (const book of data) {
    book.chapters.forEach((chapter, chapterIdx) => {
      chapter.forEach((text, verseIdx) => {
        flat.push({ book: book.name, chapter: chapterIdx + 1, verse: verseIdx + 1, text })
      })
    })
  }
  flatCache.set(version, flat)
  return flat
}

/** Backwards-compatible wrapper defaulting to KJV. */
export async function getAllVersesFlat(): Promise<FlatVerse[]> {
  return getAllVersesFlatByVersion('KJV')
}
