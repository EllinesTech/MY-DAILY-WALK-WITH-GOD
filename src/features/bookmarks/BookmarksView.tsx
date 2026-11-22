import { BookOpen, X } from 'lucide-react'
import { saveBookmarks } from '../../storage'
import type { BookmarkItem, SectionId } from '../../types'

interface Props {
  t: Record<string, string>
  bookmarks: BookmarkItem[]
  setBookmarks: (bm: BookmarkItem[]) => void
  setActive: (id: SectionId) => void
  setNavigateToBible: (book: string, chapter: number) => void
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
}

export function BookmarksView({ t, bookmarks, setBookmarks, setActive, setNavigateToBible }: Props) {
  const deleteBookmark = (book: string, chapter: number) => {
    const updated = bookmarks.filter(b => !(b.book === book && b.chapter === chapter))
    setBookmarks(updated)
    saveBookmarks(updated)
  }

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.eyebrowBookmarks}</p>
      <h1>{t.bookmarksAndNotes}</h1>
      <p className="subtext">{t.savedBookmarks}</p>
      {bookmarks.length === 0 && <p className="subtext">{t.noBookmarks}</p>}
      {bookmarks.map((bm, i) => {
        const noteKey = `daily-walk-notes-${bm.book}-${bm.chapter}`
        const note = localStorage.getItem(noteKey) ?? ''
        return (
          <div className="bookmark-card" key={i}>
            <div className="bookmark-head">
              <div>
                <span className="bookmark-ref"><BookOpen size={14} /> {bm.book} · Chapter {bm.chapter}{bm.verse ? ` : ${bm.verse}` : ''}</span>
                <span className="bookmark-date">{formatDate(bm.date)}</span>
              </div>
              <div className="bookmark-actions">
                <button
                  className="secondary-button"
                  onClick={() => { setNavigateToBible(bm.book, bm.chapter); setActive('bible') }}
                >
                  Open
                </button>
                <button className="text-button delete-btn" onClick={() => deleteBookmark(bm.book, bm.chapter)}>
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
