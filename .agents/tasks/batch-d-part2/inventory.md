# Inventory: existingTopics.ts (PrayerTopic)

Source: `src/data/prayers/existingTopics.ts` (read in full, 1304 lines, 20 topics)
Type: `PrayerTopic` from `src/types/prayer.ts`

## PrayerTopic fields (from src/types/prayer.ts)

`id`, `title`, `titleKiswahili`, `category`, `tags`, `bibleReferences` (BibleRef[]), `simpleEnglishExplanation`, `kiswahiliExplanation`, `prayerEnglish`, `prayerKiswahili`, `hymnEnglish` (Hymn), `hymnKiswahili` (Hymn), `blessing`, `practicalGuidance` (string[]), `shortPrayer`, `extendedPrayer`, `reflectionQuestion`, `completenessStatus` ('COMPLETE' | 'PARTIAL' | 'DRAFT'), `rightsMetadata` ({ scriptureSource, hymnSource, notes }).

## Stub/placeholder patterns found

Identical in every topic (verified by grep across the whole file):

- `kiswahiliExplanation: '[Kiswahili explanation pending]'` — 20/20 occurrences
- `extendedPrayer: '[Extended prayer pending]'` — 20/20 occurrences
- `hymnEnglish.year: 0` and `hymnKiswahili.year: 0` — 40/40 occurrences (year unknown/placeholder)
- `rightsMetadata.notes: ''` — 20/20 occurrences (empty)
- `completenessStatus: 'PARTIAL'` — 20/20 (none COMPLETE, none DRAFT)

Other partial-content notes applying to all 20 topics:

- `hymnEnglish.lyrics` holds only a single stanza/verse of the named public-domain hymn (full hymns are longer).
- `hymnKiswahili` is not a translation of the English hymn; every one is `author: 'Original hymn for My Daily Walk With God'`, `source: 'original'`, with one short original stanza.
- `shortPrayer` is always a truncated prefix of `prayerEnglish` (duplicated content, not distinct).
- `bibleReferences` always contains exactly 2 KJV verses.

## Topic list (file order)

| # | id | title | Stubs / placeholders in this topic |
|---|----|-------|-----------------------------------|
| 1 | thanksgiving | Thanksgiving | kiswahiliExplanation pending; extendedPrayer pending; hymnEnglish.year 0; hymnKiswahili.year 0; notes ''; English hymn one stanza only; Kiswahili hymn is original one-stanza; completenessStatus PARTIAL |
| 2 | worship | Worship | same stub set as #1 |
| 3 | healing-sickness | Healing & Sickness | same stub set |
| 4 | protection | Protection | same stub set |
| 5 | deliverance | Deliverance | same stub set |
| 6 | spiritual-warfare | Spiritual Warfare | same stub set |
| 7 | family | Family | same stub set |
| 8 | marriage | Marriage | same stub set |
| 9 | children | Children | same stub set |
| 10 | financial-difficulties | Financial Difficulties | same stub set |
| 11 | work-business | Work & Business | same stub set |
| 12 | grief | Grief & Loss | same stub set |
| 13 | fear | Fear & Anxiety | same stub set |
| 14 | forgiveness | Forgiveness | same stub set |
| 15 | repentance | Repentance | same stub set |
| 16 | guidance | Guidance & Wisdom | same stub set |
| 17 | travel | Travel & Journey | same stub set |
| 18 | peace | Peace | same stub set |
| 19 | salvation | Salvation | same stub set |
| 20 | addiction-recovery | Addiction & Recovery | same stub set |

"Same stub set" = `kiswahiliExplanation: '[Kiswahili explanation pending]'`, `extendedPrayer: '[Extended prayer pending]'`, both hymn `year: 0`, `notes: ''`, `completenessStatus: 'PARTIAL'`, one-stanza English hymn lyrics, original one-stanza Kiswahili hymn, shortPrayer duplicated from prayerEnglish.

## Categories (for reference)

- Praise & Worship: thanksgiving, worship
- Personal Crisis: healing-sickness, protection, financial-difficulties, work-business, grief, fear, travel, peace, addiction-recovery
- Spiritual Battle: deliverance, spiritual-warfare
- Family & Relationships: family, marriage, children, forgiveness
- Faith & Salvation: repentance, guidance, salvation

## Summary counts

- Total topics: 20
- Topics containing at least one stub/placeholder field: 20 (all)
- Topics with `completenessStatus: 'COMPLETE'`: 0
- Explicit pending strings: 40 (20 Kiswahili explanations + 20 extended prayers)
