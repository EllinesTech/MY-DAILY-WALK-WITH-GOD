import type { BookmarkItem, JournalEntry } from '../types'

export function loadBookmarks(): BookmarkItem[] {
  try {
    return JSON.parse(localStorage.getItem('daily-walk-bookmarks') ?? '[]') as BookmarkItem[]
  } catch {
    return []
  }
}

export function saveBookmarks(bm: BookmarkItem[]): void {
  localStorage.setItem('daily-walk-bookmarks', JSON.stringify(bm))
}

export function loadJournalEntries(): JournalEntry[] {
  try {
    return JSON.parse(localStorage.getItem('daily-walk-journal-entries') ?? '[]') as JournalEntry[]
  } catch {
    return []
  }
}

export function saveJournalEntries(entries: JournalEntry[]): void {
  localStorage.setItem('daily-walk-journal-entries', JSON.stringify(entries))
}
