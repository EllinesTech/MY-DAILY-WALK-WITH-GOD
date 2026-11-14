import { useEffect, useMemo, useState } from 'react'
import { formatDateLocale, todayUTC } from './utils/date'
import {
  BookOpen, CalendarDays, ChevronRight, CircleHelp, Heart, Home, Library,
  ListChecks, Menu, Moon, Music2, Search, Settings, ShieldCheck, Sparkles, Sun,
  X, NotebookPen, Bookmark, Check, Clock3, Download, Upload, ArrowLeft
} from 'lucide-react'
import emblemSrc from './assets/logo-emblem.png'
import wordmarkSrc from './assets/logo-wordmark.png'
import { books, devotion, prayerTopics, sampleHymns, sampleVerses, sections, type SectionId } from './content'
import { SITUATIONS, type Situation } from './data/situations'
import { I18N, type Lang } from './data/i18n'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<SectionId, React.ComponentType<any>> = {
  home: Home,
  devotion: Sun,
  bible: BookOpen,
  plans: CalendarDays,
  hymns: Music2,
  prayers: Heart,
  journal: NotebookPen,
  bookmarks: Bookmark,
  academy: Library,
  settings: Settings
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function todayISO() {
  return new Date().toISOString()
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
}

function todayLabel(lang: string) {
  return formatDateLocale(todayUTC(), lang)
}

function getLang(): Lang {
  return (localStorage.getItem('daily-walk-lang') as Lang) ?? 'en'
}

function getFontSize(): 'small' | 'medium' | 'large' {
  return (localStorage.getItem('daily-walk-fontsize') as 'small' | 'medium' | 'large') ?? 'medium'
}

function applyFontSize(size: 'small' | 'medium' | 'large') {
  document.documentElement.setAttribute('data-fontsize', size)
}

interface BookmarkItem {
  book: string
  chapter: number
  verse: number
  date: string
}

interface JournalEntry {
  date: string
  text: string
}

function loadBookmarks(): BookmarkItem[] {
  try { return JSON.parse(localStorage.getItem('daily-walk-bookmarks') ?? '[]') } catch { return [] }
}

function saveBookmarks(bm: BookmarkItem[]) {
  localStorage.setItem('daily-walk-bookmarks', JSON.stringify(bm))
}

function loadJournalEntries(): JournalEntry[] {
  try { return JSON.parse(localStorage.getItem('daily-walk-journal-entries') ?? '[]') } catch { return [] }
}

function saveJournalEntries(entries: JournalEntry[]) {
  localStorage.setItem('daily-walk-journal-entries', JSON.stringify(entries))
}

// ── Splash ────────────────────────────────────────────────────────────────────

function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <div className="splash">
      <div className="splash-inner">
        <img src={wordmarkSrc} alt="My Daily Walk With God" className="splash-wordmark" />
        <p className="splash-tagline">Read His Word. Pray Without Ceasing. Grow Every Day.</p>
      </div>
    </div>
  )
}

// ── Situation Detail ──────────────────────────────────────────────────────────

