import { useState } from 'react'
import { ChevronRight, Heart } from 'lucide-react'
import { prayerTopics } from '../../content'
import { SITUATIONS } from '../../data/situations'
import type { Situation } from '../../types'
import { SituationDetail } from './SituationDetail'

interface Props {
  t: Record<string, string>
}

export function PrayerView({ t }: Props) {
  const [prayer, setPrayer] = useState('')
  const [selectedSituation, setSelectedSituation] = useState<Situation | null>(null)

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.eyebrowPrayer}</p>
      <h1>{t.prayerCentre}</h1>
      <p className="subtext">You can come to God just as you are. There is no perfect formula.</p>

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
              const existing = JSON.parse(localStorage.getItem('daily-walk-prayers') ?? '[]') as unknown[]
              localStorage.setItem('daily-walk-prayers', JSON.stringify([...existing, { text: prayer, date: new Date().toISOString() }]))
              setPrayer('')
              alert(t.prayerSaved)
            }}>{t.savePrayer} <Heart size={15} /></button>
          </div>
        </>
      )}
    </div>
  )
}
