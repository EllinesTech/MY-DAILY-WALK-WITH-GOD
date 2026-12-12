import type { PlanSchedule, PlanDay } from './types'

// ─── 7-day: Start with Jesus ────────────────────────────────────────────────
const sevenDay: PlanDay[] = [
  { day: 1, readings: [{ book: 'Mark', chapter: 1 }] },
  { day: 2, readings: [{ book: 'Mark', chapter: 2 }] },
  { day: 3, readings: [{ book: 'Mark', chapter: 3 }] },
  { day: 4, readings: [{ book: 'Mark', chapter: 4 }] },
  { day: 5, readings: [{ book: 'Mark', chapter: 5 }] },
  { day: 6, readings: [{ book: 'Mark', chapter: 6 }] },
  { day: 7, readings: [{ book: 'Mark', chapter: 7 }, { book: 'John', chapter: 1 }] },
]

// ─── 30-day: Psalms & Proverbs ─────────────────────────────────────────────
const thirtyDay: PlanDay[] = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  readings: [
    { book: 'Psalms', chapter: i + 1 },
    { book: 'Proverbs', chapter: i + 1 },
  ],
}))

// ─── 90-day: The Life of Christ ────────────────────────────────────────────
function buildLifeOfChrist(): PlanDay[] {
  const sequence: { book: string; chapters: number }[] = [
    { book: 'Matthew', chapters: 28 },
    { book: 'Mark',    chapters: 16 },
    { book: 'Luke',    chapters: 24 },
    { book: 'John',    chapters: 21 },
  ]
  const days: PlanDay[] = []
  let day = 1
  for (const { book, chapters } of sequence) {
    for (let ch = 1; ch <= chapters; ch++) {
      days.push({ day, readings: [{ book, chapter: ch }] })
      day++
    }
  }
  // 89 entries so far — day 90 recap
  days.push({ day: 90, readings: [{ book: 'John', chapter: 21 }] })
  return days
}

