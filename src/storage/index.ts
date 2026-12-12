import type { BookmarkItem, JournalEntry, SavedPrayer, PrayerRequest } from '../types'

// ─── Canonical storage keys ──────────────────────────────────────────────────

/**
 * Every localStorage key the app writes, as a single canonical map.
 * Loaders/savers and the Settings export/import both read from here so a new
 * feature cannot silently fall outside the backup payload.
 *
 * Keys with dynamic suffixes (chapter notes, verse highlights, prayer-topic
 * bookmarks) are represented by their prefixes in STORAGE_KEY_PREFIXES below.
 */
export const STORAGE_KEYS = {
  bookmarks: 'daily-walk-bookmarks',
  journalEntries: 'daily-walk-journal-entries',
  journalDraft: 'daily-walk-journal',
  prayers: 'daily-walk-prayers',
  prayerRequests: 'daily-walk-prayer-requests',
  quickSaves: 'daily-walk-quick-saves',
  devotionProgress: 'daily-walk-devotion-progress',
  devotionNotes: 'daily-walk-devotion-notes',
  planProgress: 'daily-walk-plan-progress',
  academyProgress: 'daily-walk-academy-progress',
  theme: 'daily-walk-theme',
  lang: 'daily-walk-lang',
  fontSize: 'daily-walk-fontsize',
  bibleVersion: 'bible-version',
  bibleFontSize: 'bible-font-size',
  bibleLastRead: 'bible-last-read',
  hymnFontSize: 'hymn-font-size',
  installBannerDismissed: 'pwa-install-dismissed',
} as const

/** Prefixes of keys whose full name is built at runtime (notes/highlights/etc.). */
export const STORAGE_KEY_PREFIXES = [
  'daily-walk-',      // canonical keys + 'daily-walk-notes-<book>-<chapter>'
  'bible-',
  'hymn-',
  'highlights-',
  'prayer-bookmark-',
] as const

/** True when a localStorage key belongs to the app's persisted user data. */
export function isAppStorageKey(key: string): boolean {
  if (key === STORAGE_KEYS.installBannerDismissed) return true
  return STORAGE_KEY_PREFIXES.some(p => key.startsWith(p))
}

/** Collects every persisted app value for the Settings export payload. */
export function collectBackupData(): Record<string, string> {
  const data: Record<string, string> = {}
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (!k || !isAppStorageKey(k)) continue
      const v = localStorage.getItem(k)
      if (typeof v === 'string') data[k] = v
    }
  } catch {
    // Storage unavailable — export what we have (possibly nothing).
  }
  return data
}

/** Restores persisted app values from a backup payload, defensively. Returns keys restored. */
export function applyBackupData(data: Record<string, unknown>): number {
  let restored = 0
  for (const [k, v] of Object.entries(data ?? {})) {
    if (!isAppStorageKey(k) || typeof v !== 'string') continue
    try { localStorage.setItem(k, v); restored++ } catch { /* ignore */ }
  }
  return restored
}

/** Parse a stored JSON array defensively — corrupted or non-array values yield []. */
function parseArray<T>(raw: string | null): T[] {
  try {
    const parsed = JSON.parse(raw ?? '[]')
    return Array.isArray(parsed) ? (parsed as T[]) : []
  } catch {
    return []
  }
}

export function loadBookmarks(): BookmarkItem[] {
  return parseArray<BookmarkItem>(localStorage.getItem(STORAGE_KEYS.bookmarks))
}

export function saveBookmarks(bm: BookmarkItem[]): void {
  try { localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bm)) } catch { /* ignore */ }
}

export function loadJournalEntries(): JournalEntry[] {
  return parseArray<JournalEntry>(localStorage.getItem(STORAGE_KEYS.journalEntries))
}

export function saveJournalEntries(entries: JournalEntry[]): void {
  try { localStorage.setItem(STORAGE_KEYS.journalEntries, JSON.stringify(entries)) } catch { /* ignore */ }
}

