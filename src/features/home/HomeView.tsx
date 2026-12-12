import { useEffect, useMemo, useState } from 'react'
import { BookOpen, Bookmark, ChevronRight, GraduationCap, Heart, ListChecks, Music2, NotebookPen, Sparkles } from 'lucide-react'
import emblemSrc from '../../assets/logo-emblem.png'
import { getAllVersesFlat, type FlatVerse } from '../../data/bible'
import { academyCourses } from '../../data/academy/courses'
import { readingPlanSchedules } from '../../data/plans/schedules'
import { getTodaysDayNumber, getTodaysDevotion } from '../../data/devotions/devotionService'
import {
  loadAcademyProgress, loadDevotionProgress, loadPlanProgress,
  type AcademyProgress, type DevotionProgress, type PlanProgress,
} from '../../storage'
import { pickDailyIndex, todayKey } from '../../utils/dailyVerse'
import { formatDateLocale, todayLocal } from '../../utils/date'
import type { SectionId } from '../../types'

interface Props {
  t: Record<string, string>
  lang: string
  saved: string[]
  toggleSaved: (item: string) => void
  setActive: (id: SectionId) => void
}

function WordToCarry({ t, saved, toggleSaved }: { t: Record<string, string>; saved: string[]; toggleSaved: (item: string) => void }) {
  const [verse, setVerse] = useState<FlatVerse | null>(null)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const flat = await getAllVersesFlat()
        if (flat.length === 0 || cancelled) return
        const key = todayKey()
        const pick = flat[pickDailyIndex(key, flat.length)]
        if (!cancelled) setVerse(pick)
      } catch {
        // Keep null — no verse shown
      }
    }
    void load()
    return () => { cancelled = true }
  }, [])

  const ref = verse ? `${verse.book} ${verse.chapter}:${verse.verse}` : 'Proverbs 3:5'
  const text = verse ? verse.text : 'Trust in the Lord with all your heart.'

  return (
    <div className="panel verse-panel">
      <div className="panel-head"><span className="eyebrow">{t.wordToCarry ?? 'WORD TO CARRY'}</span><Bookmark size={17} /></div>
      <h3>"{text}"</h3>
      <p>{ref}</p>
      <div className="verse-panel-actions">
        <button className="text-button" onClick={() => toggleSaved(ref)}>
          {saved.includes(ref) ? (t.savedToBookmarks ?? 'Saved to bookmarks ✓') : (t.saveThisVerse ?? 'Save this verse')} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}

/** One live-progress row in the "Your journey" panel. Shows a CTA when there is nothing to report yet. */
function JourneyRow({
  t, icon, label, done, total, emptyText, ctaLabel, onCta,
}: {
  t: Record<string, string>
  icon: React.ReactNode
  label: string
  done: number
  total: number
  emptyText: string
  ctaLabel: string
  onCta: () => void
}) {
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0
  return (
    <div className="journey-row">
      <div className="journey-row-head">
        {icon}
        <b>{label}</b>
        {done > 0 && total > 0 ? (
          <span className="muted">{done} / {total}</span>
        ) : null}
      </div>
      {done > 0 && total > 0 ? (
        <>
          <div className="progress-track"><span style={{ width: `${pct}%` }} /></div>
          <button className="text-button" onClick={onCta}>{t.planContinue ?? 'Continue'} <ChevronRight size={14} /></button>
        </>
      ) : (
        <>
          <p className="subtext">{emptyText}</p>
          <button className="text-button" onClick={onCta}>{ctaLabel} <ChevronRight size={14} /></button>
        </>
      )}
    </div>
  )
}