function SituationDetail({ situation, onBack, t }: { situation: Situation; onBack: () => void; t: Record<string, string> }) {
  return (
    <div className="situation-detail">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={16} /> {t.back}
      </button>
      <h2 className="situation-detail-title">{situation.title}</h2>

      <div className="detail-section">
        <span className="gold-label detail-label">{t.scripture}</span>
        {situation.bibleRefs.map(ref => (
          <div className="scripture-block" key={ref.reference}>
            <p className="scripture-ref">{ref.reference} · {ref.translation}</p>
            <p className="scripture-text">"{ref.text}"</p>
          </div>
        ))}
      </div>

      <div className="detail-section">
        <span className="detail-label muted-label">{t.explanation}</span>
        <p className="detail-body">{situation.explanation}</p>
      </div>

      <div className="detail-section">
        <span className="detail-label prayer-label">{t.prayer}</span>
        <p className="detail-body prayer-body">{situation.prayerEn}</p>
      </div>

      <div className="detail-section">
        <span className="detail-label prayer-label">{t.prayerSw}</span>
        <p className="detail-body prayer-body">{situation.prayerSw}</p>
      </div>

      <div className="detail-section">
        <span className="detail-label hymn-label">{t.hymnLabel}</span>
        <div className="hymn-block">
          <p className="hymn-title">{situation.hymnEn.title}</p>
          <p className="hymn-author">{situation.hymnEn.author} · {situation.hymnEn.source}</p>
          <p className="hymn-verse">{situation.hymnEn.firstVerse}</p>
        </div>
      </div>

      <div className="detail-section">
        <span className="detail-label hymn-label">{t.hymnLabelSw}</span>
        <div className="hymn-block">
          <p className="hymn-title">{situation.hymnSw.title}</p>
          <p className="hymn-author">{situation.hymnSw.author} · {situation.hymnSw.source}</p>
          <p className="hymn-verse">{situation.hymnSw.firstVerse}</p>
        </div>
      </div>

      <div className="detail-section">
        <span className="gold-label detail-label">{t.blessing}</span>
        <p className="detail-body blessing-body">{situation.blessing}</p>
      </div>

      <div className="detail-section">
        <span className="detail-label guidance-label">{t.guidance}</span>
        <ul className="guidance-list">
          {situation.guidance.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ── Main App ──────────────────────────────────────────────────────────────────

function App() {
  const [splashDone, setSplashDone] = useState(false)
  const [active, setActive] = useState<SectionId>('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [journal, setJournal] = useState(localStorage.getItem('daily-walk-journal') ?? '')
  const [prayer, setPrayer] = useState('')
  const [dark, setDark] = useState(true)
  const [lang, setLang] = useState<Lang>(getLang())
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>(getFontSize())

  // Bible navigation
  const [selectedBook, setSelectedBook] = useState<string | null>(null)
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null)
  const [highlight, setHighlight] = useState(false)
  const [chapterNote, setChapterNote] = useState('')
  const [chapterNoteSaved, setChapterNoteSaved] = useState(false)

  // Situations
  const [selectedSituation, setSelectedSituation] = useState<Situation | null>(null)

  // Journal entries (new list, separate from old key)
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(loadJournalEntries)
  const [journalSearch, setJournalSearch] = useState('')

  // Bookmarks
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(loadBookmarks)

  const t = I18N[lang]

  // Apply font size on load and change
  useEffect(() => {
    applyFontSize(fontSize)
  }, [fontSize])

  const changeFontSize = (size: 'small' | 'medium' | 'large') => {
    setFontSize(size)
    localStorage.setItem('daily-walk-fontsize', size)
    applyFontSize(size)
  }

  const changeLang = (l: Lang) => {
    setLang(l)
    localStorage.setItem('daily-walk-lang', l)
  }

  const filteredBooks = useMemo(    () => books.filter(book => book.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  )

  const toggleSaved = (item: string) =>
    setSaved(current => current.includes(item) ? current.filter(x => x !== item) : [...current, item])


  // Load chapter note when chapter changes
  useEffect(() => {
    if (selectedBook && selectedChapter) {
      const key = `daily-walk-notes-${selectedBook}-${selectedChapter}`
      setChapterNote(localStorage.getItem(key) ?? '')
      setChapterNoteSaved(false)
    }
  }, [selectedBook, selectedChapter])

  const saveChapterNote = () => {
    if (selectedBook && selectedChapter) {
      const key = `daily-walk-notes-${selectedBook}-${selectedChapter}`
      localStorage.setItem(key, chapterNote)
      setChapterNoteSaved(true)
    }
  }

  const addBookmark = () => {
    if (!selectedBook || !selectedChapter) return
    const bm: BookmarkItem = { book: selectedBook, chapter: selectedChapter, verse: 1, date: todayISO() }
    const updated = [...bookmarks.filter(b => !(b.book === selectedBook && b.chapter === selectedChapter)), bm]
    setBookmarks(updated)
    saveBookmarks(updated)
    alert(`Bookmarked ${selectedBook} chapter ${selectedChapter}.`)
  }

  const deleteBookmark = (book: string, chapter: number) => {
    const updated = bookmarks.filter(b => !(b.book === book && b.chapter === chapter))
    setBookmarks(updated)
    saveBookmarks(updated)
  }

  const saveJournalEntry = () => {
    if (!journal.trim()) return
    const entry: JournalEntry = { date: todayISO(), text: journal }
    const updated = [entry, ...journalEntries]
    setJournalEntries(updated)
    saveJournalEntries(updated)
    setJournal('')
    localStorage.setItem('daily-walk-journal', '')
  }

  const deleteJournalEntry = (index: number) => {
    const updated = journalEntries.filter((_, i) => i !== index)
    setJournalEntries(updated)
    saveJournalEntries(updated)
  }

  const filteredEntries = useMemo(
    () => journalEntries.filter(e => e.text.toLowerCase().includes(journalSearch.toLowerCase())),
    [journalEntries, journalSearch]
  )

  // Export all daily-walk- localStorage keys
  const exportData = () => {
    const data: Record<string, string> = {}
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)!
      if (k.startsWith('daily-walk-')) data[k] = localStorage.getItem(k)!
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const dateStr = new Date().toISOString().slice(0, 10)
    a.href = url
    a.download = `my-walk-backup-${dateStr}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Import daily-walk- keys from JSON file
  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target?.result as string) as Record<string, string>
        const keys = Object.keys(data).filter(k => k.startsWith('daily-walk-'))
        if (keys.length === 0) { alert('No Daily Walk data found in that file.'); return }
        const ok = confirm(`This will restore ${keys.length} data items. Existing data will be overwritten. Continue?`)
        if (!ok) return
        keys.forEach(k => localStorage.setItem(k, data[k]))
        alert('Data restored. Reload the page to see all changes.')
      } catch {
        alert('Could not read that file. Please choose a valid backup JSON.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  // Get sample verses for selected book/chapter
  const getVerses = () => {
    if (!selectedBook || !selectedChapter) return []
    const key = `${selectedBook}-${selectedChapter}`
    return sampleVerses[key] ?? []
  }

  if (!splashDone) return <Splash onDone={() => setSplashDone(true)} />

  const navGroups: Array<{ key: string; label: string }> = [
    { key: 'TODAY', label: t.today },
    { key: 'GROW IN THE WORD', label: t.growInTheWord },
    { key: 'WORSHIP & PRAYER', label: t.worshipAndPrayer },
    { key: 'MY WALK', label: t.myWalk }
  ]

  const sectionLabel = (id: SectionId): string => {
    const map: Record<SectionId, string> = {
      home: t.home,
      devotion: t.dailyDevotion,
      bible: t.holyBible,
      plans: t.readingPlans,
      hymns: t.hymnsAndWorship,
      prayers: t.prayerCentre,
      journal: t.myJournal,
      bookmarks: t.bookmarksAndNotes,
      academy: t.bibleAcademy,
      settings: t.settings
    }
    return map[id]
  }

  const nav = (
    <nav className="nav-list">
      {navGroups.map(group => (
        <div className="nav-group" key={group.key}>
          <p className="nav-heading">{group.label}</p>
          {sections.filter(s => s.group === group.key).map(item => {
            const Icon = iconMap[item.id]
            return (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? 'active' : ''}`}
                onClick={() => { setActive(item.id); setMobileOpen(false) }}
              >
                <Icon size={17} strokeWidth={1.8} />
                <span>{sectionLabel(item.id)}</span>
                {active === item.id && <span className="active-dot" />}
              </button>
            )
          })}
        </div>
      ))}
    </nav>
  )

  return (
    <div className={dark ? 'app-shell dark' : 'app-shell light'}>

      {/* ── Sidebar ───────────────────────────────────────── */}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="brand">
          <img src={wordmarkSrc} alt="My Daily Walk With God" className="brand-wordmark" />
          <button className="close-mobile icon-button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X size={19} />
          </button>
        </div>

        <div className="profile-chip">
          <div className="avatar">✦</div>
          <div><b>Your quiet place</b><small>A moment with God</small></div>
        </div>

        {nav}

        <div className="sidebar-bottom">
          <div className="verse-mini">
            "Draw near to God, and he will draw near to you."
            <small>James 4:8</small>
          </div>
          <span className="version">EDITION 2026 · FOUNDATION</span>
        </div>
      </aside>

      {mobileOpen && (
        <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />
      )}

      {/* ── Main area ─────────────────────────────────────── */}
      <main className="main-area">

        {/* Topbar */}
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={21} />
          </button>
          <div className="topbar-brand">
            <img src={wordmarkSrc} alt="My Daily Walk With God" className="topbar-wordmark" />
          </div>
          <div className="breadcrumb">
            <ChevronRight size={13} />
            <span>{sectionLabel(active).toUpperCase()}</span>
          </div>
          <div className="top-actions">
            <span className="offline"><span /> {t.offlineReady}</span>
            <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="avatar small">✦</div>
          </div>
        </header>

        {/* ── Pages ─────────────────────────────────────────── */}

        {active === 'home' && (
          <div className="page">
            <section className="welcome-row">
              <div>
                <p className="eyebrow">{todayLabel(lang).toUpperCase()}</p>
                <h1>Make room for <em>God</em> today.</h1>
                <p className="subtext">A little time in His Word can shape your whole day.</p>
              </div>
              <div className="welcome-badge">
                <img src={emblemSrc} alt="" className="welcome-badge-emblem" />
              </div>
            </section>

            <section className="hero-card">
              <div className="hero-content">
                <span className="gold-label"><Sparkles size={13} /> TODAY'S DEVOTION</span>
                <h2>{devotion.title}</h2>
                <p className="hero-ref">{devotion.reference}</p>
                <p className="hero-copy">Trust God with the things you understand and the things you do not. Let Him guide your next step.</p>
                <button className="primary-button" onClick={() => setActive('devotion')}>
                  {t.beginDevotion} <ChevronRight size={16} />
                </button>
              </div>
              <div className="hero-art">
                <div className="sun-disc" />
                <div className="hill hill-back" />
                <div className="hill hill-front" />
                <div className="cross-art">†</div>
              </div>
            </section>

            <div className="section-title">
              <div><p className="eyebrow">YOUR DAILY RHYTHM</p><h2>Spend time with God</h2></div>
              <span className="muted">One step at a time</span>
            </div>

            <section className="quick-grid">
              <button className="quick-card" onClick={() => setActive('bible')}>
                <div className="quick-icon amber"><BookOpen size={20} /></div>
                <b>Read the Bible</b><span>Explore Scripture in simple English</span><ChevronRight size={16} />
              </button>
              <button className="quick-card" onClick={() => setActive('prayers')}>
                <div className="quick-icon rose"><Heart size={20} /></div>
                <b>Prayer centre</b><span>Talk with God, honestly and freely</span><ChevronRight size={16} />
              </button>
              <button className="quick-card" onClick={() => setActive('hymns')}>
                <div className="quick-icon blue"><Music2 size={20} /></div>
                <b>Hymns & worship</b><span>Give thanks through song</span><ChevronRight size={16} />
              </button>
              <button className="quick-card" onClick={() => setActive('journal')}>
                <div className="quick-icon green"><NotebookPen size={20} /></div>
                <b>My journal</b><span>Keep notes from your walk</span><ChevronRight size={16} />
              </button>
            </section>

            <section className="bottom-grid">
              <div className="panel verse-panel">
                <div className="panel-head"><span className="eyebrow">WORD TO CARRY</span><Bookmark size={17} /></div>
                <h3>"Trust in the Lord with all your heart."</h3>
                <p>Proverbs 3:5</p>
                <button className="text-button" onClick={() => toggleSaved('Proverbs 3:5')}>
                  {saved.includes('Proverbs 3:5') ? 'Saved to bookmarks ✓' : 'Save this verse'} <ChevronRight size={14} />
                </button>
              </div>
              <div className="panel progress-panel">
                <div className="panel-head"><span className="eyebrow">YOUR JOURNEY</span><span className="muted">A gentle beginning</span></div>
                <div className="progress-number">01 <small>/ 365</small></div>
                <p>Every day is a new opportunity to grow closer to God.</p>
                <div className="progress-track"><span /></div>
                <small className="muted">Day one of your 2026 walk</small>
              </div>
            </section>
          </div>
        )}

        {active === 'devotion' && (
          <div className="page narrow">
            <p className="eyebrow">{devotion.dateLabel} · {todayLabel(lang).toUpperCase()}</p>
            <h1>{devotion.title}</h1>
            <div className="panel reading-panel">
              <span className="gold-label">READ · {devotion.reference}</span>
              <p className="scripture">{devotion.passage}</p>
              <div className="divider" />
              <h3>Think about it</h3>
              <p>{devotion.reflection}</p>
              <div className="question-box"><b>Reflect</b><p>{devotion.question}</p></div>
              <h3>Let us pray</h3>
              <p>{devotion.prayer}</p>
              <div className="edition-note">
                <CalendarDays size={14} />
                <span>{devotion.editionLabel} · {devotion.edition}</span>
              </div>
              <button className="primary-button" onClick={() => toggleSaved(`Daily devotion · ${todayLabel(lang)}`)}>
                {saved.includes(`Daily devotion · ${todayLabel(lang)}`) ? 'Devotion saved ✓' : 'Save this devotion'} <Bookmark size={15} />
              </button>
            </div>
          </div>
        )}

        {active === 'bible' && (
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
                          <button className="book-card" key={book.name} onClick={() => { setSelectedBook(book.name); setSelectedChapter(null) }}>
                            <BookOpen size={18} /><b>{book.name}</b>
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
                <p className="notice"><ShieldCheck size={16} /> Scripture text is not bundled yet. We will use a verified, legally distributable translation and clearly label every edition.</p>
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
                      <button key={ch} className="chapter-btn" onClick={() => setSelectedChapter(ch)}>
                        {ch}
                      </button>
                    ))}
                  </div>
                </>
              )
            })()}

            {/* Reading frame */}
            {selectedBook && selectedChapter && (() => {
              const verses = getVerses()
              return (
                <>
                  <button className="back-button" onClick={() => setSelectedChapter(null)}>
                    <ArrowLeft size={16} /> {t.back}
                  </button>
                  <div className="panel reading-panel reading-frame">
                    <span className="gold-label">{t.scripture}</span>
                    <h2 className="reading-book-title">{selectedBook} {t.chapterList} {selectedChapter}</h2>
                    <p className="notice" style={{ marginTop: 10 }}>
                      <ShieldCheck size={16} /> {t.noteOnContent}
                    </p>
                    {verses.length > 0 ? (
                      <div className={`verse-sample ${highlight ? 'highlighted' : ''}`}>
                        <p className="eyebrow" style={{ marginTop: 16 }}>{t.sampleVerses}</p>
                        {verses.map(v => (
                          <p key={v.verse} className="verse-line">
                            <span className="verse-num">{v.verse}</span> {v.text}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className="subtext" style={{ marginTop: 16 }}>No sample verses available for this chapter. Full text will load when the content pack is installed.</p>
                    )}
                    <div className="reading-actions">
                      <button className="secondary-button" onClick={addBookmark}>
                        <Bookmark size={14} /> {t.bookmark}
                      </button>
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
        )}

        {active === 'hymns' && (
          <div className="page">
            <p className="eyebrow">WORSHIP & PRAISE</p>
            <h1>{t.hymnsAndWorship}</h1>
            <p className="subtext">Songs that turn our hearts towards God.</p>
            <div className="list-panel">
              {sampleHymns.map(h => (
                <div className="content-row" key={h.title}>
                  <div className="quick-icon amber"><Music2 size={19} /></div>
                  <div className="row-main"><b>{h.title}</b><small>{h.author} · {h.note}</small></div>
                  <button className="icon-button" onClick={() => toggleSaved(h.title)} aria-label="Save hymn">
                    <Heart size={18} fill={saved.includes(h.title) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              ))}
            </div>
            <p className="notice"><ShieldCheck size={16} /> Audio and complete hymn texts will be added only where public-domain status or permission is verified.</p>
          </div>
        )}

        {active === 'prayers' && (
          <div className="page narrow">
            <p className="eyebrow">{t.eyebrowPrayer}</p>
            <h1>{t.prayerCentre}</h1>
            <p className="subtext">You can come to God just as you are. There is no perfect formula.</p>

            {/* Life Situations */}
            {!selectedSituation && (
              <>
                <h2 className="situations-heading">{t.lifeSituations}</h2>
                <p className="subtext">{t.lifeSituationsSubtext}</p>
                <div className="situations-grid">
                  {SITUATIONS.map(sit => (
                    <button key={sit.id} className="situation-card" onClick={() => setSelectedSituation(sit)}>
                      <b>{sit.title}</b>
                      <ChevronRight size={15} />
                    </button>
                  ))}
                </div>
              </>
            )}

            {selectedSituation && (
              <SituationDetail situation={selectedSituation} onBack={() => setSelectedSituation(null)} t={t} />
            )}

            {/* Prayer editor — always visible unless situation detail open */}
            {!selectedSituation && (
              <>
                <div className="topic-grid">
                  {prayerTopics.map(topic => (
                    <button className="topic-chip" key={topic} onClick={() => setPrayer(topic)}>
                      <Heart size={15} />{topic}
                    </button>
                  ))}
                </div>
                <div className="panel editor-panel">
                  <label htmlFor="prayer">{t.myPrayer}</label>
                  <textarea id="prayer" value={prayer} onChange={e => setPrayer(e.target.value)} placeholder={t.prayerPlaceholder} rows={6} />
                  <button className="primary-button" onClick={() => {
                    const existing = JSON.parse(localStorage.getItem('daily-walk-prayers') ?? '[]')
                    localStorage.setItem('daily-walk-prayers', JSON.stringify([...existing, { text: prayer, date: new Date().toISOString() }]))
                    setPrayer('')
                    alert(t.prayerSaved)
                  }}>{t.savePrayer} <Heart size={15} /></button>
                </div>
              </>
            )}
          </div>
        )}

        {active === 'journal' && (
          <div className="page narrow">
            <p className="eyebrow">{t.eyebrowJournal}</p>
            <h1>My spiritual journal</h1>
            <p className="subtext">Capture what you are learning, what you are thankful for, and what you want to pray about.</p>
            <div className="panel editor-panel">
              <div className="journal-date-header">{todayLabel(lang)}</div>
              <label htmlFor="journal">{t.todayEntry}</label>
              <textarea id="journal" value={journal} onChange={e => setJournal(e.target.value)} placeholder={t.journalPlaceholder} rows={8} />
              <button className="primary-button" onClick={saveJournalEntry}>{t.saveEntry} <Check size={15} /></button>
              <small className="muted">{t.notesLocal}</small>
            </div>

            {/* Past entries */}
            <div className="journal-past">
              <h3 className="past-entries-heading">{t.pastEntries}</h3>
              <div className="search-box" style={{ maxWidth: '100%', marginBottom: 14 }}>
                <Search size={18} />
                <input value={journalSearch} onChange={e => setJournalSearch(e.target.value)} placeholder={t.searchEntries} />
              </div>
              {filteredEntries.length === 0 && <p className="subtext">{t.noEntries}</p>}
              {filteredEntries.map((entry, i) => (
                <div className="journal-entry-card" key={i}>
                  <div className="journal-entry-head">
                    <span className="journal-entry-date">{formatDate(entry.date)}</span>
                    <button className="text-button delete-btn" onClick={() => deleteJournalEntry(journalEntries.indexOf(entry))} aria-label={t.deleteEntry}>
                      <X size={14} /> {t.deleteEntry}
                    </button>
                  </div>
                  <p className="journal-entry-text">{entry.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === 'bookmarks' && (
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
                      <span className="bookmark-ref"><BookOpen size={14} /> {bm.book} · Chapter {bm.chapter}</span>
                      <span className="bookmark-date">{formatDate(bm.date)}</span>
                    </div>
                    <div className="bookmark-actions">
                      <button
                        className="secondary-button"
                        onClick={() => { setSelectedBook(bm.book); setSelectedChapter(bm.chapter); setActive('bible') }}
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
        )}

        {active === 'plans' && (
          <div className="page">
            <p className="eyebrow">{t.eyebrowPlans}</p>
            <h1>Reading plans</h1>
            <div className="feature-grid">
              <div className="panel"><CalendarDays /><h3>Start with Jesus</h3><p>A 7-day introduction to the life and teachings of Jesus.</p><span className="tag">{t.comingInContentPack}</span></div>
              <div className="panel"><Clock3 /><h3>21 days of prayer</h3><p>Build a steady habit of honest, Scripture-shaped prayer.</p><span className="tag">{t.comingInContentPack}</span></div>
              <div className="panel"><ListChecks /><h3>Read the Bible in a year</h3><p>A balanced Old and New Testament reading journey.</p><span className="tag">{t.comingInContentPack}</span></div>
            </div>
          </div>
        )}

        {active === 'academy' && (
          <div className="page">
            <p className="eyebrow">{t.eyebrowAcademy}</p>
            <h1>Bible Academy</h1>
            <p className="subtext">Clear lessons for building a strong foundation in the Christian faith.</p>
            <div className="feature-grid">
              {['Who is Jesus?', 'Understanding salvation', 'How to pray', 'Learning to read the Bible', 'The Holy Spirit', 'Living out your faith'].map((x, i) => (
                <div className="panel lesson-card" key={x}>
                  <span className="lesson-num">0{i + 1}</span>
                  <h3>{x}</h3>
                  <p>Simple-English guided learning with Bible references, reflection and review questions.</p>
                  <span className="tag">{t.courseOutlinePlanned}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === 'settings' && (
          <div className="page narrow">
            <p className="eyebrow">{t.eyebrowSettings}</p>
            <h1>{t.settings}</h1>
            <div className="panel settings-list">

              {/* Appearance */}
              <div>
                <div><b>{t.appearance}</b><small>{t.appearanceDesc}</small></div>
                <button className="secondary-button" onClick={() => setDark(!dark)}>
                  {dark ? t.darkMode : t.lightMode}
                </button>
              </div>

              {/* Language */}
              <div>
                <div><b>{t.language}</b><small>{t.languageDesc}</small></div>
                <div className="toggle-group">
                  <button className={`toggle-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => changeLang('en')}>English</button>
                  <button className={`toggle-btn ${lang === 'sw' ? 'active' : ''}`} onClick={() => changeLang('sw')}>Kiswahili</button>
                </div>
              </div>

              {/* Font size */}
              <div>
                <div><b>{t.fontSize}</b><small>{t.fontSizeDesc}</small></div>
                <div className="toggle-group">
                  <button className={`toggle-btn ${fontSize === 'small' ? 'active' : ''}`} onClick={() => changeFontSize('small')}>{t.fontSizeSmall}</button>
                  <button className={`toggle-btn ${fontSize === 'medium' ? 'active' : ''}`} onClick={() => changeFontSize('medium')}>{t.fontSizeMedium}</button>
                  <button className={`toggle-btn ${fontSize === 'large' ? 'active' : ''}`} onClick={() => changeFontSize('large')}>{t.fontSizeLarge}</button>
                </div>
              </div>

              {/* Export */}
              <div>
                <div><b>{t.exportData}</b><small>Download all your prayers, notes and journal entries as a JSON file.</small></div>
                <button className="secondary-button" onClick={exportData}>
                  <Download size={14} /> {t.exportData}
                </button>
              </div>

              {/* Import */}
              <div>
                <div><b>{t.importData}</b><small>Restore a previous backup. Existing data will be overwritten.</small></div>
                <label className="secondary-button import-label">
                  <Upload size={14} /> {t.importData}
                  <input type="file" accept=".json" style={{ display: 'none' }} onChange={importData} />
                </label>
              </div>

              {/* Privacy */}
              <div><div><b>{t.privacy}</b><small>{t.privacyDesc}</small></div><ShieldCheck /></div>

              {/* Annual editions */}
              <div>
                <div>
                  <b>{t.annualEditions}</b>
                  <small>{devotion.editionLabel} · {devotion.edition}</small>
                  <small style={{ marginTop: 4 }}>{t.annualEditionsDesc}</small>
                </div>
                <CalendarDays />
              </div>

              {/* Help */}
              <div><div><b>{t.helpAndGuidance}</b><small>{t.helpAndGuidanceDesc}</small></div><CircleHelp /></div>
            </div>
          </div>
        )}

        <footer className="footer">
          <img src={wordmarkSrc} alt="My Daily Walk With God" className="footer-wordmark" />
          <span className="footer-tagline">Read His Word · Sing His Praise · Pray Without Ceasing · Grow Every Day</span>
          <span className="footer-credit">Built by <a href="https://tech.ellines.co.ke" target="_blank" rel="noopener noreferrer">Ellines Tech</a></span>
        </footer>
      </main>
    </div>
  )
}

export default App