export function loadPrayers(): SavedPrayer[] {
  return parseArray<SavedPrayer>(localStorage.getItem(STORAGE_KEYS.prayers))
}

export function savePrayers(prayers: SavedPrayer[]): void {
  try { localStorage.setItem(STORAGE_KEYS.prayers, JSON.stringify(prayers)) } catch { /* ignore */ }
}

export function loadQuickSaves(): string[] {
  return parseArray<string>(localStorage.getItem(STORAGE_KEYS.quickSaves))
}

export function saveQuickSaves(items: string[]): void {
  try { localStorage.setItem(STORAGE_KEYS.quickSaves, JSON.stringify(items)) } catch { /* ignore */ }
}

// ─── Dynamic storage-key builders (notes / highlights / prayer bookmarks) ────

/** localStorage key for a chapter note attached to a bookmark/reader chapter. */
export function chapterNoteKey(book: string, chapter: number): string {
  return `daily-walk-notes-${book}-${chapter}`
}

/** localStorage key marking one verse as highlighted. */
export function highlightStorageKey(book: string, chapter: number, verse: number): string {
  return `highlights-${book}-${chapter}-${verse}`
}

/** localStorage key bookmarking a prayer topic. */
export function prayerBookmarkKey(topicId: string): string {
  return `prayer-bookmark-${topicId}`
}

// ─── Prayer requests (Prayer History) ───────────────────────────────────────

const PRAYER_REQUESTS_KEY = STORAGE_KEYS.prayerRequests;

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export function loadPrayerRequests(): PrayerRequest[] {
  return parseArray<PrayerRequest>(localStorage.getItem(PRAYER_REQUESTS_KEY));
}

export function savePrayerRequests(r: PrayerRequest[]): void {
  try { localStorage.setItem(PRAYER_REQUESTS_KEY, JSON.stringify(r)); } catch { /* ignore */ }
}

export function addPrayerRequest(req: PrayerRequest): void {
  savePrayerRequests([...loadPrayerRequests(), req]);
}

export function updatePrayerRequest(id: string, updates: Partial<PrayerRequest>): void {
  savePrayerRequests(
    loadPrayerRequests().map(r => (r.id === id ? { ...r, ...updates, id: r.id } : r))
  );
}

export function deletePrayerRequest(id: string): void {
  savePrayerRequests(loadPrayerRequests().filter(r => r.id !== id));
}

export function markPrayerAnswered(id: string, dateAnswered: string, notes?: string): void {
  savePrayerRequests(
    loadPrayerRequests().map(r =>
      r.id === id
        ? { ...r, status: 'ANSWERED' as const, dateAnswered, ...(notes !== undefined ? { notes } : {}) }
        : r
    )
  );
}

export interface PrayerStats {
  total: number;
  pending: number;
  answered: number;
  archived: number;
  /** answered / (total - archived), or 0 when there are no non-archived prayers. */
  answerRate: number;
  mostUsedCategory: string | null;
}

export function computePrayerStats(requests: PrayerRequest[]): PrayerStats {
  const total = requests.length;
  const pending = requests.filter(r => r.status === 'PENDING').length;
  const answered = requests.filter(r => r.status === 'ANSWERED').length;
  const archived = requests.filter(r => r.status === 'ARCHIVED').length;
  const nonArchived = total - archived;
  const answerRate = nonArchived > 0 ? answered / nonArchived : 0;
  const counts = new Map<string, number>();
  for (const r of requests) {
    counts.set(r.category, (counts.get(r.category) ?? 0) + 1);
  }
  let mostUsedCategory: string | null = null;
  let best = 0;
  for (const [category, count] of counts) {
    if (count > best) {
      best = count;
      mostUsedCategory = category;
    }
  }
  return { total, pending, answered, archived, answerRate, mostUsedCategory };
}

// ─── Devotion progress ────────────────────────────────────────────────────────

const DEVOTION_PROGRESS_KEY = STORAGE_KEYS.devotionProgress;
const DEVOTION_NOTES_KEY = STORAGE_KEYS.devotionNotes;

