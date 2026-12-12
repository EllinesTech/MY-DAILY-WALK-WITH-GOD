import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent, cleanup, waitFor } from '@testing-library/react'
import { BookmarksView } from '../features/bookmarks/BookmarksView'
import { DevotionView, devotionSaveKey } from '../features/devotion/DevotionView'
import { PrayerHistoryView } from '../features/prayers/PrayerHistoryView'
import { STORAGE_KEYS, loadQuickSaves, saveQuickSaves, loadPrayers, savePrayers } from '../storage'
import { getDevotionByDay } from '../data/devotions/devotionService'
import { hymns } from '../data/hymns'
import { getChapterVerses } from '../data/bible'
import { I18N } from '../data/i18n'
import type { BookmarkItem } from '../types'

const t: Record<string, string> = {
  eyebrowBookmarks: 'BOOKMARKS',
  bookmarksAndNotes: 'Bookmarks & notes',
  savedBookmarks: 'Your saved bookmarks',
  noBookmarks: 'No bookmarks yet',
  readTheBible: 'Read the Bible',
  chapterLabel: 'Chapter',
  openBookmark: 'Open',
  deleteBookmark: 'Delete',
  associatedNotes: 'Notes',
  savedItemsTitle: 'Saved items',
  savedItemsDesc: 'Verses, devotions and hymns you saved',
  savedVerses: 'Saved verses',
  savedDevotions: 'Saved devotions',
  savedHymns: 'Saved hymns',
  noSavedItems: 'Nothing saved yet',
  dayLabel: 'Day',
  hymnRemoveSaved: 'Remove from saved',
  devotionDailyEyebrow: 'DAILY DEVOTION',
  devotionPrevious: 'Previous',
  devotionNext: 'Next',
  devotionThinkAboutIt: 'Think about it',
  devotionReflect: 'Reflect',
  devotionLetUsPray: 'Let us pray',
  devotionMarkComplete: 'Mark complete',
  devotionCompleted: 'Completed ✓',
  saveThisDevotion: 'Save this devotion',
  devotionSaved: 'Devotion saved ✓',
  eyebrowPrayer: 'PRAYER',
  prayerHistory: 'Prayer history',
  back: 'Back',
  newPrayer: 'New prayer',
  notesLocal: 'Stored on this device',
  allPrayers: 'All',
  pendingPrayers: 'Pending',
  answeredPrayers: 'Answered',
  archivedPrayers: 'Archived',
  searchPrayers: 'Search prayers',
  noPrayersYet: 'No prayer requests yet',
  createFirstPrayer: 'Create your first prayer',
  dateCreated: 'Created',
  deletePrayer: 'Delete',
  confirmDelete: 'Confirm delete',
  savedPrayersTitle: 'Saved prayers',
  savedPrayersEmpty: 'No saved prayers yet',
}

const bookmarks: BookmarkItem[] = []

function renderBookmarks(overrides: { saved?: string[]; toggleSaved?: (item: string) => void; openDevotion?: (day: number) => void } = {}) {
  const toggleSaved = overrides.toggleSaved ?? vi.fn()
  const openDevotion = overrides.openDevotion ?? vi.fn()
  const setActive = vi.fn()
  const setNavigateToBible = vi.fn()
  const view = render(
    <BookmarksView
      t={t}
      lang="en"
      bookmarks={bookmarks}
      setBookmarks={vi.fn()}
      setActive={setActive}
      setNavigateToBible={setNavigateToBible}
      saved={overrides.saved ?? loadQuickSaves()}
      toggleSaved={toggleSaved}
      openDevotion={openDevotion}
    />
  )
  return { ...view, toggleSaved, openDevotion, setActive, setNavigateToBible }
}

beforeEach(() => {
  localStorage.clear()
  cleanup()
})