export function HomeView({ t, lang, saved, toggleSaved, setActive }: Props) {
  const todayLabel = formatDateLocale(todayLocal(), lang).toUpperCase()
  const [progress, setProgress] = useState<DevotionProgress>(() => loadDevotionProgress())
  const [planProgress, setPlanProgress] = useState<PlanProgress | null>(() => loadPlanProgress())
  const [academyProgress, setAcademyProgress] = useState<AcademyProgress>(() => loadAcademyProgress())
  const todayDayNum = getTodaysDayNumber()

  useEffect(() => {
    const refresh = () => {
      setProgress(loadDevotionProgress())
      setPlanProgress(loadPlanProgress())
      setAcademyProgress(loadAcademyProgress())
    }
    refresh()
    window.addEventListener('devotion-progress-changed', refresh)
    window.addEventListener('storage', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      window.removeEventListener('devotion-progress-changed', refresh)
      window.removeEventListener('storage', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [])
  const completedCount = progress.completedDays.length
  const todayDevotion = getTodaysDevotion()

  // Active reading plan (storage-backed, never fabricated)
  const activePlan = useMemo(
    () => (planProgress ? readingPlanSchedules.find(p => p.id === planProgress.planId) : undefined),
    [planProgress]
  )
  const planDone = activePlan && planProgress ? planProgress.completedDays.length : 0
  const planTotal = activePlan?.durationDays ?? 0

  // Academy lessons completed / total across all courses
  const academyTotals = useMemo(() => {
    const lessonIds = new Set<string>()
    let total = 0
    for (const course of academyCourses) {
      for (const lesson of course.lessons) {
        lessonIds.add(lesson.id)
        total++
      }
    }
    const done = academyProgress.completedLessons.filter(id => lessonIds.has(id)).length
    return { done, total }
  }, [academyProgress])

  const devotionTitle = todayDevotion ? todayDevotion.title : 'Walk with God, one day at a time'
  const devotionRef = todayDevotion ? todayDevotion.mainScripture.reference : 'Proverbs 3:5–6'

  return (
    <div className="page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{todayLabel}</p>
          <h1>{t.makeRoomForGod ?? 'Make room for God today.'}</h1>
          <p className="subtext">{t.homeSubtext ?? 'A little time in His Word can shape your whole day.'}</p>
        </div>
        <div className="welcome-badge">
          <img src={emblemSrc} alt="" className="welcome-badge-emblem" />
        </div>
      </section>

      <section className="hero-card">
        <div className="hero-content">
          <span className="gold-label"><Sparkles size={13} /> {t.todaysDevotion ?? "TODAY'S DEVOTION"}</span>
          <h2>{devotionTitle}</h2>
          <p className="hero-ref">{devotionRef}</p>
          <p className="hero-copy">{t.heroCopy ?? 'Trust God with the things you understand and the things you do not. Let Him guide your next step.'}</p>
          <button className="primary-button" onClick={() => setActive('devotion')}>
            {t.beginDevotion ?? "Begin today's devotion"} <ChevronRight size={16} />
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
        <div><p className="eyebrow">{t.yourDailyRhythm ?? 'YOUR DAILY RHYTHM'}</p><h2>{t.spendTimeWithGod ?? 'Spend time with God'}</h2></div>
        <span className="muted">{t.oneStepAtATime ?? 'One step at a time'}</span>
      </div>

      <section className="quick-grid">
        <button className="quick-card" onClick={() => setActive('bible')}>
          <div className="quick-icon amber"><BookOpen size={20} /></div>
          <b>{t.readTheBible ?? 'Read the Bible'}</b><span>{t.readTheBibleDesc ?? 'Explore Scripture in simple English'}</span><ChevronRight size={16} />
        </button>
        <button className="quick-card" onClick={() => setActive('prayers')}>
          <div className="quick-icon rose"><Heart size={20} /></div>
          <b>{t.prayerCentre ?? 'Prayer centre'}</b><span>{t.prayerCentreDesc ?? 'Talk with God, honestly and freely'}</span><ChevronRight size={16} />
        </button>
        <button className="quick-card" onClick={() => setActive('hymns')}>
          <div className="quick-icon blue"><Music2 size={20} /></div>
          <b>{t.hymnsAndWorship ?? 'Hymns & worship'}</b><span>{t.hymnsAndWorshipDesc ?? 'Give thanks through song'}</span><ChevronRight size={16} />
        </button>
        <button className="quick-card" onClick={() => setActive('journal')}>
          <div className="quick-icon green"><NotebookPen size={20} /></div>
          <b>{t.myJournal ?? 'My journal'}</b><span>{t.myJournalDesc ?? 'Keep notes from your walk'}</span><ChevronRight size={16} />
        </button>
      </section>

      <section className="bottom-grid">
        <WordToCarry t={t} saved={saved} toggleSaved={toggleSaved} />
        <div className="panel progress-panel">
          <div className="panel-head">
            <span className="eyebrow">{t.yourJourney ?? 'YOUR JOURNEY'}</span>
            {progress.currentStreak > 0 && (
              <span className="muted">{progress.currentStreak} {t.dayStreak ?? 'day streak'} 🔥</span>
            )}
          </div>
          <div className="journey-list">
            <JourneyRow
              t={t}
              icon={<Sparkles size={15} />}
              label={t.dailyDevotion ?? 'Daily devotion'}
              done={completedCount}
              total={365}
              emptyText={t.homeDevotionEmpty ?? 'Begin your first devotion today.'}
              ctaLabel={t.beginDevotion ?? "Begin today's devotion"}
              onCta={() => setActive('devotion')}
            />
            <JourneyRow
              t={t}
              icon={<ListChecks size={15} />}
              label={t.readingPlans ?? 'Reading plans'}
              done={planDone}
              total={planTotal}
              emptyText={t.homePlansEmpty ?? 'No reading plan started yet.'}
              ctaLabel={t.homeStartPlan ?? 'Choose a reading plan'}
              onCta={() => setActive('plans')}
            />
            <JourneyRow
              t={t}
              icon={<GraduationCap size={15} />}
              label={t.bibleAcademy ?? 'Bible Academy'}
              done={academyTotals.done}
              total={academyTotals.total}
              emptyText={t.homeAcademyEmpty ?? 'No lessons completed yet.'}
              ctaLabel={t.academyStartCourse ?? 'Start Course'}
              onCta={() => setActive('academy')}
            />
          </div>
          <p>{t.growCloserToGod ?? 'Every day is a new opportunity to grow closer to God.'}</p>
          <small className="muted">
            {(t.dayOfWalk ?? 'Day {day} of your {year} walk')
              .replace('{day}', String(todayDayNum))
              .replace('{year}', String(new Date().getFullYear()))}
          </small>
        </div>
      </section>
    </div>
  )
}
