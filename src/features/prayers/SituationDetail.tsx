import { ArrowLeft } from 'lucide-react'
import type { Situation } from '../../types'

interface Props {
  situation: Situation
  onBack: () => void
  t: Record<string, string>
}

export function SituationDetail({ situation, onBack, t }: Props) {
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
