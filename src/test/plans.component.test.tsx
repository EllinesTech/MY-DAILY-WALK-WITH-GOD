/**
 * PlansView view-logic tests:
 * - currentDay boundary: day 1 (start date = today) and last day
 * - toggleChapter marks day complete when all chapters are checked
 * - progress percentage rounds correctly
 * - cancelling a plan resets progress in storage
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { PlansView } from '../features/plans/PlansView'
import { readingPlanSchedules } from '../data/plans/schedules'
import { loadPlanProgress, savePlanProgress, type PlanProgress } from '../storage'

const t: Record<string, string> = {
  eyebrowPlans: 'BUILD A DAILY RHYTHM',
  readingPlansHeading: 'Reading plans',
  planChoosePlan: 'Choose a plan to begin',
  planActive: 'Active',
  planDaysProgress: '{done} / {total} days',
  planOpenChapter: 'Open',
  planDayDone: 'Mark incomplete',
  planDayComplete: 'Mark complete',
  planCancel: 'Cancel plan',
  planCompleted: 'Plan complete!',
  chapterList: 'Chapter list',
  academyLesson: 'Day',
}

// Use the 7-day plan for speed (fewer days)
const sevenDay = readingPlanSchedules.find(p => p.durationDays === 7)!

function todayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function daysAgoISO(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function startProgress(overrides?: Partial<PlanProgress>): PlanProgress {
  return {
    planId: sevenDay.id,
    startDate: todayISO(),
    completedDays: [],
    completedChapters: {},
    ...overrides,
  }
}

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanup()
})

describe('PlansView — currentDay boundary', () => {
  it('shows day 1 when start date is today', () => {
    savePlanProgress(startProgress({ startDate: todayISO() }))
    render(<PlansView t={t} />)
    // "Day 1 / 7" should be rendered
    expect(screen.getByText(`Day 1 / ${sevenDay.durationDays}`)).toBeDefined()
  })

  it('shows last day when start date was (durationDays-1) days ago', () => {
    const lastDay = sevenDay.durationDays
    savePlanProgress(startProgress({ startDate: daysAgoISO(lastDay - 1) }))
    render(<PlansView t={t} />)
    expect(screen.getByText(`Day ${lastDay} / ${lastDay}`)).toBeDefined()
  })

  it('clamps to last day when start date is far in the past', () => {
    const lastDay = sevenDay.durationDays
    savePlanProgress(startProgress({ startDate: daysAgoISO(999) }))
    render(<PlansView t={t} />)
    expect(screen.getByText(`Day ${lastDay} / ${lastDay}`)).toBeDefined()
  })
})

describe('PlansView — toggleChapter marks day complete', () => {
  it('marks day 1 complete when all its chapters are checked off', () => {
    savePlanProgress(startProgress({ startDate: todayISO() }))
    const navigateToBible = vi.fn()
    const setActive = vi.fn()
    render(<PlansView t={t} navigateToBible={navigateToBible} setActive={setActive} />)

    // Day 1's readings
    const day1 = sevenDay.days.find(d => d.day === 1)!
    // Click each chapter's check button to mark all complete
    const checkBtns = screen.getAllByRole('button', { name: t.planDayComplete })
    expect(checkBtns.length).toBe(day1.readings.length)
    checkBtns.forEach(btn => fireEvent.click(btn))

    // After marking all done, the storage should have day 1 in completedDays
    const progress = loadPlanProgress()!
    expect(progress.completedDays).toContain(1)
  })

  it('removes day from completedDays when a chapter is unchecked', () => {
    // Start with day 1 fully complete
    const day1 = sevenDay.days.find(d => d.day === 1)!
    const completedChapters: Record<number, string[]> = {
      1: day1.readings.map(r => `${r.book} ${r.chapter}`),
    }
    savePlanProgress(startProgress({ completedDays: [1], completedChapters }))

    const navigateToBible = vi.fn()
    const setActive = vi.fn()
    render(<PlansView t={t} navigateToBible={navigateToBible} setActive={setActive} />)

    // Uncheck the first chapter
    const doneBtn = screen.getAllByRole('button', { name: t.planDayDone })
    fireEvent.click(doneBtn[0])

    const progress = loadPlanProgress()!
    expect(progress.completedDays).not.toContain(1)
  })
})

describe('PlansView — progress percentage', () => {
  it('shows 0% when no days are completed', () => {
    savePlanProgress(startProgress())
    render(<PlansView t={t} />)
    expect(screen.getByText('0%')).toBeDefined()
  })

  it('shows rounded percentage when some days are completed', () => {
    // 2 out of 7 days → Math.round(2/7*100) = 29%
    savePlanProgress(startProgress({ completedDays: [1, 2] }))
    render(<PlansView t={t} />)
    const expected = Math.round((2 / sevenDay.durationDays) * 100)
    expect(screen.getByText(`${expected}%`)).toBeDefined()
  })

  it('shows 100% when all days are completed', () => {
    const allDays = sevenDay.days.map(d => d.day)
    savePlanProgress(startProgress({ completedDays: allDays }))
    render(<PlansView t={t} />)
    expect(screen.getByText('100%')).toBeDefined()
  })
})

describe('PlansView — cancel plan', () => {
  it('removes active plan from storage when Cancel is clicked', () => {
    savePlanProgress(startProgress())
    render(<PlansView t={t} />)
    expect(loadPlanProgress()).not.toBeNull()
    fireEvent.click(screen.getByText(t.planCancel))
    expect(loadPlanProgress()).toBeNull()
  })

  it('shows the plan list after cancelling', () => {
    savePlanProgress(startProgress())
    render(<PlansView t={t} />)
    fireEvent.click(screen.getByText(t.planCancel))
    // Plan list heading should appear
    expect(screen.getByText(t.readingPlansHeading)).toBeDefined()
  })
})
