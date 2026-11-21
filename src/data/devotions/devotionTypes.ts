export interface DailyDevotion {
  dayNumber: number; // 1–365
  monthTheme: string;
  weekTheme: string;
  title: string;
  titleKiswahili: string;
  date: string; // 'MM-DD' format for annual rotation
  mainScripture: { reference: string; text: string; translation: 'KJV' };
  supportingScriptures?: { reference: string; text: string; translation: 'KJV' }[];
  reflection: string;
  reflectionKiswahili: string;
  practicalApplication: string;
  practicalApplicationKiswahili: string;
  prayer: string;
  prayerKiswahili: string;
  reflectionQuestions: string[];
  reflectionQuestionsKiswahili: string[];
  tags: string[];
  status: 'COMPLETE' | 'DRAFT';
}
