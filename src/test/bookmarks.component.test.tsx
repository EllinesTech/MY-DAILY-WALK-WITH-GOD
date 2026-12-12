import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent, cleanup } from '@testing-library/react'
import { BookmarksView } from '../features/bookmarks/BookmarksView'
import { STORAGE_KEYS } from '../storage'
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
}

function baseBookmark(book: string, chapter: number, verse?: number): BookmarkItem {
  return { book, chapter, ...(verse === undefined ? {} : { verse }), date: '2026-05-01T00:00:00.000Z' } as BookmarkItem
}

beforeEach(() => {
  localStorage.clear()
  cleanup()
})

describe('BookmarksView — verse-scoped deletion', () => {
  it('deleting one verse bookmark keeps sibling verse bookmarks and chapter-level bookmarks', () => {
    const john316 = baseBookmark('John', 3, 16)
    const john317 = baseBookmark('John', 3, 17)
    const john3Chapter = baseBookmark('John', 3) // chapter-level: no verse field
    const psalms11 = baseBookmark('Psalms', 1, 1)
    const bookmarks = [john316, john317, john3Chapter, psalms11]
    const setBookmarks = vi.fn()
    const setActive = vi.fn()
    const setNavigateToBible = vi.fn()

    const { container } = render(
      <BookmarksView
        t={t}
        lang="en"
        bookmarks={bookmarks}
        setBookmarks={setBookmarks}
        setActive={setActive}
        setNavigateToBible={setNavigateToBible}
        saved={[]}
        toggleSaved={vi.fn()}
        openDevotion={vi.fn()}
      />
    )

    // Cards render in bookmark order; the second card is John 3:17.
    const cards = container.querySelectorAll('.bookmark-card')
    expect(cards).toHaveLength(4)
    expect(cards[1].textContent).toContain('John')
    expect(cards[1].textContent).toContain('17')
    fireEvent.click(cards[1].querySelector('.delete-btn')!)

    expect(setBookmarks).toHaveBeenCalledTimes(1)
    const updated = setBookmarks.mock.calls[0][0] as BookmarkItem[]
    expect(updated).toHaveLength(3)
    expect(updated.map(b => `${b.book} ${b.chapter}:${b.verse ?? '-'}`).sort()).toEqual(
      ['John 3:-', 'John 3:16', 'Psalms 1:1'].sort()
    )
    // The persisted copy matches the in-memory copy.
    expect(JSON.parse(localStorage.getItem(STORAGE_KEYS.bookmarks)!)).toEqual(updated)
  })

  it('deleting a chapter-level bookmark keeps verse bookmarks of that chapter', () => {
    const john3Chapter = baseBookmark('John', 3)
    const john316 = baseBookmark('John', 3, 16)
    const bookmarks = [john3Chapter, john316]
    const setBookmarks = vi.fn()

    const { container } = render(
      <BookmarksView
        t={t}
        lang="en"
        bookmarks={bookmarks}
        setBookmarks={setBookmarks}
        setActive={vi.fn()}
        setNavigateToBible={vi.fn()}
        saved={[]}
        toggleSaved={vi.fn()}
        openDevotion={vi.fn()}
      />
    )

    const cards = container.querySelectorAll('.bookmark-card')
    expect(cards).toHaveLength(2)
    fireEvent.click(cards[0].querySelector('.delete-btn')!)

    const updated = setBookmarks.mock.calls[0][0] as BookmarkItem[]
    expect(updated).toHaveLength(1)
    expect(updated[0].book).toBe('John')
    expect(updated[0].verse).toBe(16)
  })
})
