import { useEffect, useState } from 'react'
import { ChevronRight, Menu, Moon, Sun } from 'lucide-react'
import wordmarkSrc from '../../assets/logo-wordmark.png'
import { I18N } from '../../data/i18n'
import type { Lang, SectionId } from '../../types'

interface Props {
  active: SectionId
  dark: boolean
  setDark: (dark: boolean) => void
  setMobileOpen: (open: boolean) => void
  lang: Lang
}

export function Header({ active, dark, setDark, setMobileOpen, lang }: Props) {
  const t = I18N[lang]
  const [swReady, setSwReady] = useState(false)

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => setSwReady(true)).catch(() => {/* ignore */})
    }
  }, [])

  const sectionLabel = (id: SectionId): string => {
    const map: Record<SectionId, string> = {
      home: t.home,
      devotion: t.dailyDevotion,
      bible: t.holyBible,
      search: t.bibleSearch,
      plans: t.readingPlans,
      hymns: t.hymnsAndWorship,
      prayers: t.prayerCentre,
      journal: t.myJournal,
      bookmarks: t.bookmarksAndNotes,
      academy: t.bibleAcademy,
      settings: t.settings,
      donate: t.donate ?? 'Donate'
    }
    return map[id]
  }

  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label={t.openMenu ?? 'Open menu'}>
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
        <span className="offline" style={{ display: swReady ? undefined : 'none' }}><span /> {t.offlineReady}</span>
        <button className="icon-button" onClick={() => setDark(!dark)} aria-label={t.toggleTheme ?? 'Toggle theme'}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="avatar small">✦</div>
      </div>
    </header>
  )
}
