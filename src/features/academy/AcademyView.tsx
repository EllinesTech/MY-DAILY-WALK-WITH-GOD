import { useState } from 'react'
import { CheckCircle, Circle, ChevronLeft, BookOpen } from 'lucide-react'
import { academyCourses } from '../../data/academy/courses'
import type { AcademyCourse, AcademyLesson } from '../../data/academy/types'

// ─── localStorage helpers ────────────────────────────────────────────────────

interface AcademyProgress {
  completedLessons: string[]  // lesson ids
}

const STORAGE_KEY = 'daily-walk-academy-progress'

function loadAcademyProgress(): AcademyProgress {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{"completedLessons":[]}') as AcademyProgress
  } catch {
    return { completedLessons: [] }
  }
}

function saveAcademyProgress(p: AcademyProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
}

// ─── Quiz state types ─────────────────────────────────────────────────────────

interface QuizState {
  questionIndex: number
  answers: (number | null)[]
  submitted: boolean[]
  finished: boolean
}

function initQuiz(numQuestions: number): QuizState {
  return {
    questionIndex: 0,
    answers: Array(numQuestions).fill(null),
    submitted: Array(numQuestions).fill(false),
    finished: false,
  }
}

// ─── Component ───────────────────────────────────────────────────────────────

type Screen =
  | { view: 'courses' }
  | { view: 'course'; course: AcademyCourse }
  | { view: 'lesson'; course: AcademyCourse; lesson: AcademyLesson; mode: 'content' | 'quiz' }

interface Props {
  t: Record<string, string>
}

