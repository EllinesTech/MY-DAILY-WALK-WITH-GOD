import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Bookmark, BookOpen, Check, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { books } from '../../content'
import type { BookmarkItem } from '../../types'
import { AudioPlayer } from '../../components/bible/AudioPlayer'
import { getChapterVerses, type VerseEntry } from '../../data/bible'

interface Props {
  t: Record<string, string>
  bookmarks: BookmarkItem[]
  setBookmarks: (bm: BookmarkItem[]) => void
  // Allow navigation from bookmarks page
  initialBook?: string | null
  initialChapter?: number | null
}

export function BibleView({ t, bookmarks, setBookmarks, initialBook = null, initialChapter = null }: Props) {
  const [query, setQuery] = useState('')
  const [selectedBook, setSelectedBook] = useState<string | null>(initialBook)
  const [selectedChapter, setSelectedChapter] = useState<number | null>(initialChapter)
  const [highlight, setHighlight] = useState(false)
  const [activeVerseIndex, setActiveVerseIndex] = useState<number | null>(null)
  const [chapterNote, setChapterNote] = useState(() => {
    if (initialBook && initialChapter) {
      return localStorage.getItem(`daily-walk-notes-${initialBook}-${initialChapter}`) ?? ''
    }
    return ''
  })
  const [chapterNoteSaved, setChapterNoteSaved] = useState(false)
  const [verses, setVerses] = useState<VerseEntry[]>([])
  const [versesLoading, setVersesLoading] = useState(false)
  const [bookmarkConfirmed, setBookmarkConfirmed] = useState(false)

  // Scroll the highlighted verse into view when activeVerseIndex changes
  useEffect(() => {
    if (activeVerseIndex === null) return
    document.querySelector('.verse-reading')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [activeVerseIndex])

  const filteredBooks = useMemo(
    () => books.filter(book => book.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  )

  // Load verses whenever book or chapter changes
  useEffect(() => {
    if (!selectedBook || !selectedChapter) {
      setVerses([])
      return
    }
    let cancelled = false
    setVersesLoading(true)
    setVerses([])
    getChapterVerses(selectedBook, selectedChapter).then(result => {
      if (!cancelled) {
        setVerses(result)
        setVersesLoading(false)
      }
    }).catch(() => {
      if (!cancelled) {
        setVerses([])
        setVersesLoading(false)
      }
    })
    return () => { cancelled = true }
  }, [selectedBook, selectedChapter])

  const addBookmark = () => {
    if (!selectedBook || !selectedChapter) return
    const bm: BookmarkItem = { book: selectedBook, chapter: selectedChapter, verse: 1, date: new Date().toISOString() }
    const updated = [...bookmarks.filter(b => !(b.book === selectedBook && b.chapter === selectedChapter)), bm]
    setBookmarks(updated)
    localStorage.setItem('daily-walk-bookmarks', JSON.stringify(updated))
    setBookmarkConfirmed(true)
    setTimeout(() => setBookmarkConfirmed(false), 2000)
  }

  const saveChapterNote = () => {
    if (selectedBook && selectedChapter) {
      const key = `daily-walk-notes-${selectedBook}-${selectedChapter}`
      localStorage.setItem(key, chapterNote)
      setChapterNoteSaved(true)
    }
  }

  const handleSelectBook = (name: string) => {
    setSelectedBook(name)
    setSelectedChapter(null)
    setActiveVerseIndex(null)
    setChapterNote('')
    setChapterNoteSaved(false)
  }

  const handleSelectChapter = (ch: number) => {
    setSelectedChapter(ch)
    setActiveVerseIndex(null)
    if (selectedBook) {
      const key = `daily-walk-notes-${selectedBook}-${ch}`
      setChapterNote(localStorage.getItem(key) ?? '')
      setChapterNoteSaved(false)
    }
  }

  return (
    <div className="page">
      <p className="eyebrow">{t.eyebrowBible}</p>
      <h1>{t.holyBible}</h1>

      {/* Book list */}
      {!selectedBook && (
        <>
          <p className="subtext">{t.bibleSubtext}</p>
          <div className="search-box">
            <Search size={18} />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.findBook} />
          </div>
          {(['Old Testament', 'New Testament'] as const).map(testament => {
            const group = filteredBooks.filter(b => b.testament === testament)
            if (group.length === 0) return null
            return (
              <div key={testament}>
                <h2 className="testament-heading">{testament}</h2>
                <div className="book-grid">
                  {group.map(book => (
                    <button className="book-card" key={book.name} onClick={() => handleSelectBook(book.name)}>
                      <BookOpen size={18} /><b>{book.name}</b>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </>
      )}

      {/* Chapter list */}
      {selectedBook && !selectedChapter && (() => {
        const bookData = books.find(b => b.name === selectedBook)!
        return (
          <>
            <button className="back-button" onClick={() => setSelectedBook(null)}>
              <ArrowLeft size={16} /> {t.back}
            </button>
            <h2 className="bible-book-title">{selectedBook}</h2>
            <p className="subtext">{t.chapterList} — {bookData.chapters} chapters</p>
            <div className="chapter-grid">
              {Array.from({ length: bookData.chapters }, (_, i) => i + 1).map(ch => (
                <button key={ch} className="chapter-btn" onClick={() => handleSelectChapter(ch)}>
                  {ch}
                </button>
              ))}
            </div>
          </>
        )
      })()}

      {/* Reading frame */}
      {selectedBook && selectedChapter && (() => {
        const bookData = books.find(b => b.name === selectedBook)!
        return (
          <>
            <button className="back-button" onClick={() => setSelectedChapter(null)}>
              <ArrowLeft size={16} /> {t.back}
            </button>
            <div className="panel reading-panel reading-frame">
              <span className="gold-label">{t.scripture}</span>
              <h2 className="reading-book-title">{selectedBook} {t.chapterList} {selectedChapter}</h2>
              <AudioPlayer
                verses={verses}
                bookTitle={`${selectedBook} Chapter ${selectedChapter}`}
                onVerseChange={setActiveVerseIndex}
                t={t}
              />
              <div className="chapter-nav-row">
                <button
                  className="chapter-nav-btn"
                  disabled={selectedChapter === 1}
                  onClick={() => handleSelectChapter(selectedChapter - 1)}
                >
                  <ChevronLeft size={16} /> {t.previousChapter}
                </button>
                <button
                  className="chapter-nav-btn"
                  disabled={selectedChapter === bookData.chapters}
                  onClick={() => handleSelectChapter(selectedChapter + 1)}
                >
                  {t.nextChapter} <ChevronRight size={16} />
                </button>
              </div>
              {versesLoading ? (
                <p className="subtext" style={{ marginTop: 16 }}>{t.loadingVerses}</p>
              ) : verses.length > 0 ? (
                <div className={`verse-sample ${highlight ? 'highlighted' : ''}`}>
                  <p className="eyebrow" style={{ marginTop: 16 }}>{t.sampleVerses}</p>
                  {verses.map((v, i) => (
                    <p
                      key={v.verse}
                      className={`verse-line${activeVerseIndex !== null && i === activeVerseIndex ? ' verse-reading' : ''}`}
                    >
                      <span className="verse-num">{v.verse}</span> {v.text}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="subtext" style={{ marginTop: 16 }}>{t.noVersesFound}</p>
              )}
              <div className="reading-actions">
                <button className="secondary-button" onClick={addBookmark}>
                  <Bookmark size={14} /> {t.bookmark}
                </button>
                {bookmarkConfirmed && (
                  <span className="bookmark-confirmed-msg">
                    <Check size={14} /> {t.bookmarkedAlert}
                  </span>
                )}
                <button className="secondary-button" onClick={() => setHighlight(h => !h)}>
                  {highlight ? t.removeHighlight : t.highlight}
                </button>
              </div>
              <div className="chapter-notes">
                <label htmlFor="chapter-note" className="chapter-notes-label">{t.yourNotes}</label>
                <textarea
                  id="chapter-note"
                  className="chapter-note-area"
                  value={chapterNote}
                  onChange={e => { setChapterNote(e.target.value); setChapterNoteSaved(false) }}
                  placeholder={t.notesPlaceholder}
                  rows={4}
                />
                <button className="primary-button" onClick={saveChapterNote}>
                  {chapterNoteSaved ? `${t.notesSaved} ✓` : t.saveNotesBtn} <Check size={14} />
                </button>
              </div>
            </div>
          </>
        )
      })()}
    </div>
  )
}
