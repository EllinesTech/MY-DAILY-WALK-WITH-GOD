// Re-export types from their source files so consumers can import from @/types
export type { Situation } from '../data/situations'
export type { Lang } from '../data/i18n'
export type { SectionId } from '../content'
export type { BibleRef, Hymn, PrayerTopic, PrayerRequest } from './prayer'

// App-only types (not defined elsewhere)
export interface BookmarkItem {
  book: string
  chapter: number
  verse: number
  date: string
}

export interface JournalEntry {
  date: string
  text: string
}

export interface SavedPrayer {
  text: string
  date: string
}