describe('BookmarksView — saved items section', () => {
  it('lists saved verses, devotions and hymns from quick-saves storage', () => {
    const devotionDay = 5
    const devotion = getDevotionByDay(devotionDay)!
    const hymn = hymns[0]
    saveQuickSaves(['John 3:16', devotionSaveKey(devotionDay), hymn.id, 'unknown-legacy-key'])
    const { container } = renderBookmarks()

    const rows = container.querySelectorAll('.saved-row')
    expect(rows).toHaveLength(3) // the unknown legacy key is skipped, never guessed
    expect(container.textContent).toContain('John 3:16')
    expect(container.textContent).toContain(`Day ${devotionDay} · ${devotion.title}`)
    expect(container.textContent).toContain(`${hymn.title} · ${hymn.category}`)
    expect(container.textContent).toContain('Saved verses')
    expect(container.textContent).toContain('Saved devotions')
    expect(container.textContent).toContain('Saved hymns')
    // Empty bookmark state still renders alongside the populated saved section.
    expect(container.textContent).toContain('No bookmarks yet')
    expect(container.textContent).not.toContain('Nothing saved yet')
  })

  it('renders the localized saved-items empty state when nothing is saved', () => {
    const { container } = renderBookmarks()
    expect(container.querySelectorAll('.saved-row')).toHaveLength(0)
    expect(container.textContent).toContain('Nothing saved yet')
    expect(container.textContent).toContain('Saved items')
  })

  it('removing a saved item calls the shared quick-saves toggle', () => {
    saveQuickSaves(['John 3:16', devotionSaveKey(2)])
    const toggleSaved = vi.fn()
    const { container } = renderBookmarks({ toggleSaved })
    const rows = container.querySelectorAll('.saved-row')
    expect(rows).toHaveLength(2)
    fireEvent.click(rows[0].querySelector('.delete-btn')!)
    expect(toggleSaved).toHaveBeenCalledTimes(1)
    expect(toggleSaved).toHaveBeenCalledWith('John 3:16')
  })

  it('opening rows navigates to the Bible reader, the devotion day and the hymns section', () => {
    const devotionDay = 7
    saveQuickSaves(['John 3:16', devotionSaveKey(devotionDay), hymns[1].id])
    const result = renderBookmarks()
    const rows = result.container.querySelectorAll('.saved-row')
    expect(rows).toHaveLength(3)

    fireEvent.click(rows[0].querySelector('.saved-row-main')!)
    expect(result.setNavigateToBible).toHaveBeenCalledWith('John', 3)
    expect(result.setActive).toHaveBeenCalledWith('bible')

    fireEvent.click(rows[1].querySelector('.saved-row-main')!)
    expect(result.openDevotion).toHaveBeenCalledWith(devotionDay)

    fireEvent.click(rows[2].querySelector('.saved-row-main')!)
    expect(result.setActive).toHaveBeenCalledWith('hymns')
  })

  it('shows the verse text preview fetched from the Bible data layer', async () => {
    saveQuickSaves(['John 3:16'])
    const { container } = renderBookmarks()
    const verses = await getChapterVerses('John', 3)
    const expected = verses.find(v => v.verse === 16)!.text
    await waitFor(() => {
      expect(container.querySelector('.saved-row small')!.textContent).toContain(expected.slice(0, 24))
    })
  })
})

describe('DevotionView — opening a saved devotion', () => {
  it('renders the requested initial day instead of today', () => {
    const day = 12
    const devotion = getDevotionByDay(day)!
    const { container } = render(
      <DevotionView
        t={t}
        lang="en"
        saved={[]}
        toggleSaved={vi.fn()}
        initialDay={day}
      />
    )
    expect(container.textContent).toContain(devotion.title)
    expect(container.textContent).toContain(devotion.mainScripture.reference)
  })
})

describe('PrayerHistoryView — saved private prayers group', () => {
  it('renders saved prayers from storage with a remove action that persists', () => {
    savePrayers([
      { text: 'Lord, guide my steps today and keep me humble.', date: '2026-01-02T00:00:00.000Z' },
      { text: 'Father, heal my friend.', date: '2026-01-03T00:00:00.000Z' },
    ])
    const { container } = render(<PrayerHistoryView t={t} lang="en" onBack={vi.fn()} />)

    expect(container.textContent).toContain('Saved prayers')
    const cards = container.querySelectorAll('.saved-prayer-card')
    expect(cards).toHaveLength(2)
    expect(container.textContent).toContain('Lord, guide my steps today and keep me humble.')

    // Removal is confirmed before it persists, mirroring prayer-request deletion.
    fireEvent.click(cards[0].querySelector('.delete-btn')!)
    expect(loadPrayers()).toHaveLength(2)
    fireEvent.click(cards[0].querySelector('.delete-btn')!)
    const remaining = loadPrayers()
    expect(remaining).toHaveLength(1)
    expect(remaining[0].text).toBe('Father, heal my friend.')
    expect(container.querySelectorAll('.saved-prayer-card')).toHaveLength(1)
    expect(container.textContent).not.toContain('Lord, guide my steps today')
  })

  it('shows the localized empty state when no private prayers are saved', () => {
    const { container } = render(<PrayerHistoryView t={t} lang="en" onBack={vi.fn()} />)
    expect(container.textContent).toContain('Saved prayers')
    expect(container.textContent).toContain('No saved prayers yet')
    expect(container.querySelectorAll('.saved-prayer-card')).toHaveLength(0)
  })
})

describe('saved messaging i18n', () => {
  it('accurate savedToast key exists in both languages and the misleading key is gone', () => {
    expect(I18N.en.savedToast).toBe('Saved ✓')
    expect(I18N.sw.savedToast).toBe('Imehifadhiwa ✓')
    expect('savedToBookmarks' in I18N.en).toBe(false)
    expect('savedToBookmarks' in I18N.sw).toBe(false)
  })

  it('saved-items and saved-prayers keys exist with en+sw parity', () => {
    const keys = [
      'savedItemsTitle', 'savedItemsDesc', 'savedVerses', 'savedDevotions', 'savedHymns',
      'noSavedItems', 'dayLabel', 'savedPrayersTitle', 'savedPrayersEmpty',
    ]
    for (const key of keys) {
      expect(I18N.en[key as keyof typeof I18N.en]).toBeTruthy()
      expect(I18N.sw[key as keyof typeof I18N.sw]).toBeTruthy()
    }
  })

  it('quick-saves and saved prayers stay inside the backup payload keys', () => {
    expect(STORAGE_KEYS.quickSaves).toBe('daily-walk-quick-saves')
    expect(STORAGE_KEYS.prayers).toBe('daily-walk-prayers')
    expect(Object.values(STORAGE_KEYS)).toContain('daily-walk-quick-saves')
    expect(Object.values(STORAGE_KEYS)).toContain('daily-walk-prayers')
  })
})
