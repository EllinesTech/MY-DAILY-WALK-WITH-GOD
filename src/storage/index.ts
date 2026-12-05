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

// ─── Devotion progress ────────────────────────────────────────────────────────

const DEVOTION_PROGRESS_KEY = 'daily-walk-devotion-progress';
const DEVOTION_NOTES_KEY = 'daily-walk-devotion-notes';

interface DevotionProgress {
  completedDays: number[];
  currentStreak: number;
  lastCompletedDate: string | null;
}

export function loadDevotionProgress(): DevotionProgress {
  try {
    return JSON.parse(
      localStorage.getItem(DEVOTION_PROGRESS_KEY) ??
        '{"completedDays":[],"currentStreak":0,"lastCompletedDate":null}'
    ) as DevotionProgress;
  } catch {
    return { completedDays: [], currentStreak: 0, lastCompletedDate: null };
  }
}

export function saveDevotionProgress(p: DevotionProgress): void {
  localStorage.setItem(DEVOTION_PROGRESS_KEY, JSON.stringify(p));
}

/** Adds dayNumber to completedDays and recalculates the streak. */
export function markDevotionComplete(dayNumber: number): void {
  const progress = loadDevotionProgress();

  // Add day if not already present.
  if (!progress.completedDays.includes(dayNumber)) {
    progress.completedDays.push(dayNumber);
  }

  // Recalculate streak: count consecutive days ending on today's dayNumber.
  const sorted = [...new Set(progress.completedDays)].sort((a, b) => a - b);
  let streak = 0;
  let current = dayNumber;
  while (sorted.includes(current)) {
    streak++;
    current--;
  }

  progress.currentStreak = streak;
  progress.lastCompletedDate = new Date().toISOString().slice(0, 10);
  saveDevotionProgress(progress);

  // Notify any mounted views (same tab) that progress changed.
  window.dispatchEvent(new Event('devotion-progress-changed'));
}

export function loadDevotionNotes(): Record<number, string> {
  try {
    return JSON.parse(
      localStorage.getItem(DEVOTION_NOTES_KEY) ?? '{}'
    ) as Record<number, string>;
  } catch {
    return {};
  }
}

export function saveDevotionNote(dayNumber: number, note: string): void {
  const notes = loadDevotionNotes();
  notes[dayNumber] = note;
  localStorage.setItem(DEVOTION_NOTES_KEY, JSON.stringify(notes));
}
