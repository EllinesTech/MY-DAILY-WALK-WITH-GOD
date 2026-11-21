export type SectionId = 'home' | 'bible' | 'devotion' | 'hymns' | 'prayers' | 'journal' | 'plans' | 'academy' | 'bookmarks' | 'settings'

export const sections: { id: SectionId; label: string; group: string }[] = [
  { id: 'home', label: 'Home', group: 'TODAY' },
  { id: 'devotion', label: 'Daily devotion', group: 'TODAY' },
  { id: 'bible', label: 'Holy Bible', group: 'GROW IN THE WORD' },
  { id: 'plans', label: 'Reading plans', group: 'GROW IN THE WORD' },
  { id: 'hymns', label: 'Hymns & worship', group: 'WORSHIP & PRAYER' },
  { id: 'prayers', label: 'Prayer centre', group: 'WORSHIP & PRAYER' },
  { id: 'journal', label: 'My journal', group: 'MY WALK' },
  { id: 'bookmarks', label: 'Bookmarks & notes', group: 'MY WALK' },
  { id: 'academy', label: 'Bible Academy', group: 'MY WALK' },
  { id: 'settings', label: 'Settings', group: 'MY WALK' }
]

export const devotion = {
  dateLabel: 'TODAY\'S WALK',
  title: 'Walk with God, one day at a time',
  reference: 'Proverbs 3:5–6',
  passage: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
  reflection: 'Faith grows as we learn to trust God in ordinary moments. You do not need to understand every step before taking the next right one. Bring your plans, worries and decisions to God today.',
  question: 'What is one thing I can place in God\'s hands today?',
  prayer: 'Father, help me trust You with my whole heart today. Guide my choices, give me wisdom, and teach me to walk in Your ways. Amen.',
  edition: '2026',
  editionLabel: 'Foundation Edition'
}

export const sampleHymns = [
  { title: 'Amazing Grace', author: 'John Newton', note: 'A public-domain hymn about the grace of God.' },
  { title: 'Holy, Holy, Holy', author: 'Reginald Heber', note: 'A hymn of praise to the holiness of God.' },
  { title: 'When I Survey the Wondrous Cross', author: 'Isaac Watts', note: 'A reflection on the love shown through Jesus.' }
]

export const prayerTopics = [
  'Thanksgiving', 'Guidance and wisdom', 'Family and friends', 'Forgiveness', 'Healing and comfort',
  'Work and provision', 'Fear and difficult times', 'Peace before sleep', 'Praying for others'
]

