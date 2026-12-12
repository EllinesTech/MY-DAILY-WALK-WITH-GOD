import { describe, it, expect } from 'vitest'
import { academyCourses } from '../data/academy/courses'
import { I18N } from '../data/i18n'

describe('academy courses', () => {
  it('has exactly 3 courses with unique ids', () => {
    expect(academyCourses).toHaveLength(3)
    const ids = academyCourses.map(c => c.id)
    expect(new Set(ids).size).toBe(3)
  })

  it('every course has at least 3 lessons', () => {
    for (const course of academyCourses) {
      expect(course.lessons.length, course.id).toBeGreaterThanOrEqual(3)
    }
  })

  it('lesson ids are unique across the whole academy', () => {
    const ids = academyCourses.flatMap(c => c.lessons.map(l => l.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every lesson has a non-empty scripture reference and non-empty content paragraphs', () => {
    for (const course of academyCourses) {
      for (const lesson of course.lessons) {
        expect(lesson.scriptureRef.trim().length, lesson.id).toBeGreaterThan(0)
        expect(lesson.content.length, lesson.id).toBeGreaterThan(0)
        for (const paragraph of lesson.content) {
          expect(paragraph.trim().length, lesson.id).toBeGreaterThan(0)
        }
      }
    }
  })

  it('every lesson has a quiz with at least 3 well-formed questions', () => {
    for (const course of academyCourses) {
      for (const lesson of course.lessons) {
        expect(lesson.quiz.length, lesson.id).toBeGreaterThanOrEqual(3)
        for (const question of lesson.quiz) {
          const label = `${lesson.id}: ${question.question}`
          expect(question.question.trim().length, label).toBeGreaterThan(0)
          expect(question.options.length, label).toBe(4)
          for (const option of question.options) {
            expect(option.trim().length, label).toBeGreaterThan(0)
          }
          expect(Number.isInteger(question.correctIndex), label).toBe(true)
          expect(question.correctIndex, label).toBeGreaterThanOrEqual(0)
          expect(question.correctIndex, label).toBeLessThanOrEqual(3)
          expect(question.options[question.correctIndex].trim().length, label).toBeGreaterThan(0)
          expect(question.explanation.trim().length, label).toBeGreaterThan(0)
        }
      }
    }
  })

  it('every course and lesson title/desc key exists in both EN and SW translations', () => {
    for (const course of academyCourses) {
      for (const lang of ['en', 'sw'] as const) {
        expect(I18N[lang][course.titleKey as keyof typeof I18N[typeof lang]], `${course.id} ${lang} titleKey`).toBeTruthy()
        expect(I18N[lang][course.descKey as keyof typeof I18N[typeof lang]], `${course.id} ${lang} descKey`).toBeTruthy()
        for (const lesson of course.lessons) {
          expect(I18N[lang][lesson.titleKey as keyof typeof I18N[typeof lang]], `${lesson.id} ${lang} titleKey`).toBeTruthy()
        }
      }
    }
  })
})
