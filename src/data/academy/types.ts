export interface QuizQuestion {
  question: string
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  explanation: string
}

export interface AcademyLesson {
  id: string
  titleKey: string
  scriptureRef: string
  content: string[]  // paragraphs
  quiz: QuizQuestion[]
}

export interface AcademyCourse {
  id: string
  titleKey: string
  descKey: string
  lessons: AcademyLesson[]
}
