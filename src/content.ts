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

// Small hard-coded KJV sample verses keyed to book–chapter for use in the reading frame.
// These are genuine KJV public-domain verses; they are NOT full chapter texts.
export type VerseKey = string  // e.g. "Genesis-1"
export const sampleVerses: Record<VerseKey, Array<{ verse: number; text: string }>> = {
  'Genesis-1': [
    { verse: 1, text: 'In the beginning God created the heaven and the earth.' },
    { verse: 2, text: 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.' },
    { verse: 3, text: 'And God said, Let there be light: and there was light.' },
    { verse: 26, text: 'And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth.' }
  ],
  'Genesis-50': [
    { verse: 20, text: 'But as for you, ye thought evil against me; but God meant it unto good, to bring to pass, as it is this day, to save much people alive.' },
    { verse: 21, text: 'Now therefore fear ye not: I will nourish you, and your little ones. And he comforted them, and spake kindly unto them.' }
  ],
  'Psalms-1': [
    { verse: 1, text: 'Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.' },
    { verse: 2, text: 'But his delight is in the law of the LORD; and in his law doth he meditate day and night.' },
    { verse: 3, text: 'And he shall be like a tree planted by the rivers of water, that bringeth forth his fruit in his season; his leaf also shall not wither; and whatsoever he doeth shall prosper.' }
  ],
  'Psalms-23': [
    { verse: 1, text: 'The LORD is my shepherd; I shall not want.' },
    { verse: 2, text: 'He maketh me to lie down in green pastures: he leadeth me beside the still waters.' },
    { verse: 4, text: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.' }
  ],
  'Psalms-91': [
    { verse: 1, text: 'He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.' },
    { verse: 2, text: 'I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.' },
    { verse: 11, text: 'For he shall give his angels charge over thee, to keep thee in all thy ways.' }
  ],
  'Proverbs-3': [
    { verse: 5, text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.' },
    { verse: 6, text: 'In all thy ways acknowledge him, and he shall direct thy paths.' },
    { verse: 7, text: 'Be not wise in thine own eyes: fear the LORD, and depart from evil.' }
  ],
  'Isaiah-40': [
    { verse: 28, text: 'Hast thou not known? hast thou not heard, that the everlasting God, the LORD, the Creator of the ends of the earth, fainteth not, neither is weary? there is no searching of his understanding.' },
    { verse: 29, text: 'He giveth power to the faint; and to them that have no might he increaseth strength.' },
    { verse: 31, text: 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.' }
  ],
  'Matthew-5': [
    { verse: 3, text: 'Blessed are the poor in spirit: for theirs is the kingdom of heaven.' },
    { verse: 4, text: 'Blessed are they that mourn: for they shall be comforted.' },
    { verse: 6, text: 'Blessed are they which do hunger and thirst after righteousness: for they shall be filled.' }
  ],
  'Matthew-28': [
    { verse: 18, text: 'And Jesus came and spake unto them, saying, All power is given unto me in heaven and in earth.' },
    { verse: 19, text: 'Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.' },
    { verse: 20, text: 'Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.' }
  ],
  'John-1': [
    { verse: 1, text: 'In the beginning was the Word, and the Word was with God, and the Word was God.' },
    { verse: 2, text: 'The same was in the beginning with God.' },
    { verse: 14, text: 'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.' }
  ],
  'John-3': [
    { verse: 16, text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.' },
    { verse: 17, text: 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.' }
  ],
  'Romans-8': [
    { verse: 1, text: 'There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.' },
    { verse: 28, text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.' },
    { verse: 38, text: 'For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.' }
  ],
  'Ephesians-6': [
    { verse: 11, text: 'Put on the whole armour of God, that ye may be able to stand against the wiles of the devil.' },
    { verse: 12, text: 'For we wrestle not against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this world, against spiritual wickedness in high places.' },
    { verse: 18, text: 'Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints.' }
  ],
  'Revelation-21': [
    { verse: 1, text: 'And I saw a new heaven and a new earth: for the first heaven and the first earth were passed away; and there was no more sea.' },
    { verse: 4, text: 'And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.' },
    { verse: 5, text: 'And he that sat upon the throne said, Behold, I make all things new. And he said unto me, Write: for these words are true and faithful.' }
  ]
}
