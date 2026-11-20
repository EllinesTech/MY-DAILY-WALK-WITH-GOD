/**
 * KJV Bible data access layer.
 *
 * The source JSON (bible-kjv.json) is ~4 MB, so we load it via a dynamic
 * import() so Vite code-splits it into a separate chunk that is only fetched
 * when the user opens the Bible reader.
 *
 * Data source: thiagobodruk/bible on GitHub (public domain KJV)
 * https://github.com/thiagobodruk/bible
 */

interface KjvBook {
  abbrev: string
  name: string
  chapters: string[][]
}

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

let cachedData: KjvBook[] | null = null

async function loadBibleData(): Promise<KjvBook[]> {
  if (cachedData !== null) return cachedData
  // Dynamic import lets Vite split the large JSON into its own chunk.
  const module = await import('./bible-kjv.json')
  cachedData = module.default as KjvBook[]
  return cachedData
}

/**
 * Returns the verses for a given book and chapter number (1-indexed).
 * Returns an empty array when no data is available for the combination.
 */
export async function getChapterVerses(
  bookName: string,
  chapterNumber: number
): Promise<VerseEntry[]> {
  const data = await loadBibleData()
  const book = data.find(b => b.name === bookName)
  if (!book) return []
  const chapter = book.chapters[chapterNumber - 1]
  if (!chapter) return []
  return chapter.map((text, i) => ({ verse: i + 1, text }))
}

let cachedFlat: FlatVerse[] | null = null

/**
 * Returns every verse of the Bible as a flat array in book/chapter/verse
 * order. The walk runs once per session (module memo), mirroring cachedData.
 */
export async function getAllVersesFlat(): Promise<FlatVerse[]> {
  if (cachedFlat !== null) return cachedFlat
  const data = await loadBibleData()
  const flat: FlatVerse[] = []
  for (const book of data) {
    book.chapters.forEach((chapter, chapterIdx) => {
      chapter.forEach((text, verseIdx) => {
        flat.push({ book: book.name, chapter: chapterIdx + 1, verse: verseIdx + 1, text })
      })
    })
  }
  cachedFlat = flat
  return cachedFlat
}