export function AcademyView({ t }: Props) {
  const [screen, setScreen] = useState<Screen>({ view: 'courses' })
  const [progress, setProgress] = useState<AcademyProgress>(loadAcademyProgress)
  const [quiz, setQuiz] = useState<QuizState | null>(null)

  function markLessonComplete(lessonId: string) {
    const updated: AcademyProgress = {
      completedLessons: [...new Set([...progress.completedLessons, lessonId])],
    }
    saveAcademyProgress(updated)
    setProgress(updated)
  }

  function courseProgress(course: AcademyCourse): number {
    return course.lessons.filter(l => progress.completedLessons.includes(l.id)).length
  }

  // ─── Course list ──────────────────────────────────────────────────────────
  if (screen.view === 'courses') {
    return (
      <div className="page">
        <p className="eyebrow">{t.eyebrowAcademy}</p>
        <h1>{t.academyHeading}</h1>
        <p className="subtext">{t.academyCourses}</p>
        <div className="feature-grid" style={{ marginTop: '24px' }}>
          {academyCourses.map(course => {
            const done = courseProgress(course)
            const total = course.lessons.length
            const pct = Math.round((done / total) * 100)
            const allDone = done === total
            return (
              <div
                key={course.id}
                className="panel"
                style={{ display: 'flex', flexDirection: 'column', gap: '10px', cursor: 'pointer' }}
                onClick={() => setScreen({ view: 'course', course })}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && setScreen({ view: 'course', course })}
              >
                {allDone && (
                  <span style={{ color: 'var(--gold)', fontSize: '11px', fontWeight: 700 }}>
                    ✓ {t.academyComplete}
                  </span>
                )}
                <h3 style={{ margin: '0', fontFamily: 'Playfair Display' }}>
                  {t[course.titleKey] ?? course.titleKey}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
                  {t[course.descKey] ?? course.descKey}
                </p>
                <div className="plan-progress-label" style={{ marginTop: 'auto' }}>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
                    {t.academyProgress.replace('{done}', String(done)).replace('{total}', String(total))}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>{pct}%</span>
                </div>
                <div className="progress-track">
                  <span style={{ width: `${pct}%` }} />
                </div>
                <button className="primary-button" style={{ alignSelf: 'flex-start' }}>
                  {done > 0 && done < total ? t.academyContinue : t.academyStartCourse}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // ─── Course detail ────────────────────────────────────────────────────────
  if (screen.view === 'course') {
    const { course } = screen
    return (
      <div className="page narrow">
        <button
          className="back-button"
          onClick={() => setScreen({ view: 'courses' })}
        >
          <ChevronLeft size={14} /> {t.academyBackToCourses}
        </button>
        <p className="eyebrow">{t.eyebrowAcademy}</p>
        <h1>{t[course.titleKey] ?? course.titleKey}</h1>
        <p className="subtext">{t[course.descKey] ?? course.descKey}</p>

        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {course.lessons.map((lesson, idx) => {
            const done = progress.completedLessons.includes(lesson.id)
            return (
              <button
                key={lesson.id}
                className="panel"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: '1px solid var(--line)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  width: '100%',
                }}
                onClick={() => {
                  setQuiz(null)
                  setScreen({ view: 'lesson', course, lesson, mode: 'content' })
                }}
              >
                <span style={{ color: done ? 'var(--gold)' : 'var(--muted)', flexShrink: 0 }}>
                  {done ? <CheckCircle size={22} /> : <Circle size={22} />}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '3px' }}>
                    {t.academyLesson} {idx + 1}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>
                    {t[lesson.titleKey] ?? lesson.titleKey}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '3px' }}>
                    <BookOpen size={11} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                    {lesson.scriptureRef}
                  </div>
                </div>
                {done && (
                  <span style={{ fontSize: '11px', color: 'var(--gold)', fontWeight: 700, flexShrink: 0 }}>
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // ─── Lesson viewer ────────────────────────────────────────────────────────
  if (screen.view === 'lesson') {
    const { course, lesson, mode } = screen
    const lessonIdx = course.lessons.findIndex(l => l.id === lesson.id)
    const nextLesson = course.lessons[lessonIdx + 1] ?? null
    const isComplete = progress.completedLessons.includes(lesson.id)

    function goBackToCourse() {
      setQuiz(null)
      setScreen({ view: 'course', course })
    }

    // ── Content mode ──────────────────────────────────────────────────────
    if (mode === 'content') {
      return (
        <div className="page narrow">
          <button className="back-button" onClick={goBackToCourse}>
            <ChevronLeft size={14} /> {t[course.titleKey] ?? course.titleKey}
          </button>
          <p className="eyebrow">
            {t.academyLesson} {lessonIdx + 1} · {t.eyebrowAcademy}
          </p>
          <h1>{t[lesson.titleKey] ?? lesson.titleKey}</h1>
          <p style={{ fontSize: '12px', color: 'var(--gold)', margin: '4px 0 20px' }}>
            <BookOpen size={13} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
            {lesson.scriptureRef}
          </p>

          <div className="reading-panel panel">
            {lesson.content.map((para, i) => (
              <p key={i} style={{ fontSize: '15px', lineHeight: 1.85, marginBottom: '18px', color: 'var(--text)' }}>
                {para}
              </p>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '24px', flexWrap: 'wrap' }}>
            <button
              className="primary-button"
              onClick={() => {
                setQuiz(initQuiz(lesson.quiz.length))
                setScreen({ view: 'lesson', course, lesson, mode: 'quiz' })
              }}
            >
              {t.academyQuiz} →
            </button>
            {isComplete && nextLesson && (
              <button
                className="secondary-button"
                onClick={() => {
                  setQuiz(null)
                  setScreen({ view: 'lesson', course, lesson: nextLesson, mode: 'content' })
                }}
              >
                {t.academyNextLesson}
              </button>
            )}
          </div>
        </div>
      )
    }

    // ── Quiz mode ─────────────────────────────────────────────────────────
    if (mode === 'quiz' && quiz) {
      const { questionIndex, answers, submitted, finished } = quiz
      const q = lesson.quiz[questionIndex]

      if (finished) {
        const score = answers.filter((a, i) => a === lesson.quiz[i].correctIndex).length
        const total = lesson.quiz.length
        return (
          <div className="page narrow">
            <button className="back-button" onClick={goBackToCourse}>
              <ChevronLeft size={14} /> {t[course.titleKey] ?? course.titleKey}
            </button>
            <div className="panel" style={{ textAlign: 'center', padding: '40px 24px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>
                {score === total ? '🎉' : score >= total / 2 ? '👍' : '📖'}
              </div>
              <h2 style={{ fontFamily: 'Playfair Display', margin: '0 0 8px' }}>
                {t.academyScore}: {score}/{total}
              </h2>
              <p className="subtext" style={{ marginTop: 0 }}>
                {score === total
                  ? t.academyComplete
                  : `${score} ${t.academyCorrect} / ${total - score} ${t.academyIncorrect}`}
              </p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
                <button
                  className="secondary-button"
                  onClick={() => {
                    setQuiz(initQuiz(lesson.quiz.length))
                  }}
                >
                  {t.academyRetake}
                </button>
                {nextLesson ? (
                  <button
                    className="primary-button"
                    onClick={() => {
                      setQuiz(null)
                      setScreen({ view: 'lesson', course, lesson: nextLesson, mode: 'content' })
                    }}
                  >
                    {t.academyNextLesson}
                  </button>
                ) : (
                  <button className="primary-button" onClick={goBackToCourse}>
                    {t.academyBackToCourses}
                  </button>
                )}
              </div>
            </div>
          </div>
        )
      }

      const selectedAnswer = answers[questionIndex]
      const isSubmitted = submitted[questionIndex]

      function selectAnswer(idx: number) {
        if (isSubmitted) return
        setQuiz(prev => {
          if (!prev) return prev
          const newAnswers = [...prev.answers]
          newAnswers[questionIndex] = idx
          return { ...prev, answers: newAnswers }
        })
      }

      function submitAnswer() {
        if (selectedAnswer === null) return
        const newSubmitted = [...submitted]
        newSubmitted[questionIndex] = true
        setQuiz(prev => prev ? { ...prev, submitted: newSubmitted } : prev)

        // Mark lesson complete when quiz is submitted (regardless of score)
        if (!isComplete) {
          markLessonComplete(lesson.id)
        }
      }

      function nextQuestion() {
        if (questionIndex + 1 >= lesson.quiz.length) {
          setQuiz(prev => prev ? { ...prev, finished: true } : prev)
        } else {
          setQuiz(prev => prev ? { ...prev, questionIndex: prev.questionIndex + 1 } : prev)
        }
      }

      const optionLabels = ['A', 'B', 'C', 'D']

      return (
        <div className="page narrow">
          <button className="back-button" onClick={() => setScreen({ view: 'lesson', course, lesson, mode: 'content' })}>
            <ChevronLeft size={14} /> {t[lesson.titleKey] ?? lesson.titleKey}
          </button>
          <p className="eyebrow">{t.academyQuiz} · {questionIndex + 1}/{lesson.quiz.length}</p>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '20px', margin: '8px 0 20px', lineHeight: 1.4 }}>
            {q.question}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {q.options.map((option, idx) => {
              let bg = 'var(--panel)'
              let border = '1px solid var(--line)'
              let color = 'var(--text)'
              if (isSubmitted) {
                if (idx === q.correctIndex) {
                  bg = 'rgba(120,180,120,0.15)'
                  border = '1px solid #78b478'
                  color = '#78b478'
                } else if (idx === selectedAnswer) {
                  bg = 'rgba(200,100,100,0.15)'
                  border = '1px solid #c86464'
                  color = '#c86464'
                }
              } else if (idx === selectedAnswer) {
                border = '1px solid var(--gold)'
              }

              return (
                <button
                  key={idx}
                  style={{
                    background: bg,
                    border,
                    borderRadius: '8px',
                    padding: '14px 16px',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    color,
                    cursor: isSubmitted ? 'default' : 'pointer',
                    transition: 'border-color 0.15s ease',
                  }}
                  onClick={() => selectAnswer(idx)}
                  disabled={isSubmitted}
                >
                  <span style={{ fontWeight: 700, fontSize: '13px', flexShrink: 0, opacity: 0.7 }}>
                    {optionLabels[idx]}
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: 1.5 }}>{option}</span>
                </button>
              )
            })}
          </div>

          {isSubmitted && (
            <div
              className="question-box"
              style={{ marginTop: '20px' }}
            >
              <b>{t.academyExplanation}</b>
              <p style={{ margin: '8px 0 0', fontSize: '14px', lineHeight: 1.7, fontStyle: 'normal' }}>
                {q.explanation}
              </p>
            </div>
          )}

          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            {!isSubmitted ? (
              <button
                className="primary-button"
                disabled={selectedAnswer === null}
                onClick={submitAnswer}
                style={{ opacity: selectedAnswer === null ? 0.5 : 1 }}
              >
                {t.academyCorrect}?
              </button>
            ) : (
              <button className="primary-button" onClick={nextQuestion}>
                {questionIndex + 1 < lesson.quiz.length ? `${t.academyLesson} →` : t.academyScore}
              </button>
            )}
          </div>
        </div>
      )
    }
  }

  return null
}
