export interface PlanDay {
  day: number
  readings: { book: string; chapter: number }[]
}

export interface PlanSchedule {
  id: string
  titleKey: string
  descKey: string
  durationDays: number
  days: PlanDay[]
}
