import { BookOpen, X } from 'lucide-react'
import { saveBookmarks, chapterNoteKey } from '../../storage'
import { formatDateLocale } from '../../utils/date'
import type { BookmarkItem, SectionId } from '../../types'

interface Props {
  t: Record<string, string>
  lang: string
  bookmarks: BookmarkItem[]
  setBookmarks: (bm: BookmarkItem[]) => void
  setActive: (id: SectionId) => void
  setNavigateToBible: (book: string, chapter: number) => void
}

export function BookmarksView({ t, lang, bookmarks, setBookmarks, setActive, setNavigateToBible }: Props) {
  const deleteBookmark = (book: string, chapter: number, verse?: number) => {
    // Verse bookmarks must be scoped by verse: deleting one verse bookmark must
    // keep sibling verse bookmarks of the same chapter. Chapter-level bookmarks
    // (no verse) are matched only against other chapter-level bookmarks.
    const verseOf = (v: number | undefined) => (v == null || v <= 0 ? undefined : v)
    const target = verseOf(verse)
    const updated = bookmarks.filter(
      b => !(b.book === book && b.chapter === chapter && verseOf(b.verse) === target)
    )
    setBookmarks(updated)
    saveBookmarks(updated)
  }

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.eyebrowBookmarks}</p>
      <h1>{t.bookmarksAndNotes}</h1>
      <p className="subtext">{t.savedBookmarks}</p>
      {bookmarks.length === 0 && (
        <>
          <div className="notice" role="status">
            <BookOpen size={15} />
            {t.noBookmarks}
          </div>
          <button
            className="secondary-button"
            onClick={() => { setNavigateToBible('Genesis', 1); setActive('bible') }}
          >
            {t.readTheBible ?? 'Read the Bible'}
          </button>
        </>
      )}
      {bookmarks.map((bm, i) => {
        const noteKey = chapterNoteKey(bm.book, bm.chapter)
        const note = localStorage.getItem(noteKey) ?? ''
        return (
          <div className="bookmark-card" key={i}>
            <div className="bookmark-head">
              <div>
                <span className="bookmark-ref">
                  <BookOpen size={14} /> {bm.book} · {t.chapterLabel ?? 'Chapter'} {bm.chapter}{bm.verse ? ` : ${bm.verse}` : ''}
                </span>
                <span className="bookmark-date">{formatDateLocale(new Date(bm.date), lang)}</span>
              </div>
              <div className="bookmark-actions">
                <button
                  className="secondary-button"
                  onClick={() => { setNavigateToBible(bm.book, bm.chapter); setActive('bible') }}
                >
                  {t.openBookmark ?? 'Open'}
                </button>
                <button className="text-button delete-btn" onClick={() => deleteBookmark(bm.book, bm.chapter, bm.verse)}>
                  <X size={14} /> {t.deleteBookmark}
                </button>
              </div>
            </div>
            {note && (
              <div className="bookmark-note">
                <span className="eyebrow">{t.associatedNotes}</span>
                <p>{note}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
