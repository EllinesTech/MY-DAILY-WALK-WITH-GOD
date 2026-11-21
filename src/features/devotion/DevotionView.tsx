import { Bookmark, CalendarDays } from 'lucide-react'
import { devotion } from '../../content'
import { formatDateLocale, todayLocal } from '../../utils/date'

interface Props {
  lang: string
  saved: string[]
  toggleSaved: (item: string) => void
}

export function DevotionView({ lang, saved, toggleSaved }: Props) {
  const todayLabel = formatDateLocale(todayLocal(), lang)

  return (
    <div className="page narrow">
      <p className="eyebrow">{devotion.dateLabel} · {todayLabel.toUpperCase()}</p>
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
        <button className="primary-button" onClick={() => toggleSaved(`Daily devotion · ${todayLabel}`)}>
          {saved.includes(`Daily devotion · ${todayLabel}`) ? 'Devotion saved ✓' : 'Save this devotion'} <Bookmark size={15} />
        </button>
      </div>
    </div>
  )
}
