import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Highlighter,
  Menu,
  Minus,
  Plus,
  Search,
  X,
} from 'lucide-react'
import { books } from '../../content'
import type { BookmarkItem } from '../../types'
import { AudioPlayer } from '../../components/bible/AudioPlayer'
import {
  getChapterVersesByVersion,
  getAllVersesFlatByVersion,
  type BibleVersion,
  type VerseEntry,
} from '../../data/bible'
import { Toast } from '../../components/ui/Toast'
import { STORAGE_KEYS, chapterNoteKey, highlightStorageKey, saveBookmarks } from '../../storage'

interface Props {
  t: Record<string, string>
  bookmarks: BookmarkItem[]
  setBookmarks: (bm: BookmarkItem[]) => void
  initialBook?: string | null
  initialChapter?: number | null
}

// ── Bible versions ────────────────────────────────────────────────────────────
interface VersionEntry { id: BibleVersion; label: string; group: 'modern' | 'classic' }

const VERSIONS: VersionEntry[] = [
  // Modern / Popular
  { id: 'KJV',    label: 'King James Version (KJV)',          group: 'modern' },
  { id: 'BSB',    label: 'Berean Standard Bible (BSB)',       group: 'modern' },
  { id: 'ASV',    label: 'American Standard Version (ASV)',   group: 'modern' },
  { id: 'WEB',    label: 'World English Bible (WEB)',         group: 'modern' },
  { id: 'BBE',    label: 'Bible in Basic English (BBE)',      group: 'modern' },
  { id: 'LSV',    label: 'Literal Standard Version (LSV)',    group: 'modern' },
  // Classic / Scholarly
  { id: 'YLT',    label: "Young's Literal Translation (YLT)", group: 'classic' },
  { id: 'DARBY',  label: 'Darby Translation (DARBY)',         group: 'classic' },
  { id: 'DRA',    label: 'Douay-Rheims 1899 (DRA)',           group: 'classic' },
  { id: 'RV1885', label: 'Revised Version 1885 (RV1885)',     group: 'classic' },
  { id: 'GNV',    label: 'Geneva Bible 1599 (GNV)',           group: 'classic' },
]

const ALL_VERSION_IDS = VERSIONS.map(v => v.id)

function loadSavedVersion(): BibleVersion {
  const stored = localStorage.getItem(STORAGE_KEYS.bibleVersion)
  if (stored && ALL_VERSION_IDS.includes(stored as BibleVersion)) return stored as BibleVersion
  return 'KJV'
}

function getVersionAttribution(version: BibleVersion): string {
  switch (version) {
    case 'WEB':    return 'World English Bible — public domain'
    case 'BBE':    return 'Bible in Basic English © 1949, 1964 — public domain'
    case 'BSB':    return 'Berean Standard Bible — dedicated to the public domain, berean.bible'
    case 'LSV':    return 'Literal Standard Version — free use'
    default:       return 'Public domain'
  }
}

// ── Font size options ─────────────────────────────────────────────────────────
const FONT_SIZES = ['small', 'medium', 'large', 'xlarge'] as const
type FontSize = typeof FONT_SIZES[number]

function loadFontSize(): FontSize {
  const stored = localStorage.getItem(STORAGE_KEYS.bibleFontSize)
  if (stored && FONT_SIZES.includes(stored as FontSize)) return stored as FontSize
  return 'medium'
}

// ── Highlight helpers ─────────────────────────────────────────────────────────
const highlightKey = highlightStorageKey
function isHighlighted(book: string, chapter: number, verse: number): boolean {
  return localStorage.getItem(highlightKey(book, chapter, verse)) === '1'
}
function toggleHighlightStorage(book: string, chapter: number, verse: number): boolean {
  const key = highlightKey(book, chapter, verse)
  if (localStorage.getItem(key) === '1') {
    localStorage.removeItem(key)
    return false
  } else {
    localStorage.setItem(key, '1')
    return true
  }
}

