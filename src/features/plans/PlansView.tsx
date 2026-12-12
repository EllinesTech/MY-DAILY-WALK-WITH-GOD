import { useState } from 'react'
import { BookOpen, CheckCircle, Circle } from 'lucide-react'
import { readingPlanSchedules } from '../../data/plans/schedules'
import type { PlanSchedule } from '../../data/plans/types'
import type { SectionId } from '../../types'

// ─── localStorage helpers ────────────────────────────────────────────────────

interface PlanProgress {
  planId: string
  startDate: string        // ISO date YYYY-MM-DD
  completedDays: number[]  // list of completed day numbers
  completedChapters: Record<number, string[]>  // dayNum -> ['Mark 1', ...]
}

const STORAGE_KEY = 'daily-walk-plan-progress'

function loadProgress(): PlanProgress | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as PlanProgress
  } catch {
    return null
  }
}

function saveProgress(p: PlanProgress | null): void {
  if (p === null) {
    localStorage.removeItem(STORAGE_KEY)
  } else {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function todayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function chapterKey(book: string, chapter: number): string {
  return `${book} ${chapter}`
}

function currentDay(progress: PlanProgress, durationDays: number): number {
  const start = new Date(progress.startDate)
  const today = new Date(todayISO())
  const diff = Math.floor((today.getTime() - start.getTime()) / 86400000) + 1
  return Math.min(Math.max(diff, 1), durationDays)
}

// ─── Component ───────────────────────────────────────────────────────────────

interface Props {
  t: Record<string, string>
  setActive?: (id: SectionId) => void
  navigateToBible?: (book: string, chapter: number) => void
}

export function PlansView({ t, setActive, navigateToBible }: Props) {
  const [progress, setProgress] = useState<PlanProgress | null>(loadProgress)

  const activePlan: PlanSchedule | undefined = progress
    ? readingPlanSchedules.find(p => p.id === progress.planId)
    : undefined

  // ── Start a plan ────────────────────────────────────────────────────────
  function startPlan(plan: PlanSchedule) {
    const p: PlanProgress = {
      planId: plan.id,
      startDate: todayISO(),
      completedDays: [],
      completedChapters: {},
    }
    saveProgress(p)
    setProgress(p)
  }

  // ── Cancel a plan ────────────────────────────────────────────────────────
  function cancelPlan() {
    saveProgress(null)
    setProgress(null)
  }

  // ── Toggle chapter completion ────────────────────────────────────────────
  function toggleChapter(dayNum: number, book: string, chapter: number) {
    if (!progress) return
    const key = chapterKey(book, chapter)
    const existing = progress.completedChapters[dayNum] ?? []
    const updated = existing.includes(key)
      ? existing.filter(k => k !== key)
      : [...existing, key]

    // Check if all chapters for the day are done
    const dayEntry = activePlan?.days.find(d => d.day === dayNum)
    const allDone = dayEntry
      ? dayEntry.readings.every(r => updated.includes(chapterKey(r.book, r.chapter)))
      : false

    const newCompletedDays = allDone
      ? [...new Set([...progress.completedDays, dayNum])]
      : progress.completedDays.filter(d => d !== dayNum)

    const next: PlanProgress = {
      ...progress,
      completedDays: newCompletedDays,
      completedChapters: { ...progress.completedChapters, [dayNum]: updated },
    }
    saveProgress(next)
    setProgress(next)
  }

  // ── Open in Bible ────────────────────────────────────────────────────────
  function openChapter(book: string, chapter: number) {
    if (navigateToBible && setActive) {
      navigateToBible(book, chapter)
      setActive('bible')
    }
  }

  // ── Render progress bar ──────────────────────────────────────────────────
  function ProgressBar({ done, total }: { done: number; total: number }) {
    const pct = total > 0 ? Math.round((done / total) * 100) : 0
    return (
      <div className="plan-progress-wrap">
        <div className="plan-progress-label">
          <span>{t.planDaysProgress.replace('{done}', String(done)).replace('{total}', String(total))}</span>
          <span>{pct}%</span>
        </div>
        <div className="progress-track" style={{ marginTop: '6px' }}>
          <span style={{ width: `${pct}%` }} />
        </div>
      </div>
    )
  }

  // ─── Active plan view ───────────────────────────────────────────────────
  if (activePlan && progress) {
    const dayNum = currentDay(progress, activePlan.durationDays)
    const dayEntry = activePlan.days.find(d => d.day === dayNum)
    const isComplete = progress.completedDays.length >= activePlan.durationDays

    return (
      <div className="page narrow">
        <p className="eyebrow">{t.eyebrowPlans}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0 }}>{t[activePlan.titleKey] ?? activePlan.titleKey}</h1>
          <span className="plan-badge plan-badge--active">{t.planActive}</span>
        </div>
        <p className="subtext">{t[activePlan.descKey] ?? activePlan.descKey}</p>

        <ProgressBar done={progress.completedDays.length} total={activePlan.durationDays} />

        {isComplete ? (
          <div className="panel" style={{ marginTop: '24px', textAlign: 'center', padding: '32px' }}>
            <CheckCircle size={48} style={{ color: 'var(--gold)', marginBottom: '12px' }} />
            <h2 style={{ fontFamily: 'Playfair Display', margin: '0 0 8px' }}>{t.planCompleted}</h2>
            <p className="subtext">{t[activePlan.titleKey] ?? activePlan.titleKey}</p>
            <button className="secondary-button" style={{ marginTop: '16px' }} onClick={cancelPlan}>
              {t.planCancel}
            </button>
          </div>
        ) : (
          <div className="panel" style={{ marginTop: '24px' }}>
            <p className="eyebrow" style={{ marginBottom: '8px' }}>
              {t.academyLesson} {dayNum} / {activePlan.durationDays}
            </p>
            {dayEntry ? (
              <ul className="plan-chapter-list">
                {dayEntry.readings.map(r => {
                  const key = chapterKey(r.book, r.chapter)
                  const done = (progress.completedChapters[dayNum] ?? []).includes(key)
                  return (
                    <li key={key} className="plan-chapter-item">
                      <button
                        className="plan-chapter-check"
                        aria-label={done ? t.planDayDone : t.planDayComplete}
                        onClick={() => toggleChapter(dayNum, r.book, r.chapter)}
                      >
                        {done
                          ? <CheckCircle size={20} style={{ color: 'var(--gold)' }} />
                          : <Circle size={20} style={{ color: 'var(--muted)' }} />
                        }
                      </button>
                      <span className="plan-chapter-name" style={{ textDecoration: done ? 'line-through' : 'none', color: done ? 'var(--muted)' : 'inherit' }}>
                        {r.book} {r.chapter}
                      </span>
                      <button
                        className="text-button"
                        style={{ marginLeft: 'auto', fontSize: '11px' }}
                        onClick={() => openChapter(r.book, r.chapter)}
                      >
                        <BookOpen size={13} style={{ marginRight: '4px' }} />
                        {t.planOpenChapter}
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>
        )}

        {!isComplete && (
          <button
            className="secondary-button"
            style={{ marginTop: '20px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            onClick={cancelPlan}
          >
            {t.planCancel}
          </button>
        )}

        <div style={{ marginTop: '32px' }}>
          <div className="section-title">
            <h2 style={{ fontSize: '17px', margin: 0 }}>{t.chapterList}</h2>
          </div>
          <div className="plan-day-grid">
            {activePlan.days.map(d => {
              const done = progress.completedDays.includes(d.day)
              const isToday = d.day === dayNum
              return (
                <button
                  key={d.day}
                  className={`plan-day-btn${done ? ' plan-day-btn--done' : ''}${isToday ? ' plan-day-btn--today' : ''}`}
                  onClick={() => {
                    if (d.readings[0]) openChapter(d.readings[0].book, d.readings[0].chapter)
                  }}
                  title={d.readings.map(r => `${r.book} ${r.chapter}`).join(', ')}
                >
                  {done ? <CheckCircle size={12} /> : d.day}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // ─── Plan list view ─────────────────────────────────────────────────────
  return (
    <div className="page">
      <p className="eyebrow">{t.eyebrowPlans}</p>
      <h1>{t.readingPlansHeading}</h1>
      <p className="subtext">{t.planChoosePlan}</p>

      <div className="feature-grid" style={{ marginTop: '24px' }}>
        {readingPlanSchedules.map(plan => (
          <div className="panel" key={plan.id} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span className="plan-duration-badge">{plan.durationDays} {plan.durationDays === 1 ? 'day' : 'days'}</span>
            <h3 style={{ margin: '4px 0 0', fontFamily: 'Playfair Display' }}>
              {t[plan.titleKey] ?? plan.titleKey}
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
              {t[plan.descKey] ?? plan.descKey}
            </p>
            <button
              className="primary-button"
              style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
              onClick={() => startPlan(plan)}
            >
              {t.planStart}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
