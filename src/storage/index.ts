import type { BookmarkItem, JournalEntry, SavedPrayer } from '../types'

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

export function loadPrayers(): SavedPrayer[] {
  try {
    return JSON.parse(localStorage.getItem('daily-walk-prayers') ?? '[]') as SavedPrayer[]
  } catch {
    return []
  }
}

export function savePrayers(prayers: SavedPrayer[]): void {
  localStorage.setItem('daily-walk-prayers', JSON.stringify(prayers))
}

export function loadQuickSaves(): string[] {
  try {
    return JSON.parse(localStorage.getItem('daily-walk-quick-saves') ?? '[]') as string[]
  } catch {
    return []
  }
}

export function saveQuickSaves(items: string[]): void {
  localStorage.setItem('daily-walk-quick-saves', JSON.stringify(items))
}
