import { useState } from 'react'
import { Bookmark, CalendarDays, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react'
import { getDevotionByDay, getTodaysDayNumber, getPrevDevotion, getNextDevotion } from '../../data/devotions/devotionService'
import { markDevotionComplete, loadDevotionProgress } from '../../storage'
import { formatDateLocale, todayLocal } from '../../utils/date'

interface Props {
  t: Record<string, string>
  lang: string
  saved: string[]
  toggleSaved: (item: string) => void
  /** Initial devotion day to open (used when navigating from the Saved list). */
  initialDay?: number
}

/**
 * Stable, language-independent save key for a devotion: keyed by the devotion's
 * day number so switching language never loses saved state and two different
 * devotions browsed on the same day never overwrite each other's save.
 */
export function devotionSaveKey(dayNumber: number): string {
  return `Daily devotion · Day ${dayNumber}`
}

export function DevotionView({ t, lang, saved, toggleSaved, initialDay }: Props) {
  const todayDayNum = getTodaysDayNumber()
  const [currentDay, setCurrentDay] = useState(initialDay ?? todayDayNum)
  const [progress, setProgress] = useState(() => loadDevotionProgress())

  const devotion = getDevotionByDay(currentDay)
  const prevDevotion = getPrevDevotion(currentDay)
  const nextDevotion = getNextDevotion(currentDay)

  const isComplete = progress.completedDays.includes(currentDay)
  const todayLabel = formatDateLocale(todayLocal(), lang)

  function handleMarkComplete() {
    markDevotionComplete(currentDay)
    setProgress(loadDevotionProgress())
  }

  if (!devotion) {
    return (
      <div className="page narrow">
        <p className="eyebrow">{t.devotionDailyEyebrow ?? 'DAILY DEVOTION'} · {todayLabel.toUpperCase()}</p>
        <h1>{t.devotionNoAvailable ?? 'No devotion available'}</h1>
        <div className="panel reading-panel">
          <p>{t.devotionNoAvailable ?? 'No devotion content is available for this day.'}</p>
          <div className="divider" />
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button
              className="secondary-button"
              onClick={() => prevDevotion && setCurrentDay(prevDevotion.dayNumber)}
              disabled={prevDevotion === undefined}
            >
              <ChevronLeft size={16} /> {t.devotionPrevious ?? 'Previous'}
            </button>
            <button
              className="secondary-button"
              onClick={() => nextDevotion && setCurrentDay(nextDevotion.dayNumber)}
              disabled={nextDevotion === undefined}
            >
              {t.devotionNext ?? 'Next'} <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  const title = lang === 'sw' && devotion.titleKiswahili ? devotion.titleKiswahili : devotion.title
  const reflection = lang === 'sw' && devotion.reflectionKiswahili ? devotion.reflectionKiswahili : devotion.reflection
  const practicalApplication = lang === 'sw' && devotion.practicalApplicationKiswahili ? devotion.practicalApplicationKiswahili : devotion.practicalApplication
  const prayer = lang === 'sw' && devotion.prayerKiswahili ? devotion.prayerKiswahili : devotion.prayer
  const reflectionQuestion = lang === 'sw' && devotion.reflectionQuestionsKiswahili?.[0] ? devotion.reflectionQuestionsKiswahili[0] : devotion.reflectionQuestions[0]

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.devotionDailyEyebrow ?? 'DAILY DEVOTION'} · {todayLabel.toUpperCase()}</p>
      <h1>{title}</h1>
      <div className="panel reading-panel">
        <span className="gold-label">READ · {devotion.mainScripture.reference}</span>
        <p className="scripture">{devotion.mainScripture.text}</p>
        {devotion.supportingScriptures && devotion.supportingScriptures.length > 0 && (
          <div style={{ marginTop: '0.5rem' }}>
            <b style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t.devotionSupportingScriptures ?? 'Supporting scriptures'}
            </b>
            <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
              {devotion.supportingScriptures.map(s => (
                <li key={s.reference} style={{ fontSize: '0.9rem' }}>{s.reference}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="divider" />
        <h3>{t.devotionThinkAboutIt ?? 'Think about it'}</h3>
        <p>{reflection}</p>
        <div className="question-box">
          <b>{t.devotionReflect ?? 'Reflect'}</b>
          <p>{reflectionQuestion}</p>
        </div>
        <h3>{t.devotionApplication ?? 'Practical application'}</h3>
        <p>{practicalApplication}</p>
        <h3>{t.devotionLetUsPray ?? 'Let us pray'}</h3>
        <p>{prayer}</p>
        <div className="edition-note">
          <CalendarDays size={14} />
          <span>Day {devotion.dayNumber} · {devotion.monthTheme}</span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <button
            className="secondary-button"
            onClick={() => prevDevotion && setCurrentDay(prevDevotion.dayNumber)}
            disabled={prevDevotion === undefined}
          >
            <ChevronLeft size={16} /> {t.devotionPrevious ?? 'Previous'}
          </button>
          <button
            className="secondary-button"
            onClick={() => nextDevotion && setCurrentDay(nextDevotion.dayNumber)}
            disabled={nextDevotion === undefined}
          >
            {t.devotionNext ?? 'Next'} <ChevronRight size={16} />
          </button>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          <button
            className="primary-button"
            onClick={handleMarkComplete}
            disabled={isComplete}
          >
            {isComplete ? (t.devotionCompleted ?? 'Completed ✓') : (t.devotionMarkComplete ?? 'Mark complete')} <CheckCircle size={15} />
          </button>
          <button
            className="primary-button"
            onClick={() => toggleSaved(devotionSaveKey(devotion.dayNumber))}
          >
            {saved.includes(devotionSaveKey(devotion.dayNumber)) ? (t.devotionSaved ?? 'Devotion saved ✓') : (t.saveThisDevotion ?? 'Save this devotion')} <Bookmark size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
