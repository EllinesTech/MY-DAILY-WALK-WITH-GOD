import { useState } from 'react'
import {
  BookOpen, CalendarDays, Heart, Home,
  Library, Music2, NotebookPen,
  Bookmark, Search, Settings, Sun
} from 'lucide-react'
import { AppShell } from './components/layout/AppShell'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { Splash } from './components/ui/Splash'
import { InstallBanner } from './components/ui/InstallBanner'
import { HomeView } from './features/home/HomeView'
import { DevotionView } from './features/devotion/DevotionView'
import { BibleView } from './features/bible/BibleView'
import { HymnsView } from './features/hymns/HymnsView'
import { PrayerView } from './features/prayers/PrayerView'
import { JournalView } from './features/journal/JournalView'
import { BookmarksView } from './features/bookmarks/BookmarksView'
import { PlansView } from './features/plans/PlansView'
import { AcademyView } from './features/academy/AcademyView'
import { SettingsView } from './features/settings/SettingsView'
import { SearchView } from './features/search/SearchView'
import { DonateView } from './features/donate/DonateView'
import { useLanguage } from './hooks/useLanguage'
import { useTheme } from './hooks/useTheme'
import { useFontSize } from './hooks/useFontSize'
import { loadBookmarks, loadJournalEntries, saveBookmarks, saveJournalEntries, loadQuickSaves, saveQuickSaves } from './storage'
import { I18N } from './data/i18n'
import type { SectionId, BookmarkItem, JournalEntry } from './types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<SectionId, React.ComponentType<any>> = {
  home: Home,
  devotion: Sun,
  bible: BookOpen,
  search: Search,
  plans: CalendarDays,
  hymns: Music2,
  prayers: Heart,
  journal: NotebookPen,
  bookmarks: Bookmark,
  academy: Library,
  settings: Settings,
  donate: Heart
}

function App() {
  const [splashDone, setSplashDone] = useState(false)
  const [active, setActive] = useState<SectionId>('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [saved, setSaved] = useState<string[]>(loadQuickSaves)

  // Bible navigation state — lifted here so BookmarksView can open a specific chapter
  const [bibleBook, setBibleBook] = useState<string | null>(null)
  const [bibleChapter, setBibleChapter] = useState<number | null>(null)

  // Devotion day to open — set when the Saved list opens a saved devotion
  const [devotionDay, setDevotionDay] = useState<number | null>(null)

  // Bookmarks and journal stored at top level so both Bible and Bookmarks views can share them
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(loadBookmarks)
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(loadJournalEntries)

  const [lang, setLang] = useLanguage()
  const [dark, setDark] = useTheme()
  const [fontSize, setFontSize] = useFontSize()

  const t = I18N[lang]

  const toggleSaved = (item: string) => {
    setSaved(current => {
      const next = current.includes(item) ? current.filter(x => x !== item) : [...current, item]
      saveQuickSaves(next)
      return next
    })
  }

  const handleSetBookmarks = (bm: BookmarkItem[]) => {
    setBookmarks(bm)
    saveBookmarks(bm)
  }

  const handleSetJournalEntries = (entries: JournalEntry[]) => {
    setJournalEntries(entries)
    saveJournalEntries(entries)
  }

  const navigateToBible = (book: string, chapter: number) => {
    setBibleBook(book)
    setBibleChapter(chapter)
  }

  const openDevotion = (day: number) => {
    setDevotionDay(day)
    setActive('devotion')
  }

  if (!splashDone) return <Splash onDone={() => setSplashDone(true)} t={t} />

  const renderView = () => {
    switch (active) {
      case 'home':
        return <HomeView t={t} lang={lang} saved={saved} toggleSaved={toggleSaved} setActive={setActive} />
      case 'devotion':
        // key remounts the view so opening a saved devotion switches its day
        return (
          <DevotionView
            key={devotionDay ?? 'today'}
            t={t}
            lang={lang}
            saved={saved}
            toggleSaved={toggleSaved}
            initialDay={devotionDay ?? undefined}
          />
        )
      case 'bible':
        return (
          <BibleView
            t={t}
            bookmarks={bookmarks}
            setBookmarks={handleSetBookmarks}
            initialBook={bibleBook}
            initialChapter={bibleChapter}
          />
        )
      case 'hymns':
        return <HymnsView t={t} saved={saved} toggleSaved={toggleSaved} />
      case 'prayers':
        return <PrayerView t={t} lang={lang} />
      case 'journal':
        return (
          <JournalView
            t={t}
            lang={lang}
            journalEntries={journalEntries}
            setJournalEntries={handleSetJournalEntries}
          />
        )
      case 'bookmarks':
        return (
          <BookmarksView
            t={t}
            lang={lang}
            bookmarks={bookmarks}
            setBookmarks={handleSetBookmarks}
            setActive={setActive}
            setNavigateToBible={navigateToBible}
            saved={saved}
            toggleSaved={toggleSaved}
            openDevotion={openDevotion}
          />
        )
      case 'search':
        return (
          <SearchView
            t={t}
            setActive={setActive}
            navigateToBible={navigateToBible}
          />
        )
      case 'plans':
        return <PlansView t={t} setActive={setActive} navigateToBible={navigateToBible} />
      case 'academy':
        return <AcademyView t={t} />
      case 'settings':
        return (
          <SettingsView
            t={t}
            dark={dark}
            setDark={setDark}
            lang={lang}
            changeLang={setLang}
            fontSize={fontSize}
            changeFontSize={setFontSize}
          />
        )
      case 'donate':
        return <DonateView t={t} />
      default: {
        // Exhaustiveness guard: adding a SectionId member without a case here
        // fails `tsc` (and the route-coverage test) instead of rendering null.
        const _exhaustive: never = active
        return _exhaustive
      }
    }
  }

  return (
    <AppShell
      dark={dark}
      mobileOpen={mobileOpen}
      setMobileOpen={setMobileOpen}
      banner={<InstallBanner t={t} />}
      t={t}
      sidebar={
        <Sidebar
          active={active}
          mobileOpen={mobileOpen}
          setActive={setActive}
          setMobileOpen={setMobileOpen}
          lang={lang}
          iconMap={iconMap}
        />
      }
      header={
        <Header
          active={active}
          dark={dark}
          setDark={setDark}
          setMobileOpen={setMobileOpen}
          lang={lang}
        />
      }
    >
      {renderView()}
    </AppShell>
  )
}

export default App
