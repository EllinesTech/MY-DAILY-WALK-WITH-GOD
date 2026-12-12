import { useState } from 'react'
import { ChevronRight, Heart, History } from 'lucide-react'
import { prayerTopics } from '../../content'
import { allPrayerTopics } from '../../data/prayers'
import type { PrayerTopic } from '../../types/prayer'
import { PrayerDetail } from './PrayerDetail'
import { PrayerHistoryView } from './PrayerHistoryView'
import { loadPrayers, savePrayers } from '../../storage'

interface Props {
  t: Record<string, string>
  lang: string
}

export function PrayerView({ t, lang }: Props) {
  const [prayer, setPrayer] = useState('')
  const [selectedTopic, setSelectedTopic] = useState<PrayerTopic | null>(null)
  const [savedMsg, setSavedMsg] = useState(false)
  const [mode, setMode] = useState<'topics' | 'history'>('topics')

  if (mode === 'history') {
    return <PrayerHistoryView t={t} lang={lang} onBack={() => setMode('topics')} />
  }

  return (
    <div className="page narrow">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <p className="eyebrow">{t.eyebrowPrayer}</p>
          <h1>{t.prayerCentre}</h1>
        </div>
        <button className="primary-button" onClick={() => setMode('history')}>
          <History size={15} /> {t.myPrayerHistory}
        </button>
      </div>
      <p className="subtext">{t.prayerCentreSubtext ?? 'You can come to God just as you are. There is no perfect formula.'}</p>

      {!selectedTopic && (
        <>
          <h2 className="situations-heading">{t.lifeSituations}</h2>
          <p className="subtext">{t.lifeSituationsSubtext}</p>
          <div className="situations-grid">
            {allPrayerTopics.map(topic => (
              <button key={topic.id} className="situation-card" onClick={() => setSelectedTopic(topic)}>
                <b>{topic.title}</b>
                <ChevronRight size={15} />
              </button>
            ))}
          </div>
        </>
      )}

      {selectedTopic && (
        <PrayerDetail topic={selectedTopic} onBack={() => setSelectedTopic(null)} t={t} />
      )}

      {!selectedTopic && (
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
            <textarea id="prayer" value={prayer} onChange={e => { setPrayer(e.target.value); setSavedMsg(false) }} placeholder={t.prayerPlaceholder} rows={6} />
            {savedMsg && (
              <p className="subtext" role="status" aria-live="polite" style={{ color: 'var(--color-success, #16a34a)', marginBottom: 8 }}>
                {t.prayerSaved}
              </p>
            )}
            <button className="primary-button" onClick={() => {
              const existing = loadPrayers()
              savePrayers([...existing, { text: prayer, date: new Date().toISOString() }])
              setPrayer('')
              setSavedMsg(true)
            }}>{t.savePrayer} <Heart size={15} /></button>
          </div>
        </>
      )}
    </div>
  )
}