export interface DevotionProgress {
  completedDays: number[];
  currentStreak: number;
  lastCompletedDate: string | null;
}

const EMPTY_DEVOTION_PROGRESS: DevotionProgress = {
  completedDays: [], currentStreak: 0, lastCompletedDate: null,
};

export function loadDevotionProgress(): DevotionProgress {
  try {
    const parsed = JSON.parse(
      localStorage.getItem(DEVOTION_PROGRESS_KEY) ??
        '{"completedDays":[],"currentStreak":0,"lastCompletedDate":null}'
    ) as Partial<DevotionProgress>;
    return {
      completedDays: Array.isArray(parsed.completedDays)
        ? parsed.completedDays.filter((d): d is number => typeof d === 'number')
        : [],
      currentStreak: typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
      lastCompletedDate: typeof parsed.lastCompletedDate === 'string' ? parsed.lastCompletedDate : null,
    };
  } catch {
    return EMPTY_DEVOTION_PROGRESS;
  }
}

export function saveDevotionProgress(p: DevotionProgress): void {
  try { localStorage.setItem(DEVOTION_PROGRESS_KEY, JSON.stringify(p)); } catch { /* ignore */ }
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
    const parsed = JSON.parse(
      localStorage.getItem(DEVOTION_NOTES_KEY) ?? '{}'
    ) as Record<number, string>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveDevotionNote(dayNumber: number, note: string): void {
  const notes = loadDevotionNotes();
  notes[dayNumber] = note;
  try { localStorage.setItem(DEVOTION_NOTES_KEY, JSON.stringify(notes)); } catch { /* ignore */ }
}

// ─── Reading plan progress (Plans + Home dashboard) ──────────────────────────

export interface PlanProgress {
  planId: string;
  startDate: string;               // ISO date YYYY-MM-DD
  completedDays: number[];         // list of completed day numbers
  completedChapters: Record<number, string[]>; // dayNum -> ['Mark 1', ...]
}

const PLAN_PROGRESS_KEY = STORAGE_KEYS.planProgress;

export function loadPlanProgress(): PlanProgress | null {
  try {
    const raw = localStorage.getItem(PLAN_PROGRESS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlanProgress>;
    if (!parsed || typeof parsed.planId !== 'string') return null;
    return {
      planId: parsed.planId,
      startDate: typeof parsed.startDate === 'string' ? parsed.startDate : '',
      completedDays: Array.isArray(parsed.completedDays)
        ? parsed.completedDays.filter((d): d is number => typeof d === 'number')
        : [],
      completedChapters:
        parsed.completedChapters && typeof parsed.completedChapters === 'object'
          ? parsed.completedChapters
          : {},
    };
  } catch {
    return null;
  }
}

export function savePlanProgress(p: PlanProgress | null): void {
  try {
    if (p === null) {
      localStorage.removeItem(PLAN_PROGRESS_KEY);
    } else {
      localStorage.setItem(PLAN_PROGRESS_KEY, JSON.stringify(p));
    }
  } catch {
    // Storage unavailable (private mode / quota) — in-memory state still updates.
  }
}

// ─── Academy progress (Academy + Home dashboard) ─────────────────────────────

export interface AcademyProgress {
  completedLessons: string[]; // lesson ids
}

const ACADEMY_PROGRESS_KEY = STORAGE_KEYS.academyProgress;

export function loadAcademyProgress(): AcademyProgress {
  try {
    const parsed = JSON.parse(
      localStorage.getItem(ACADEMY_PROGRESS_KEY) ?? '{"completedLessons":[]}'
    ) as Partial<AcademyProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((id): id is string => typeof id === 'string')
        : [],
    };
  } catch {
    return { completedLessons: [] };
  }
}

export function saveAcademyProgress(p: AcademyProgress): void {
  try {
    localStorage.setItem(ACADEMY_PROGRESS_KEY, JSON.stringify(p));
  } catch {
    // Storage unavailable — in-memory state still updates.
  }
}
