import { beforeEach, describe, it, expect } from 'vitest'
import {
  STORAGE_KEYS,
  STORAGE_KEY_PREFIXES,
  chapterNoteKey,
  highlightStorageKey,
  prayerBookmarkKey,
  collectBackupData,
  applyBackupData,
  isAppStorageKey,
} from '../storage'

beforeEach(() => {
  localStorage.clear()
})

/** Dynamic (runtime-built) keys the app writes in addition to STORAGE_KEYS. */
const DYNAMIC_KEYS = [
  chapterNoteKey('Genesis', 1),
  chapterNoteKey('John', 3),
  highlightStorageKey('John', 3, 16),
  prayerBookmarkKey('topic-guid-1'),
]

/** Keys the app owns that must never appear in a backup payload. */
const FOREIGN_KEYS = ['daily-verse:en-2026-01-01', 'unrelated-extension-key']

describe('canonical STORAGE_KEYS list', () => {
  it('has unique key names', () => {
    const values = Object.values(STORAGE_KEYS)
    expect(new Set(values).size).toBe(values.length)
  })

  it('covers every persisted category the app writes', () => {
    // Bookmarks / notes / highlights / quick saves (incl. hymn favourites)
    expect(STORAGE_KEYS.bookmarks).toBe('daily-walk-bookmarks')
    expect(chapterNoteKey('Genesis', 1)).toBe('daily-walk-notes-Genesis-1')
    expect(highlightStorageKey('John', 3, 16)).toBe('highlights-John-3-16')
    expect(STORAGE_KEYS.quickSaves).toBe('daily-walk-quick-saves')
    // Journal
    expect(STORAGE_KEYS.journalEntries).toBe('daily-walk-journal-entries')
    expect(STORAGE_KEYS.journalDraft).toBe('daily-walk-journal')
    // Prayers / topics / history + requests
    expect(STORAGE_KEYS.prayers).toBe('daily-walk-prayers')
    expect(STORAGE_KEYS.prayerRequests).toBe('daily-walk-prayer-requests')
    expect(prayerBookmarkKey('t1')).toBe('prayer-bookmark-t1')
    // Plan / academy / devotion progress
    expect(STORAGE_KEYS.planProgress).toBe('daily-walk-plan-progress')
    expect(STORAGE_KEYS.academyProgress).toBe('daily-walk-academy-progress')
    expect(STORAGE_KEYS.devotionProgress).toBe('daily-walk-devotion-progress')
    expect(STORAGE_KEYS.devotionNotes).toBe('daily-walk-devotion-notes')
    // Reader + appearance + install prefs
    expect(STORAGE_KEYS.bibleVersion).toBe('bible-version')
    expect(STORAGE_KEYS.bibleFontSize).toBe('bible-font-size')
    expect(STORAGE_KEYS.bibleLastRead).toBe('bible-last-read')
    expect(STORAGE_KEYS.hymnFontSize).toBe('hymn-font-size')
    expect(STORAGE_KEYS.theme).toBe('daily-walk-theme')
    expect(STORAGE_KEYS.lang).toBe('daily-walk-lang')
    expect(STORAGE_KEYS.fontSize).toBe('daily-walk-fontsize')
    expect(STORAGE_KEYS.installBannerDismissed).toBe('pwa-install-dismissed')
  })

  it('prefix list recognises canonical keys as app-owned', () => {
    for (const key of Object.values(STORAGE_KEYS)) {
      expect(isAppStorageKey(key), `key not recognised: ${key}`).toBe(true)
    }
    expect(STORAGE_KEY_PREFIXES.length).toBeGreaterThan(0)
  })
})

describe('export payload completeness (Settings export)', () => {
  it('includes every canonical STORAGE_KEYS entry plus dynamic keys', () => {
    for (const key of Object.values(STORAGE_KEYS)) {
      localStorage.setItem(key, 'seed')
    }
    for (const key of DYNAMIC_KEYS) {
      localStorage.setItem(key, 'seed')
    }
    for (const key of FOREIGN_KEYS) {
      localStorage.setItem(key, 'seed')
    }
    const payload = collectBackupData()
    const missingCanonical = Object.values(STORAGE_KEYS).filter(k => !(k in payload))
    expect(missingCanonical, `canonical keys missing from export: ${missingCanonical.join(', ')}`).toHaveLength(0)
    const missingDynamic = DYNAMIC_KEYS.filter(k => !(k in payload))
    expect(missingDynamic, `dynamic keys missing from export: ${missingDynamic.join(', ')}`).toHaveLength(0)
    for (const key of FOREIGN_KEYS) {
      expect(key in payload).toBe(false)
    }
  })

  it('returns an empty payload when storage is empty', () => {
    expect(collectBackupData()).toEqual({})
  })
})

describe('import restore (Settings import)', () => {
  it('restores every canonical and dynamic key, skips foreign keys', () => {
    const payload: Record<string, unknown> = {}
    for (const key of Object.values(STORAGE_KEYS)) {
      payload[key] = `restored:${key}`
    }
    for (const key of DYNAMIC_KEYS) {
      payload[key] = 'restored-dynamic'
    }
    payload[FOREIGN_KEYS[0]] = 'should-not-restore'
    payload['daily-walk-injected'] = 'prefix-valid-but-unknown-key-restores-anyway'

    const restored = applyBackupData(payload)
    expect(restored).toBe(Object.keys(payload).length - 1)

    for (const key of Object.values(STORAGE_KEYS)) {
      expect(localStorage.getItem(key)).toBe(`restored:${key}`)
    }
    for (const key of DYNAMIC_KEYS) {
      expect(localStorage.getItem(key)).toBe('restored-dynamic')
    }
    expect(localStorage.getItem(FOREIGN_KEYS[0])).toBeNull()
  })

  it('ignores malformed payloads defensively without throwing', () => {
    expect(applyBackupData({})).toBe(0)
    expect(applyBackupData(null as unknown as Record<string, unknown>)).toBe(0)
    // Non-string values are skipped instead of corrupting storage.
    expect(applyBackupData({ [STORAGE_KEYS.bookmarks]: { not: 'a string' } })).toBe(0)
    expect(localStorage.getItem(STORAGE_KEYS.bookmarks)).toBeNull()
  })

  it('round-trips real stored shapes through export then import', () => {
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify([{ book: 'Genesis', chapter: 1, verse: 1, date: '2026-01-01' }]))
    localStorage.setItem(STORAGE_KEYS.devotionProgress, JSON.stringify({ completedDays: [1, 2], currentStreak: 2, lastCompletedDate: '2026-01-02' }))
    localStorage.setItem(chapterNoteKey('Genesis', 1), 'first note')

    const payload = collectBackupData()
    localStorage.clear()
    applyBackupData(payload)

    expect(JSON.parse(localStorage.getItem(STORAGE_KEYS.bookmarks)!)).toEqual([
      { book: 'Genesis', chapter: 1, verse: 1, date: '2026-01-01' },
    ])
    expect(JSON.parse(localStorage.getItem(STORAGE_KEYS.devotionProgress)!)).toEqual({
      completedDays: [1, 2], currentStreak: 2, lastCompletedDate: '2026-01-02',
    })
    expect(localStorage.getItem(chapterNoteKey('Genesis', 1))).toBe('first note')
  })
})
