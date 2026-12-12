import { X } from 'lucide-react'
import wordmarkSrc from '../../assets/logo-wordmark.png'
import { sections } from '../../content'
import { I18N } from '../../data/i18n'
import { DailyVerse } from './DailyVerse'
import type { Lang, SectionId } from '../../types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type IconMap = Record<SectionId, React.ComponentType<any>>

interface Props {
  active: SectionId
  mobileOpen: boolean
  setActive: (id: SectionId) => void
  setMobileOpen: (open: boolean) => void
  lang: Lang
  iconMap: IconMap
}

export function Sidebar({ active, mobileOpen, setActive, setMobileOpen, lang, iconMap }: Props) {
  const t = I18N[lang]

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
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand">
        <img src={wordmarkSrc} alt="My Daily Walk With God" className="brand-wordmark" />
        <button className="close-mobile icon-button" onClick={() => setMobileOpen(false)} aria-label={t.closeMenu ?? 'Close menu'}>
          <X size={19} />
        </button>
      </div>

      <div className="sidebar-divider" aria-hidden="true" />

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

      <div className="sidebar-bottom">
        <div className="verse-mini">
          <DailyVerse t={t} />
        </div>
        <span className="version">{t.editionBadge ?? 'EDITION 2026 · FOUNDATION'}</span>
      </div>
    </aside>
  )
}