// ── Last-read helpers ─────────────────────────────────────────────────────────
function saveLastRead(book: string, chapter: number) {
  localStorage.setItem(STORAGE_KEYS.bibleLastRead, JSON.stringify({ book, chapter }))
}
function loadLastRead(): { book: string; chapter: number } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bibleLastRead)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed.book === 'string' && typeof parsed.chapter === 'number') {
      return parsed
    }
  } catch {
    /* ignore */
  }
  return null
}

// ── Context-menu position ─────────────────────────────────────────────────────
interface ContextMenu {
  verseNum: number
  x: number
  y: number
}

export function BibleView({ t, bookmarks, setBookmarks, initialBook = null, initialChapter = null }: Props) {
  // ── Navigation state ────────────────────────────────────────────────────────
  const lastRead = loadLastRead()
  const defaultBook = initialBook ?? lastRead?.book ?? 'Genesis'
  const defaultChapter = initialBook ? (initialChapter ?? 1) : (lastRead?.chapter ?? 1)

  const [selectedBook, setSelectedBook] = useState<string>(defaultBook)
  const [selectedChapter, setSelectedChapter] = useState<number>(defaultChapter)

  // ── Sidebar / search ────────────────────────────────────────────────────────
  const [bookSearch, setBookSearch] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)

  // ── Reader state ────────────────────────────────────────────────────────────
  const [verses, setVerses] = useState<VerseEntry[]>([])
  const [versesLoading, setVersesLoading] = useState(false)
  const [versesError, setVersesError] = useState(false)
  const [reloadNonce, setReloadNonce] = useState(0)
  const [activeVerseIndex, setActiveVerseIndex] = useState<number | null>(null)
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null)

  // ── Highlights — stored per verse, refreshed when chapter changes ───────────
  const [highlightedVerses, setHighlightedVerses] = useState<Set<number>>(new Set())

  // ── Context menu ────────────────────────────────────────────────────────────
  const [contextMenu, setContextMenu] = useState<ContextMenu | null>(null)
  const contextMenuRef = useRef<HTMLDivElement>(null)
  const pendingVerseRef = useRef<number | null>(null)

  // ── Chapter notes ───────────────────────────────────────────────────────────
  const [chapterNote, setChapterNote] = useState('')
  const [chapterNoteSaved, setChapterNoteSaved] = useState(false)

  // ── Font size ───────────────────────────────────────────────────────────────
  const [fontSize, setFontSize] = useState<FontSize>(loadFontSize)

  // ── Version selector ────────────────────────────────────────────────────────
  const [versionDropdownOpen, setVersionDropdownOpen] = useState(false)
  const versionRef = useRef<HTMLDivElement>(null)
  const [selectedVersion, setSelectedVersion] = useState<BibleVersion>(loadSavedVersion)

  // ── Search mode ─────────────────────────────────────────────────────────────
  const [searchMode, setSearchMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<
    Array<{ book: string; chapter: number; verse: number; text: string }>
  >([])
  const [searchLoading, setSearchLoading] = useState(false)
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // ── Toast ───────────────────────────────────────────────────────────────────
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // ── Derived ────────────────────────────────────────────────────────────────
  const bookData = useMemo(() => books.find(b => b.name === selectedBook) ?? books[0], [selectedBook])
  const totalChapters = bookData.chapters

  const filteredBooks = useMemo(
    () => books.filter(b => b.name.toLowerCase().includes(bookSearch.toLowerCase())),
    [bookSearch]
  )

  // ── Load verses when chapter or version changes ────────────────────────────
  useEffect(() => {
    let cancelled = false
    setVersesLoading(true)
    setVersesError(false)
    setVerses([])
    setActiveVerseIndex(null)
    setActiveWordIndex(null)
    getChapterVersesByVersion(selectedBook, selectedChapter, selectedVersion).then(result => {
      if (!cancelled) {
        setVerses(result)
        setVersesLoading(false)
        if (pendingVerseRef.current !== null) {
          setActiveVerseIndex(pendingVerseRef.current)
          pendingVerseRef.current = null
        }
      }
    }).catch(() => {
      if (!cancelled) {
        setVerses([])
        setVersesError(true)
        setVersesLoading(false)
        pendingVerseRef.current = null
      }
    })
    return () => { cancelled = true }
  }, [selectedBook, selectedChapter, selectedVersion, reloadNonce])

  // ── Reload highlights when chapter changes ─────────────────────────────────
  useEffect(() => {
    const set = new Set<number>()
    for (let v = 1; v <= 200; v++) {
      if (isHighlighted(selectedBook, selectedChapter, v)) set.add(v)
    }
    setHighlightedVerses(set)
  }, [selectedBook, selectedChapter])

  // ── Load chapter note when chapter changes ─────────────────────────────────
  useEffect(() => {
    const key = chapterNoteKey(selectedBook, selectedChapter)
    setChapterNote(localStorage.getItem(key) ?? '')
    setChapterNoteSaved(false)
  }, [selectedBook, selectedChapter])

  // ── Save last-read on navigation ───────────────────────────────────────────
  useEffect(() => {
    saveLastRead(selectedBook, selectedChapter)
  }, [selectedBook, selectedChapter])

  // ── Scroll active verse into view ──────────────────────────────────────────
  useEffect(() => {
    if (activeVerseIndex === null) return
    document.querySelector('.br-verse-reading')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [activeVerseIndex])

  // ── Close context menu on outside click ───────────────────────────────────
  useEffect(() => {
    if (!contextMenu) return
    const handler = (e: MouseEvent) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(e.target as Node)) {
        setContextMenu(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [contextMenu])

  // ── Close version dropdown on outside click ───────────────────────────────
  useEffect(() => {
    if (!versionDropdownOpen) return
    const handler = (e: MouseEvent) => {
      if (versionRef.current && !versionRef.current.contains(e.target as Node)) {
        setVersionDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [versionDropdownOpen])

  // ── Debounced search ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!searchMode) return
    if (searchQuery.trim().length < 2) {
      setSearchResults([])
      return
    }
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current)
    setSearchLoading(true)
    searchTimerRef.current = setTimeout(async () => {
      try {
        const flat = await getAllVersesFlatByVersion(selectedVersion)
        const q = searchQuery.trim().toLowerCase()
        const results = flat.filter(v => v.text.toLowerCase().includes(q)).slice(0, 50)
        setSearchResults(results)
      } catch {
        setSearchResults([])
      } finally {
        setSearchLoading(false)
      }
    }, 300)
    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current)
    }
  }, [searchQuery, searchMode, selectedVersion])

  // ── Font size ──────────────────────────────────────────────────────────────
  const handleFontSize = (size: FontSize) => {
    setFontSize(size)
    localStorage.setItem(STORAGE_KEYS.bibleFontSize, size)
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  const navigateTo = useCallback((book: string, chapter: number) => {
    setSelectedBook(book)
    setSelectedChapter(chapter)
    setDrawerOpen(false)
    setSearchMode(false)
    setContextMenu(null)
  }, [])

  const handleBookClick = (name: string) => navigateTo(name, 1)

  const handlePrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(c => c - 1)
    } else {
      const idx = books.findIndex(b => b.name === selectedBook)
      if (idx > 0) {
        const prev = books[idx - 1]
        navigateTo(prev.name, prev.chapters)
      }
    }
  }

  const handleNextChapter = () => {
    if (selectedChapter < totalChapters) {
      setSelectedChapter(c => c + 1)
    } else {
      const idx = books.findIndex(b => b.name === selectedBook)
      if (idx < books.length - 1) {
        navigateTo(books[idx + 1].name, 1)
      }
    }
  }

  // ── Verse actions ──────────────────────────────────────────────────────────
  const toggleVerseHighlight = (verseNum: number) => {
    const nowOn = toggleHighlightStorage(selectedBook, selectedChapter, verseNum)
    setHighlightedVerses(prev => {
      const next = new Set(prev)
      if (nowOn) next.add(verseNum)
      else next.delete(verseNum)
      return next
    })
  }

  const copyVerse = (verseNum: number) => {
    const verse = verses.find(v => v.verse === verseNum)
    if (!verse) return
    const text = `${selectedBook} ${selectedChapter}:${verseNum} – ${verse.text}`
    navigator.clipboard.writeText(text).then(() => {
      setToastMessage(t.copiedToClipboard ?? 'Verse copied to clipboard.')
    }).catch(() => {
      setToastMessage(t.copyFailed ?? 'Could not copy.')
    })
  }

  const addVerseBookmark = (verseNum: number) => {
    const bm: BookmarkItem = {
      book: selectedBook,
      chapter: selectedChapter,
      verse: verseNum,
      date: new Date().toISOString(),
    }
    const updated = [
      ...bookmarks.filter(b => !(b.book === selectedBook && b.chapter === selectedChapter && b.verse === verseNum)),
      bm,
    ]
    setBookmarks(updated)
    saveBookmarks(updated)
    setToastMessage(t.bookmarkSaved ?? 'Verse bookmarked.')
  }

  const saveChapterNote = () => {
    const key = chapterNoteKey(selectedBook, selectedChapter)
    try {
      localStorage.setItem(key, chapterNote)
    } catch {
      // ignore quota / private-mode errors
    }
    setChapterNoteSaved(true)
  }

  // ── Context menu handler ──────────────────────────────────────────────────
  const handleVerseContextMenu = (e: React.MouseEvent, verseNum: number) => {
    e.preventDefault()
    setContextMenu({ verseNum, x: e.clientX, y: e.clientY })
  }

  // ── Font size class ────────────────────────────────────────────────────────
  const fontSizeClass = `br-verses--${fontSize}`

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="br-layout">
      {/* Mobile drawer overlay */}
      {drawerOpen && (
        <button className="br-scrim" onClick={() => setDrawerOpen(false)} aria-label={t.closeBookList ?? 'Close book list'} />
      )}

      {/* ── Left panel: book list ──────────────────────────────────────────── */}
      <aside className={`br-books-panel${drawerOpen ? ' br-books-panel--open' : ''}`}>
        <div className="br-books-header">
          <span className="br-panel-heading">{t.booksPanel ?? 'Books'}</span>
          <button className="br-drawer-close" onClick={() => setDrawerOpen(false)} aria-label={t.closeBookList ?? 'Close book list'}>
            <X size={16} />
          </button>
        </div>
        <div className="br-book-search">
          <Search size={14} aria-hidden="true" />
          <input
            value={bookSearch}
            onChange={e => setBookSearch(e.target.value)}
            placeholder={t.searchBooks ?? 'Search books…'}
            aria-label={t.searchBooks ?? 'Search books'}
          />
          {bookSearch && (
            <button onClick={() => setBookSearch('')} aria-label={t.clearSearch ?? 'Clear'}>
              <X size={12} />
            </button>
          )}
        </div>
        <div className="br-book-list">
          {(['Old Testament', 'New Testament'] as const).map(testament => {
            const group = filteredBooks.filter(b => b.testament === testament)
            if (group.length === 0) return null
            const testamentLabel = testament === 'Old Testament'
              ? (t.oldTestament ?? 'Old Testament')
              : (t.newTestament ?? 'New Testament')
            return (
              <div key={testament}>
                <p className="br-testament-label">{testamentLabel}</p>
                {group.map(book => (
                  <button
                    key={book.name}
                    className={`br-book-item${selectedBook === book.name ? ' br-book-item--active' : ''}`}
                    onClick={() => handleBookClick(book.name)}
                  >
                    {book.name}
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </aside>

      {/* ── Center panel: reader ───────────────────────────────────────────── */}
      <main className="br-reader-panel">
        {/* Reader toolbar */}
        <div className="br-reader-toolbar">
          {/* Mobile: open drawer */}
          <button className="br-hamburger" onClick={() => setDrawerOpen(true)} aria-label={t.openBookList ?? 'Open book list'}>
            <Menu size={20} />
          </button>

          {/* Current reference */}
          <span className="br-current-ref">
            <BookOpen size={14} />
            {selectedBook} · {t.chapterOf ?? 'Ch'} {selectedChapter}
          </span>

          <div className="br-toolbar-right">
            {/* Font size controls */}
            <div className="br-font-controls">
              <button
                className="br-font-btn"
                onClick={() => {
                  const idx = FONT_SIZES.indexOf(fontSize)
                  if (idx > 0) handleFontSize(FONT_SIZES[idx - 1])
                }}
                disabled={fontSize === 'small'}
                aria-label={t.decreaseFontSize ?? 'Decrease font size'}
                title={t.decreaseFontSize ?? 'Smaller text'}
              >
                <Minus size={13} />
              </button>
              <span className="br-font-label">{fontSize === 'xlarge' ? 'XL' : fontSize.charAt(0).toUpperCase() + fontSize.slice(1)}</span>
              <button
                className="br-font-btn"
                onClick={() => {
                  const idx = FONT_SIZES.indexOf(fontSize)
                  if (idx < FONT_SIZES.length - 1) handleFontSize(FONT_SIZES[idx + 1])
                }}
                disabled={fontSize === 'xlarge'}
                aria-label={t.increaseFontSize ?? 'Increase font size'}
                title={t.increaseFontSize ?? 'Larger text'}
              >
                <Plus size={13} />
              </button>
            </div>

            {/* Search toggle */}
            <button
              className={`br-toolbar-btn${searchMode ? ' br-toolbar-btn--active' : ''}`}
              onClick={() => { setSearchMode(s => !s); setSearchQuery(''); setSearchResults([]) }}
              aria-label={searchMode ? (t.closeSearch ?? 'Close search') : (t.searchBibleAction ?? 'Search Bible')}
              title={t.searchBibleAction ?? 'Search Bible'}
            >
              <Search size={16} />
            </button>

            {/* Version selector — top right */}
            <div className="br-version-wrap" ref={versionRef}>
              <button
                className="br-version-btn"
                onClick={() => setVersionDropdownOpen(o => !o)}
                aria-expanded={versionDropdownOpen}
                aria-haspopup="listbox"
              >
                {selectedVersion} <ChevronRight size={12} style={{ transform: versionDropdownOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 150ms ease' }} />
              </button>
              {versionDropdownOpen && (
                <ul className="br-version-dropdown" role="listbox" aria-label="Bible version">
                  <li className="br-version-group-label" role="presentation">{t.modernVersions ?? 'Modern / Popular'}</li>
                  {VERSIONS.filter(v => v.group === 'modern').map(v => (
                    <li
                      key={v.id}
                      role="option"
                      aria-selected={v.id === selectedVersion}
                      className={`br-version-option${v.id === selectedVersion ? ' br-version-option--active' : ''}`}
                      onClick={() => {
                        setSelectedVersion(v.id)
                        try { localStorage.setItem(STORAGE_KEYS.bibleVersion, v.id) } catch { /* ignore */ }
                        setVersionDropdownOpen(false)
                      }}
                    >
                      <span>{v.label}</span>
                      {v.id === selectedVersion && <Check size={12} className="br-version-check" />}
                    </li>
                  ))}
                  <li className="br-version-group-label" role="presentation">{t.classicVersions ?? 'Classic / Scholarly'}</li>
                  {VERSIONS.filter(v => v.group === 'classic').map(v => (
                    <li
                      key={v.id}
                      role="option"
                      aria-selected={v.id === selectedVersion}
                      className={`br-version-option${v.id === selectedVersion ? ' br-version-option--active' : ''}`}
                      onClick={() => {
                        setSelectedVersion(v.id)
                        try { localStorage.setItem(STORAGE_KEYS.bibleVersion, v.id) } catch { /* ignore */ }
                        setVersionDropdownOpen(false)
                      }}
                    >
                      <span>{v.label}</span>
                      {v.id === selectedVersion && <Check size={12} className="br-version-check" />}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
        {/* Attribution line */}
        <p className="br-version-attribution">{getVersionAttribution(selectedVersion)}</p>

        {/* ── Search mode ──────────────────────────────────────────────────── */}
        {searchMode ? (
          <div className="br-search-panel">
            <div className="br-search-box">
              <Search size={16} />
              <input
                autoFocus
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={t.bibleSearchInline ?? 'Search the Bible…'}
                aria-label={t.bibleSearchInline ?? 'Search the Bible'}
              />
              {searchQuery && (
                <button onClick={() => { setSearchQuery(''); setSearchResults([]) }} aria-label={t.clearSearch ?? 'Clear'}>
                  <X size={14} />
                </button>
              )}
            </div>
            {searchLoading && <p className="br-search-hint" role="status" aria-live="polite">{t.searchLoading ?? 'Searching…'}</p>}
            {!searchLoading && searchQuery.trim().length >= 2 && searchResults.length === 0 && (
              <p className="br-search-hint">{t.noResultsFor ?? 'No results for'} "{searchQuery}".</p>
            )}
            {searchResults.length > 0 && (
              <div className="br-search-results">
                <p className="br-search-count">{searchResults.length === 50 ? (t.topResults ?? 'Top 50') : searchResults.length} {t.results ?? 'result'}{searchResults.length !== 1 ? 's' : ''}</p>
                {searchResults.map(r => (
                  <button
                    key={`${r.book}-${r.chapter}-${r.verse}`}
                    className="br-search-result"
                    onClick={() => { pendingVerseRef.current = r.verse - 1; navigateTo(r.book, r.chapter) }}
                  >
                    <span className="br-search-ref">{r.book} {r.chapter}:{r.verse}</span>
                    <span className="br-search-snippet">{r.text}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* ── Reading view ─────────────────────────────────────────────── */
          <div className="br-reader-content">
            <h1 className="br-chapter-heading">{selectedBook} – {t.chapterList ?? 'Chapter'} {selectedChapter}</h1>

            {/* Audio player */}
            {verses.length > 0 && (
              <AudioPlayer
                verses={verses}
                bookTitle={`${selectedBook} Chapter ${selectedChapter}`}
                onVerseChange={setActiveVerseIndex}
                onWordChange={(vi, wi) => { setActiveVerseIndex(vi); setActiveWordIndex(wi) }}
                t={t}
              />
            )}

            {/* Verses */}
            {versesLoading ? (
              <p className="br-loading" role="status" aria-live="polite">{t.loadingVerses ?? 'Loading…'}</p>
            ) : versesError ? (
              <div className="br-error panel" role="alert">
                <p className="subtext">{t.bibleLoadError ?? 'Could not load this chapter.'}</p>
                <button className="secondary-button" onClick={() => setReloadNonce(n => n + 1)}>
                  {t.retry ?? 'Retry'}
                </button>
              </div>
            ) : verses.length > 0 ? (
              <div className={`br-verses ${fontSizeClass}`}>
                {verses.map((v, i) => (
                  <span
                    key={v.verse}
                    className={[
                      'br-verse',
                      highlightedVerses.has(v.verse) ? 'br-verse--highlighted' : '',
                      activeVerseIndex !== null && i === activeVerseIndex ? 'br-verse-reading' : '',
                    ].filter(Boolean).join(' ')}
                    onContextMenu={e => handleVerseContextMenu(e, v.verse)}
                  >
                    <sup
                      className="br-verse-num"
                      onClick={() => toggleVerseHighlight(v.verse)}
                      title="Click to highlight · right-click for more"
                    >
                      {v.verse}
                    </sup>
                    {activeVerseIndex !== null && i === activeVerseIndex
                      ? v.text.split(/(\s+)/).map((token, ti) => {
                          // Split on whitespace, keeping the delimiters; even indices are words, odd are spaces
                          if (/^\s+$/.test(token)) return token
                          // Word index is floor(ti / 2)
                          const wordIdx = Math.floor(ti / 2)
                          return (
                            <span
                              key={ti}
                              className={activeWordIndex !== null && wordIdx === activeWordIndex ? 'word-highlight' : undefined}
                            >
                              {token}
                            </span>
                          )
                        })
                      : v.text
                    }{' '}
                    {/* Hover bookmark icon */}
                    <button
                      className="br-verse-bm"
                      onClick={() => addVerseBookmark(v.verse)}
                      aria-label={`Bookmark ${selectedBook} ${selectedChapter}:${v.verse}`}
                      title="Bookmark this verse"
                    >
                      <Bookmark size={11} />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="br-loading">{t.noVersesFound ?? 'No verses found.'}</p>
            )}

            {/* Chapter navigation */}
            <div className="br-chapter-nav">
              <button
                className="br-nav-btn"
                onClick={handlePrevChapter}
                disabled={selectedChapter === 1 && selectedBook === books[0].name}
              >
                <ChevronLeft size={15} /> {t.previousChapter ?? 'Previous'}
              </button>
              <span className="br-nav-counter">
                {selectedChapter} / {totalChapters}
              </span>
              <button
                className="br-nav-btn"
                onClick={handleNextChapter}
                disabled={selectedChapter === totalChapters && selectedBook === books[books.length - 1].name}
              >
                {t.nextChapter ?? 'Next'} <ChevronRight size={15} />
              </button>
            </div>

            {/* Chapter notes */}
            <div className="br-notes">
              <label htmlFor="br-chapter-note" className="br-notes-label">
                {t.yourNotes ?? 'Your notes for this chapter'}
              </label>
              <textarea
                id="br-chapter-note"
                className="br-notes-area"
                value={chapterNote}
                onChange={e => { setChapterNote(e.target.value); setChapterNoteSaved(false) }}
                placeholder={t.notesPlaceholder ?? 'Write your thoughts, reflections or prayer here…'}
                rows={4}
              />
              <button className="primary-button" onClick={saveChapterNote}>
                {chapterNoteSaved ? `${t.notesSaved ?? 'Saved'} ✓` : (t.saveNotesBtn ?? 'Save note')} <Check size={14} />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ── Context menu ───────────────────────────────────────────────────── */}
      {contextMenu && (
        <div
          ref={contextMenuRef}
          className="br-context-menu"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            className="br-context-item"
            onClick={() => { copyVerse(contextMenu.verseNum); setContextMenu(null) }}
          >
            <Copy size={13} /> {t.copyVerse ?? 'Copy verse'}
          </button>
          <button
            className="br-context-item"
            onClick={() => { toggleVerseHighlight(contextMenu.verseNum); setContextMenu(null) }}
          >
            <Highlighter size={13} />
            {highlightedVerses.has(contextMenu.verseNum) ? (t.removeHighlight ?? 'Remove highlight') : (t.highlight ?? 'Highlight')}
          </button>
          <button
            className="br-context-item"
            onClick={() => { addVerseBookmark(contextMenu.verseNum); setContextMenu(null) }}
          >
            <Bookmark size={13} /> {t.bookmarkVerse ?? 'Bookmark verse'}
          </button>
        </div>
      )}

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  )
}
