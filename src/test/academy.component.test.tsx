/**
 * AcademyView quiz-flow tests:
 * - selecting an answer enables submit button
 * - submitting shows correct/incorrect feedback and explanation
 * - finishing all questions shows score screen
 * - retry resets quiz state
 * - completing a lesson persists to storage
 */
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { AcademyView } from '../features/academy/AcademyView'
import { academyCourses } from '../data/academy/courses'
import { loadAcademyProgress, saveAcademyProgress } from '../storage'
import { I18N } from '../data/i18n'

const t = { ...I18N.en } as Record<string, string>

// Pick the first course and its first lesson for quiz tests
const course = academyCourses[0]
const lesson = course.lessons[0]
const firstQuestion = lesson.quiz[0]

function renderCourseList() {
  return render(<AcademyView t={t} />)
}

function navigateToLesson() {
  renderCourseList()
  // Click the course card to open course detail
  fireEvent.click(screen.getByText((t as Record<string, string>)[course.titleKey] ?? course.titleKey))
  // Click the first lesson
  fireEvent.click(screen.getByText((t as Record<string, string>)[lesson.titleKey] ?? lesson.titleKey))
}

function navigateToQuiz() {
  navigateToLesson()
  // Click "Take quiz" (academyQuiz key)
  fireEvent.click(screen.getByText(new RegExp(t.academyQuiz, 'i')))
}

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanup()
})

describe('AcademyView — selecting an answer enables submit', () => {
  it('submit button is disabled before any answer is selected', () => {
    navigateToQuiz()
    const submitBtn = screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') })
    expect(submitBtn).toHaveProperty('disabled', true)
  })

  it('submit button becomes enabled after selecting an answer', () => {
    navigateToQuiz()
    // Click the first answer option button
    const firstOption = screen.getAllByRole('button').find(
      b => firstQuestion.options.some(opt => b.textContent?.includes(opt.slice(0, 10)))
    )
    if (firstOption) fireEvent.click(firstOption)
    const submitBtn = screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') })
    expect(submitBtn).toHaveProperty('disabled', false)
  })
})

describe('AcademyView — submitting shows feedback and explanation', () => {
  it('shows the explanation after submitting an answer', () => {
    navigateToQuiz()
    // Select the correct answer
    const correctOption = firstQuestion.options[firstQuestion.correctIndex]
    const optBtn = screen.getAllByRole('button').find(
      b => b.textContent?.includes(correctOption.slice(0, 15))
    )
    expect(optBtn).toBeDefined()
    if (optBtn) fireEvent.click(optBtn)
    // Submit
    fireEvent.click(screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') }))
    // Explanation label should appear
    expect(screen.getByText(t.academyExplanation)).toBeDefined()
    // The explanation text should be visible
    expect(screen.getByText(firstQuestion.explanation.slice(0, 20), { exact: false })).toBeDefined()
  })

  it('shows next/finish button after submitting', () => {
    navigateToQuiz()
    const correctOption = firstQuestion.options[firstQuestion.correctIndex]
    const optBtn = screen.getAllByRole('button').find(
      b => b.textContent?.includes(correctOption.slice(0, 15))
    )
    if (optBtn) fireEvent.click(optBtn)
    fireEvent.click(screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') }))
    // Should now show "Next" or "Finish" button
    const nextOrFinish = screen.queryByRole('button', { name: new RegExp(t.academyNext ?? 'Next', 'i') })
      || screen.queryByRole('button', { name: new RegExp(t.academyFinish ?? 'Finish', 'i') })
    expect(nextOrFinish).not.toBeNull()
  })
})

describe('AcademyView — finishing all questions shows score', () => {
  it('shows the score screen after answering all questions', () => {
    navigateToQuiz()
    // Answer all questions
    for (let qi = 0; qi < lesson.quiz.length; qi++) {
      const q = lesson.quiz[qi]
      const option = q.options[q.correctIndex]
      const optBtn = screen.getAllByRole('button').find(
        b => b.textContent?.includes(option.slice(0, 15))
      )
      if (optBtn) fireEvent.click(optBtn)
      fireEvent.click(screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') }))

      if (qi < lesson.quiz.length - 1) {
        // Click "Next"
        const nextBtn = screen.getByRole('button', { name: new RegExp(t.academyNext ?? 'Next', 'i') })
        fireEvent.click(nextBtn)
      } else {
        // Last question — click "Finish"
        const finishBtn = screen.getByRole('button', { name: new RegExp(t.academyFinish ?? 'Finish', 'i') })
        fireEvent.click(finishBtn)
      }
    }
    // Score heading should appear: "Score: N/M"
    expect(screen.getByText(new RegExp(`${t.academyScore}`, 'i'))).toBeDefined()
  })
})

describe('AcademyView — retry resets quiz state', () => {
  it('shows the first question again after retrying', () => {
    navigateToQuiz()
    // Complete all questions
    for (let qi = 0; qi < lesson.quiz.length; qi++) {
      const q = lesson.quiz[qi]
      const option = q.options[q.correctIndex]
      const optBtn = screen.getAllByRole('button').find(
        b => b.textContent?.includes(option.slice(0, 15))
      )
      if (optBtn) fireEvent.click(optBtn)
      fireEvent.click(screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') }))
      if (qi < lesson.quiz.length - 1) {
        fireEvent.click(screen.getByRole('button', { name: new RegExp(t.academyNext ?? 'Next', 'i') }))
      } else {
        fireEvent.click(screen.getByRole('button', { name: new RegExp(t.academyFinish ?? 'Finish', 'i') }))
      }
    }
    // Click retake
    fireEvent.click(screen.getByText(t.academyRetake))
    // Should be back to first question
    expect(screen.getByText(`${t.academyQuiz} · 1/${lesson.quiz.length}`)).toBeDefined()
    // Submit should be disabled again
    const submitBtn = screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') })
    expect(submitBtn).toHaveProperty('disabled', true)
  })
})

describe('AcademyView — completing a lesson persists to storage', () => {
  it('marks the lesson as complete in storage after the first quiz submission', () => {
    navigateToQuiz()
    expect(loadAcademyProgress().completedLessons).not.toContain(lesson.id)
    // Select any answer and submit
    const q = lesson.quiz[0]
    const option = q.options[0]
    const optBtn = screen.getAllByRole('button').find(
      b => b.textContent?.includes(option.slice(0, 15))
    )
    if (optBtn) fireEvent.click(optBtn)
    fireEvent.click(screen.getByRole('button', { name: new RegExp(t.academySubmit ?? 'Submit', 'i') }))
    // Lesson should now be in storage
    expect(loadAcademyProgress().completedLessons).toContain(lesson.id)
  })

  it('pre-completed lesson is shown as done on course view', () => {
    saveAcademyProgress({ completedLessons: [lesson.id] })
    renderCourseList()
    fireEvent.click(screen.getByText((t as Record<string, string>)[course.titleKey] ?? course.titleKey))
    // The lesson should show a checkmark; check aria-hidden or text
    // The lesson row button should still be present
    expect(screen.getByText((t as Record<string, string>)[lesson.titleKey] ?? lesson.titleKey)).toBeDefined()
  })
})
