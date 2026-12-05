export interface BibleRef {
  book: string; chapter: number; verse: string; text: string; translation: 'KJV';
}
export interface Hymn {
  title: string; author: string; year: number; source: string; lyrics: string;
}
export interface PrayerRequest {
  id: string;
  title: string;
  body: string;
  category: string;
  dateCreated: string; // ISO
  dateAnswered?: string;
  status: 'PENDING' | 'ANSWERED' | 'ARCHIVED';
  notes: string;
  tags: string[];
}

export interface PrayerTopic {
  id: string;
  title: string;
  titleKiswahili: string;
  category: string;
  tags: string[];
  bibleReferences: BibleRef[];
  simpleEnglishExplanation: string;
  kiswahiliExplanation: string;
  prayerEnglish: string;
  prayerKiswahili: string;
  hymnEnglish: Hymn;
  hymnKiswahili: Hymn;
  blessing: string;
  practicalGuidance: string[];
  shortPrayer: string;
  extendedPrayer: string;
  reflectionQuestion: string;
  completenessStatus: 'COMPLETE' | 'PARTIAL' | 'DRAFT';
  rightsMetadata: { scriptureSource: string; hymnSource: string; notes: string };
}