export const books: { name: string; testament: string; chapters: number }[] = [
  // Old Testament — 39 books
  { name: 'Genesis', testament: 'Old Testament', chapters: 50 },
  { name: 'Exodus', testament: 'Old Testament', chapters: 40 },
  { name: 'Leviticus', testament: 'Old Testament', chapters: 27 },
  { name: 'Numbers', testament: 'Old Testament', chapters: 36 },
  { name: 'Deuteronomy', testament: 'Old Testament', chapters: 34 },
  { name: 'Joshua', testament: 'Old Testament', chapters: 24 },
  { name: 'Judges', testament: 'Old Testament', chapters: 21 },
  { name: 'Ruth', testament: 'Old Testament', chapters: 4 },
  { name: '1 Samuel', testament: 'Old Testament', chapters: 31 },
  { name: '2 Samuel', testament: 'Old Testament', chapters: 24 },
  { name: '1 Kings', testament: 'Old Testament', chapters: 22 },
  { name: '2 Kings', testament: 'Old Testament', chapters: 25 },
  { name: '1 Chronicles', testament: 'Old Testament', chapters: 29 },
  { name: '2 Chronicles', testament: 'Old Testament', chapters: 36 },
  { name: 'Ezra', testament: 'Old Testament', chapters: 10 },
  { name: 'Nehemiah', testament: 'Old Testament', chapters: 13 },
  { name: 'Esther', testament: 'Old Testament', chapters: 10 },
  { name: 'Job', testament: 'Old Testament', chapters: 42 },
  { name: 'Psalms', testament: 'Old Testament', chapters: 150 },
  { name: 'Proverbs', testament: 'Old Testament', chapters: 31 },
  { name: 'Ecclesiastes', testament: 'Old Testament', chapters: 12 },
  { name: 'Song of Solomon', testament: 'Old Testament', chapters: 8 },
  { name: 'Isaiah', testament: 'Old Testament', chapters: 66 },
  { name: 'Jeremiah', testament: 'Old Testament', chapters: 52 },
  { name: 'Lamentations', testament: 'Old Testament', chapters: 5 },
  { name: 'Ezekiel', testament: 'Old Testament', chapters: 48 },
  { name: 'Daniel', testament: 'Old Testament', chapters: 12 },
  { name: 'Hosea', testament: 'Old Testament', chapters: 14 },
  { name: 'Joel', testament: 'Old Testament', chapters: 3 },
  { name: 'Amos', testament: 'Old Testament', chapters: 9 },
  { name: 'Obadiah', testament: 'Old Testament', chapters: 1 },
  { name: 'Jonah', testament: 'Old Testament', chapters: 4 },
  { name: 'Micah', testament: 'Old Testament', chapters: 7 },
  { name: 'Nahum', testament: 'Old Testament', chapters: 3 },
  { name: 'Habakkuk', testament: 'Old Testament', chapters: 3 },
  { name: 'Zephaniah', testament: 'Old Testament', chapters: 3 },
  { name: 'Haggai', testament: 'Old Testament', chapters: 2 },
  { name: 'Zechariah', testament: 'Old Testament', chapters: 14 },
  { name: 'Malachi', testament: 'Old Testament', chapters: 4 },
  // New Testament — 27 books
  { name: 'Matthew', testament: 'New Testament', chapters: 28 },
  { name: 'Mark', testament: 'New Testament', chapters: 16 },
  { name: 'Luke', testament: 'New Testament', chapters: 24 },
  { name: 'John', testament: 'New Testament', chapters: 21 },
  { name: 'Acts', testament: 'New Testament', chapters: 28 },
  { name: 'Romans', testament: 'New Testament', chapters: 16 },
  { name: '1 Corinthians', testament: 'New Testament', chapters: 16 },
  { name: '2 Corinthians', testament: 'New Testament', chapters: 13 },
  { name: 'Galatians', testament: 'New Testament', chapters: 6 },
  { name: 'Ephesians', testament: 'New Testament', chapters: 6 },
  { name: 'Philippians', testament: 'New Testament', chapters: 4 },
  { name: 'Colossians', testament: 'New Testament', chapters: 4 },
  { name: '1 Thessalonians', testament: 'New Testament', chapters: 5 },
  { name: '2 Thessalonians', testament: 'New Testament', chapters: 3 },
  { name: '1 Timothy', testament: 'New Testament', chapters: 6 },
  { name: '2 Timothy', testament: 'New Testament', chapters: 4 },
  { name: 'Titus', testament: 'New Testament', chapters: 3 },
  { name: 'Philemon', testament: 'New Testament', chapters: 1 },
  { name: 'Hebrews', testament: 'New Testament', chapters: 13 },
  { name: 'James', testament: 'New Testament', chapters: 5 },
  { name: '1 Peter', testament: 'New Testament', chapters: 5 },
  { name: '2 Peter', testament: 'New Testament', chapters: 3 },
  { name: '1 John', testament: 'New Testament', chapters: 5 },
  { name: '2 John', testament: 'New Testament', chapters: 1 },
  { name: '3 John', testament: 'New Testament', chapters: 1 },
  { name: 'Jude', testament: 'New Testament', chapters: 1 },
  { name: 'Revelation', testament: 'New Testament', chapters: 22 },
]