// ─── 365-day: Bible in a Year (M'Cheyne-style) ─────────────────────────────
// Two readings per day: one OT, one NT, cycling through the whole Bible.
// Months 1-12, allocated roughly by chapter count.
function buildBibleInAYear(): PlanDay[] {
  // All readings in order: each entry is a [book, chapter] pair
  // OT books first, then NT books — interleaved as two parallel streams
  // We produce a flat list of 365 reading pairs

  const ot: [string, number][] = []
  const nt: [string, number][] = []

  function addOT(book: string, chapters: number) {
    for (let c = 1; c <= chapters; c++) ot.push([book, c])
  }
  function addNT(book: string, chapters: number) {
    for (let c = 1; c <= chapters; c++) nt.push([book, c])
  }

  // Old Testament (929 chapters total)
  addOT('Genesis', 50)
  addOT('Exodus', 40)
  addOT('Leviticus', 27)
  addOT('Numbers', 36)
  addOT('Deuteronomy', 34)
  addOT('Joshua', 24)
  addOT('Judges', 21)
  addOT('Ruth', 4)
  addOT('1 Samuel', 31)
  addOT('2 Samuel', 24)
  addOT('1 Kings', 22)
  addOT('2 Kings', 25)
  addOT('1 Chronicles', 29)
  addOT('2 Chronicles', 36)
  addOT('Ezra', 10)
  addOT('Nehemiah', 13)
  addOT('Esther', 10)
  addOT('Job', 42)
  addOT('Psalms', 150)
  addOT('Proverbs', 31)
  addOT('Ecclesiastes', 12)
  addOT('Song of Solomon', 8)
  addOT('Isaiah', 66)
  addOT('Jeremiah', 52)
  addOT('Lamentations', 5)
  addOT('Ezekiel', 48)
  addOT('Daniel', 12)
  addOT('Hosea', 14)
  addOT('Joel', 3)
  addOT('Amos', 9)
  addOT('Obadiah', 1)
  addOT('Jonah', 4)
  addOT('Micah', 7)
  addOT('Nahum', 3)
  addOT('Habakkuk', 3)
  addOT('Zephaniah', 3)
  addOT('Haggai', 2)
  addOT('Zechariah', 14)
  addOT('Malachi', 4)

  // New Testament (260 chapters total)
  addNT('Matthew', 28)
  addNT('Mark', 16)
  addNT('Luke', 24)
  addNT('John', 21)
  addNT('Acts', 28)
  addNT('Romans', 16)
  addNT('1 Corinthians', 16)
  addNT('2 Corinthians', 13)
  addNT('Galatians', 6)
  addNT('Ephesians', 6)
  addNT('Philippians', 4)
  addNT('Colossians', 4)
  addNT('1 Thessalonians', 5)
  addNT('2 Thessalonians', 3)
  addNT('1 Timothy', 6)
  addNT('2 Timothy', 4)
  addNT('Titus', 3)
  addNT('Philemon', 1)
  addNT('Hebrews', 13)
  addNT('James', 5)
  addNT('1 Peter', 5)
  addNT('2 Peter', 3)
  addNT('1 John', 5)
  addNT('2 John', 1)
  addNT('3 John', 1)
  addNT('Jude', 1)
  addNT('Revelation', 22)

  // Distribute across 365 days: each day gets ~2.5 OT + ~0.7 NT chapters.
  // We interleave by giving each day one pair (OT + NT), cycling NT twice.
  // Simple approach: 365 days, 929 OT chapters, 260 NT chapters.
  // We'll assign each day a fixed number of readings keeping total = 365 days.
  //
  // Strategy: OT cycles once (929 chapters), NT cycles ~1.4 times.
  // We read OT in 365 chunks and NT in a cycle (260 chapters, padded to 365).
  // Each day: read the next OT chapter(s) + next NT chapter(s) so we
  // cover OT fully in 365 days (avg 2.54 ch/day) and NT once + ~40% again.
  //
  // Simpler for user experience: 2 OT + 1 NT per day, some days 2 NT.
  // Total: 365 days × (OT avg 2.54 + NT avg 0.71) works fine.
  // We'll keep it to max 2 readings per day for readability.
  //
  // Final approach: assign OT chapters first (929/365 ≈ 2.54 per day),
  // then NT chapters in parallel (260/365 ≈ 0.71 per day).
  // Each day: floor(cumulative OT) - floor(prev cumulative OT) OT chapters
  //           floor(cumulative NT) - floor(prev cumulative NT) NT chapters
  // This guarantees exactly 365 days covering all OT and NT.

  const days: PlanDay[] = []
  let otIdx = 0
  let ntIdx = 0
  let ntComplete = false

  for (let day = 1; day <= 365; day++) {
    const otTarget = Math.round((day * ot.length) / 365)
    const ntTarget = Math.round((day * nt.length) / 365)
    const readings: { book: string; chapter: number }[] = []

    while (otIdx < otTarget && otIdx < ot.length) {
      readings.push({ book: ot[otIdx][0], chapter: ot[otIdx][1] })
      otIdx++
    }
    while (ntIdx < ntTarget && ntIdx < nt.length) {
      readings.push({ book: nt[ntIdx][0], chapter: nt[ntIdx][1] })
      ntIdx++
    }
    // Ensure no empty days (shouldn't happen but guard anyway)
    if (readings.length === 0 && !ntComplete) {
      ntComplete = true
      readings.push({ book: 'John', chapter: 1 })
    }
    days.push({ day, readings })
  }

  return days
}

export const readingPlanSchedules: PlanSchedule[] = [
  {
    id: 'plan-7day',
    titleKey: 'plan7Title',
    descKey: 'plan7Desc',
    durationDays: 7,
    days: sevenDay,
  },
  {
    id: 'plan-30day',
    titleKey: 'plan30Title',
    descKey: 'plan30Desc',
    durationDays: 30,
    days: thirtyDay,
  },
  {
    id: 'plan-90day',
    titleKey: 'plan90Title',
    descKey: 'plan90Desc',
    durationDays: 90,
    days: buildLifeOfChrist(),
  },
  {
    id: 'plan-365day',
    titleKey: 'plan365Title',
    descKey: 'plan365Desc',
    durationDays: 365,
    days: buildBibleInAYear(),
  },
]
