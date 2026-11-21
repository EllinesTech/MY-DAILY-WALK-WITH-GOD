# Phase 2 Implementation Plan — My Daily Walk With God

Worktree: `/home/redmask/Projects/MY-DAILY-WALK-WITH-GOD/.worktrees/phase2-features`
Branch: `phase2-features`
Build: `npx tsc -p tsconfig.app.json --noEmit && npm run build`
Test: `npm test` (vitest run — currently 64/64 passing)

---

## Prerequisite: preserve the green baseline

Before any feature work, run `npm test` in the worktree and confirm all 64 tests pass. All items below must leave `npm test` green and `npx tsc -p tsconfig.app.json --noEmit` at exit 0.

---

## Feature A — 365-Day Daily Devotion

### A-1. Define the Devotion data types and storage helpers

Create `src/data/devotions/types.ts` with:

```ts
export interface DevotionEntry {
  day: number         // 1–365
  title: string
  titleKiswahili: string
  reference: string   // e.g. "John 3:16"
  passageKJV: string  // verbatim KJV verse(s), never invented
  reflection: string
  reflectionKiswahili: string
  application: string
  applicationKiswahili: string
  prayer: string
  prayerKiswahili: string
}
```

Add to `src/storage/index.ts`:
- `loadDevotionProgress(): Record<number, boolean>` — key `daily-walk-devotion-progress`, defensive `try/catch → {}`.
- `saveDevotionProgress(p: Record<number, boolean>): void`
- `loadDevotionBookmarks(): number[]` — key `daily-walk-devotion-bookmarks`, defensive `try/catch → []`.
- `saveDevotionBookmarks(days: number[]): void`

**Files to create/modify:**
- `src/data/devotions/types.ts` (new)
- `src/storage/index.ts` (add 4 functions)

**Verify:** `npm test` — all existing tests still pass; `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

### A-2. Write the 365-day devotion data

Create `src/data/devotions/entries.ts` exporting `devotionEntries: DevotionEntry[]` with all 365 entries.

**Content strategy:**

Each entry must have:
- A real KJV Scripture reference with the verbatim verse text from `bible-kjv.json`. Do not invent or paraphrase Scripture — look up the verse text before writing it.
- A reflection paragraph (5–8 sentences).
- A practical application paragraph (3–5 sentences).
- A prayer (4–8 sentences).
- A Kiswahili title, reflection, application, and prayer. For well-known passages where a standard Swahili phrasing exists (e.g. John 3:16, Psalms 23, the Lord's Prayer), provide the full Kiswahili. For other days, write the best quality Kiswahili you can and append `// FLAG: native-speaker review needed` as an inline comment so it is easy to find and polish.

**Thematic plan (one theme per week, cycling):** Faith · Prayer · Grace · Obedience · Hope · Love · Wisdom · Peace · Courage · Gratitude · Service · Humility · Repentance · Righteousness · Trust · Praise · Patience · Provision · Community · Perseverance · Rest · Holiness · Forgiveness · Joy · Mission · Discipleship · Scripture · Worship · Suffering · Light · Eternity · The Holy Spirit · The Cross · Resurrection · Redemption · Creation · Covenant · Prophecy · Healing · Revelation · Kingdom · Calling · Stewardship · Shepherd · Protection · Renewal · Family · Witness · Unity · Baptism · Lord's Supper (all 52 weeks × 7 days = 364 + 1 New Year entry = 365).

The thematic cycle does not need to be mechanical. Allocate themes naturally in multi-day sequences that form a coherent arc for each week.

**Scripture sources by theme (seed set — expand for each day):**

| Theme | Key verses |
|-------|-----------|
| Faith | Heb 11:1; Rom 10:17; Jas 2:17; Mark 11:22; 2 Cor 5:7 |
| Prayer | Matt 6:9–13; Phil 4:6; 1 Thess 5:17; Jas 5:16; Jer 29:12 |
| Grace | Eph 2:8–9; Rom 5:8; Tit 2:11; 2 Cor 12:9; Heb 4:16 |
| Obedience | John 14:15; Deut 11:1; 1 Sam 15:22; Acts 5:29; John 15:10 |
| Hope | Rom 15:13; Ps 31:24; Lam 3:22–23; Rom 8:28; Isa 40:31 |
| Love | 1 Cor 13:4–7; John 3:16; 1 John 4:7–8; Rom 8:38–39; John 15:13 |
| Wisdom | Prov 3:5–6; Jas 1:5; Prov 9:10; Eccl 8:1; Col 2:3 |
| Peace | Phil 4:7; John 14:27; Isa 26:3; Matt 5:9; Rom 5:1 |
| Courage | Josh 1:9; Ps 27:1; 2 Tim 1:7; Isa 41:10; 1 Cor 16:13 |
| Gratitude | 1 Thess 5:18; Ps 100:4; Col 3:17; Ps 107:1; Eph 5:20 |
| Service | Mark 10:45; Gal 5:13; Matt 25:40; 1 Pet 4:10; Col 3:23 |
| Humility | Phil 2:3; Prov 22:4; Mic 6:8; Jas 4:10; Matt 23:12 |
| Repentance | 1 John 1:9; Acts 3:19; Joel 2:12–13; Ps 51:1–2; Luke 15:7 |
| Righteousness | Matt 6:33; Rom 3:22; Ps 23:3; Isa 61:10; 1 Pet 3:14 |
| Trust | Prov 3:5; Ps 56:3; Isa 26:3; Ps 37:5; 2 Cor 1:9 |
| Praise | Ps 150:6; Ps 34:1; Rev 19:1; Heb 13:15; Ps 103:1 |
| Patience | Jas 1:4; Rom 5:3–4; Ps 27:14; Heb 10:36; Lam 3:26 |
| Provision | Phil 4:19; Matt 6:31–33; Ps 23:1; Luke 12:7; Deut 8:10 |
| Community | Heb 10:24–25; Acts 2:42; 1 Cor 12:12; Matt 18:20; Ps 133:1 |
| Perseverance | Heb 12:1; Gal 6:9; 2 Tim 4:7; Rev 2:10; Matt 10:22 |
| Rest | Matt 11:28–29; Ps 23:2; Gen 2:3; Isa 30:15; Mark 6:31 |
| Holiness | 1 Pet 1:16; Heb 12:14; 1 Thess 4:7; Lev 20:7; 2 Cor 7:1 |
| Forgiveness | Eph 4:32; Col 3:13; Matt 6:14–15; Ps 103:12; Luke 23:34 |
| Joy | Neh 8:10; Phil 4:4; Ps 16:11; Ps 30:5; Gal 5:22 |
| Mission | Matt 28:19–20; Acts 1:8; John 20:21; Rom 10:14–15; Isa 6:8 |
| Discipleship | Luke 9:23; John 8:31–32; Matt 11:29; John 15:5; 2 Tim 2:2 |
| Scripture | Ps 119:105; 2 Tim 3:16–17; Heb 4:12; Matt 4:4; Josh 1:8 |
| Worship | John 4:24; Ps 95:6; Rev 4:11; Rom 12:1; Ps 29:2 |
| Suffering | Rom 8:18; 2 Cor 1:3–4; Jas 1:2–4; 1 Pet 4:13; Ps 34:18 |
| Light | John 8:12; Matt 5:16; Eph 5:8; 1 John 1:5; Ps 119:105 |
| Eternity | John 11:25–26; John 14:2–3; Rev 21:4; 1 Cor 2:9; 2 Cor 4:17 |
| The Holy Spirit | John 16:13; Acts 1:8; Gal 5:22; Eph 5:18; Rom 8:26 |
| The Cross | 1 Cor 1:18; Gal 2:20; Col 2:14; John 19:30; 1 Pet 2:24 |
| Resurrection | 1 Cor 15:55–57; John 11:25; Rom 6:4; 1 Pet 1:3; Matt 28:6 |
| Redemption | Gal 3:13; Eph 1:7; Tit 2:14; 1 Pet 1:18–19; Ps 130:7 |
| Creation | Gen 1:1; Ps 19:1; Job 38:4; Rom 1:20; Rev 4:11 |
| Covenant | Heb 8:10; Gen 9:13; Jer 31:33; Luke 22:20; 2 Cor 1:20 |
| Prophecy | Isa 7:14; Mic 5:2; Isa 53:5; Luke 24:44; 2 Pet 1:21 |
| Healing | Jas 5:14–15; Isa 53:5; Ps 103:3; Matt 8:17; 1 Pet 2:24 |
| Revelation | Dan 2:22; Isa 55:9; 1 Cor 2:10; Deut 29:29; Job 42:5 |
| Kingdom | Matt 6:33; Luke 17:21; Rev 11:15; Dan 7:14; Matt 5:3 |
| Calling | Jer 1:5; Rom 8:30; 1 Cor 7:17; Eph 2:10; 2 Tim 1:9 |
| Stewardship | Matt 25:21; Gen 2:15; Mal 3:10; 2 Cor 9:7; Luke 16:10 |
| Shepherd | Ps 23:1; John 10:11; Ezek 34:11; 1 Pet 5:2–4; Luke 15:4–5 |
| Protection | Ps 91:1–2; Prov 18:10; Isa 54:17; 2 Thess 3:3; Ps 46:1 |
| Renewal | Isa 40:31; 2 Cor 5:17; Rom 12:2; Ps 51:10; Rev 21:5 |
| Family | Ps 127:3; Eph 6:1–4; Prov 22:6; Josh 24:15; Col 3:21 |
| Witness | Matt 5:14; 1 Pet 3:15; Acts 4:20; John 15:27; Rom 1:16 |
| Unity | John 17:21; Eph 4:3; 1 Cor 1:10; Ps 133:1; Rom 15:5 |
| Baptism | Matt 28:19; Acts 2:38; Rom 6:4; Col 2:12; Mark 1:9 |
| Lord's Supper | 1 Cor 11:26; Luke 22:19; John 6:35; Matt 26:26–28; 1 Cor 10:16 |

**File:** `src/data/devotions/entries.ts` (new — large file, expected ~3,000–5,000 lines)

**Verify:** `npm test` — all tests pass. Add a quick canary test in A-5 to guard entry count.

---

### A-3. Write the day-of-year rotation utility

Create `src/utils/devotionUtils.ts`:

```ts
// dayOfYear returns 1–365 for any date, treating leap-day (Feb 29) as day 60,
// then continuing from 61 for Mar 1 regardless — so days 1–365 are always valid indices
// and no devotion is skipped or doubled in a non-leap year.
export function dayOfYear(date: Date): number { ... }

// Returns the DevotionEntry for today (or a given date). Falls back to entry 1 if the
// entries array is empty.
export function todaysDevotionIndex(date?: Date): number { ... }
```

The leap-year strategy: use `Math.min(day, 365)` where `day` is computed as the UTC day-of-year. This ensures Feb 29 maps to day 59 (the same entry as Feb 28), and entries 1–365 remain stable across years without any date-keying.

Actually, the cleaner approach: compute local day-of-year using `new Date(year, month, date)` subtracted from `new Date(year, 0, 0)`, divide by 86400000, and clamp to `Math.min(result, 365)`. This is deterministic and leap-year safe.

**File:** `src/utils/devotionUtils.ts` (new)

**Verify:** `npm test` — all tests pass.

---

### A-4. Rewrite DevotionView to use the 365-entry system

Replace `src/features/devotion/DevotionView.tsx` with a full implementation:

**Component structure:**
```
DevotionView
├── <header>  date label, day-of-year indicator (e.g. "Day 142 of 365")
├── <navigation>  Prev Day / Today / Next Day buttons (day-of-year ± 1)
├── <panel class="reading-panel">
│   ├── <span class="gold-label">  reference
│   ├── <p class="scripture">  passageKJV
│   ├── <div class="divider" />
│   ├── [lang toggle button when kiswahili fields are present]
│   ├── <h3>  "Think about it" / "Fikiria"
│   ├── <p>  reflection (lang-aware)
│   ├── <div class="question-box">  application (lang-aware)
│   ├── <h3>  "Let us pray" / "Tuombe"
│   ├── <p>  prayer (lang-aware)
│   └── <footer>  edition note + completed/bookmark/share buttons
└── <div class="devotion-progress">  year completion indicator
```

**State:**
- `viewDay: number` — which day (1–365) is currently displayed, initialises to `todaysDevotionIndex()`.
- `progress: Record<number, boolean>` — loaded from storage via `loadDevotionProgress()`.
- `bookmarkedDays: number[]` — from `loadDevotionBookmarks()`.
- `showKiswahili: boolean` — lang toggle.
- `toast: string | null` — for share/copy confirmation (use existing `Toast` component).

**Completion:** clicking "Mark as complete" toggles `progress[viewDay]` and calls `saveDevotionProgress`. The progress panel shows `Object.values(progress).filter(Boolean).length` out of 365 — no hardcoded numbers.

**Share:** build share text from title + reference + passage + reflection. Use `navigator.share` → clipboard fallback, same pattern as `PrayerDetail.tsx:handleShare`.

**Bookmark:** stores day numbers in `loadDevotionBookmarks()`.

**Prev/Next nav:** `setViewDay(d => Math.max(1, Math.min(365, d - 1)))` / `+1`.

**i18n:** pass `t` (from `I18N[lang]`) and `lang` as props. Use new i18n keys defined in A-6 for all UI labels (not hardcoded English).

**Props:**
```ts
interface Props {
  t: Record<string, string>
  lang: string
  saved: string[]
  toggleSaved: (item: string) => void
}
```

Update `App.tsx` to pass `t={t}` to `DevotionView` (currently it only passes `lang`, `saved`, `toggleSaved`).

**Files to modify:**
- `src/features/devotion/DevotionView.tsx` (rewrite)
- `src/App.tsx` (add `t={t}` prop to `<DevotionView>`)

**Verify:** `npm test` and `npx tsc -p tsconfig.app.json --noEmit` — both clean. Launch `npm run dev` and open Devotion; verify the day advances on prev/next, the entry changes, and "Mark as complete" persists on reload.

---

### A-5. Add devotion-system tests

Create `src/test/devotion.test.ts`:
- `devotionEntries` has exactly 365 entries.
- Each entry's `day` field equals its array index + 1 (no gaps, no duplicates).
- No entry has an empty `title`, `reference`, `passageKJV`, `reflection`, `application`, or `prayer`.
- No entry contains a stub placeholder `[...]`.
- `dayOfYear` returns values in [1, 365] for a sample of dates including 2024-02-29 (leap day → ≤ 365).
- `todaysDevotionIndex` returns a value in [0, 364].

**File:** `src/test/devotion.test.ts` (new)

**Verify:** `npm test` — all 64 + new tests pass.

---

### A-6. Add devotion i18n keys

Add the following keys to both `en` and `sw` objects in `src/data/i18n.ts`:

| Key | English | Kiswahili |
|-----|---------|-----------|
| `devotionDayOf` | `'Day {day} of 365'` | `'Siku {day} kati ya 365'` |
| `devotionThinkAbout` | `'Think about it'` | `'Fikiria juu ya hili'` |
| `devotionLetUsPray` | `'Let us pray'` | `'Tuombe'` |
| `devotionReflect` | `'Reflect'` | `'Tafakari'` |
| `devotionApplication` | `'Apply it today'` | `'Tekeleza leo'` |
| `markComplete` | `'Mark as complete'` | `'Weka kama imekamilika'` |
| `completed` | `'Completed ✓'` | `'Imekamilika ✓'` |
| `devotionBookmark` | `'Bookmark this day'` | `'Weka alama siku hii'` |
| `prevDay` | `'Previous day'` | `'Siku iliyopita'` |
| `nextDay` | `'Next day'` | `'Siku inayofuata'` |
| `today` (already exists, value `'TODAY'`/`'LEO'`) | already exists | already exists |
| `devotionProgress` | `'Your devotion journey'` | `'Safari yako ya ibada'` |
| `devotionSaved` | `'Devotion saved ✓'` | `'Ibada imehifadhiwa ✓'` |
| `saveThisDevotionLabel` | `'Save this devotion'` | `'Hifadhi ibada hii'` |
| `switchToKiswahili` | `'Kiswahili'` | `'Kiswahili'` |
| `switchToEnglish` | `'English'` | `'English'` |

> `lang.test.ts` asserts `en` and `sw` have matching keys. After adding keys, `npm test` will catch any parity error automatically.

**File:** `src/data/i18n.ts` (modify both `en` and `sw` objects)

**Verify:** `npm test` — `lang.test.ts` key-parity assertion still passes; TypeScript exits 0.

---

## Feature B — Bible Search

### B-1. Add `searchVerses` to the bible data layer

Add to `src/data/bible.ts`:

```ts
export interface SearchResult {
  book: string
  chapter: number
  verse: number
  text: string
  snippetHtml: string   // verse text with matched terms wrapped in <mark> tags
}

export async function searchVerses(
  query: string,
  options?: { testament?: 'OT' | 'NT' | 'all'; book?: string }
): Promise<SearchResult[]>
```

Implementation strategy (no new npm packages):
1. `await getAllVersesFlat()` — the data is already cached after the first load.
2. Tokenise the query into words (lowercase, strip punctuation). For phrase search, also check that the words appear consecutively. Keep it simple: a phrase is detected when the query string (after normalising whitespace) contains more than one word with no leading `+`/`-` operators.
3. Filter by testament using the `books` array from `content.ts` (OT = indices 0–38, NT = 39–65). Filter by book name if provided.
4. For each matching verse, build `snippetHtml` by wrapping each matched term with `<mark class="search-hit">`.
5. Cap results at 500 to prevent rendering 31,102 entries. Sort by book order (preserve original array order).
6. Run asynchronously; the `getAllVersesFlat()` call is the only async part.

**File:** `src/data/bible.ts` (add `SearchResult` interface + `searchVerses` function)

**Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

### B-2. Add `SectionId` for search and wire SearchView into routing

`src/content.ts` currently defines `SectionId` as a union of 10 string literals. Add `'search'` to the union and add an entry to the `sections` array in group `'GROW IN THE WORD'` between `bible` and `plans`:

```ts
{ id: 'search', label: 'Bible search', group: 'GROW IN THE WORD' },
```

In `App.tsx`:
- Import `SearchView` from `./features/search/SearchView`.
- Add `Search` icon from lucide-react to `iconMap`.
- Add a `case 'search'` to `renderView()` returning `<SearchView t={t} setActive={setActive} navigateToBible={navigateToBible} />`.

In `src/components/layout/Sidebar.tsx`, add the icon for `search` to the `iconMap` type (it's already typed as `Record<SectionId, ...>` so the type widens automatically when `SectionId` gains `'search'`).

**Files:**
- `src/content.ts` (add `'search'` to `SectionId` union + sections array)
- `src/App.tsx` (import SearchView, add to iconMap and renderView)

**Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0; `npm test` passes; navigating to Bible Search in the sidebar renders SearchView.

---

### B-3. Build SearchView

Rewrite `src/features/search/SearchView.tsx`:

**Component structure:**
```
SearchView
├── <header>  eyebrow, h1, subtext
├── <search-controls>
│   ├── <input>  query (debounced 300 ms with setTimeout/clearTimeout — no extra package)
│   ├── <select>  testament filter: All | Old Testament | New Testament
│   ├── <select>  book filter: All books | each of 66 books
│   └── <span>  result count or "searching…" state
├── <recent-searches>  (shown when query is empty; hidden when searching)
├── <results-list>
│   └── per result: book+chapter:verse reference, snippet with <mark> highlights, "Open" button
└── <Toast>  for copy/share feedback
```

**State:**
- `query: string`
- `testament: 'all' | 'OT' | 'NT'`
- `book: string` (empty = all)
- `results: SearchResult[]`
- `searching: boolean`
- `recentSearches: string[]` — loaded from `loadRecentSearches()` (see B-4)

**Search trigger:** when `query` changes (after 300 ms debounce), call `searchVerses(query, { testament, book })`. On empty query, clear results.

**Result rendering:** render snippets as `<span dangerouslySetInnerHTML={{ __html: result.snippetHtml }} />` — this is the only instance of `dangerouslySetInnerHTML` in the codebase; it is safe because `snippetHtml` is built entirely from the internal KJV data with only `<mark>` tags added.

**Navigation:** the "Open" button calls `setActive('bible')` then `navigateToBible(result.book, result.chapter)`. Pass both down as props from `App.tsx`.

**Props:**
```ts
interface Props {
  t: Record<string, string>
  setActive: (id: SectionId) => void
  navigateToBible: (book: string, chapter: number) => void
}
```

**File:** `src/features/search/SearchView.tsx` (rewrite)

**Verify:** `npm test` and `npx tsc -p tsconfig.app.json --noEmit` pass. Manually: type "love" and confirm results appear with highlighted terms; click "Open" and confirm BibleView opens to the correct chapter.

---

### B-4. Add search storage helpers and i18n keys

Add to `src/storage/index.ts`:
```ts
export function loadRecentSearches(): string[] {
  try { return JSON.parse(localStorage.getItem('daily-walk-search-history') ?? '[]') as string[] }
  catch { return [] }
}
export function saveRecentSearches(searches: string[]): void {
  localStorage.setItem('daily-walk-search-history', JSON.stringify(searches.slice(0, 10)))
}
```

Add to `src/data/i18n.ts` (both `en` and `sw`):

| Key | English | Kiswahili |
|-----|---------|-----------|
| `searchBible` | `'Search the Bible'` | `'Tafuta katika Biblia'` |
| `searchPlaceholder` | `'Search for a word or phrase…'` | `'Tafuta neno au msemo…'` |
| `searchSubtext` | `'Search all 66 books of the KJV Bible.'` | `'Tafuta katika vitabu vyote 66 vya Biblia ya KJV.'` |
| `searchResultsCount` | `'{n} results'` | `'Matokeo {n}'` |
| `searchNoResults` | `'No results found.'` | `'Hakuna matokeo yaliyopatikana.'` |
| `searchSearching` | `'Searching…'` | `'Inatafuta…'` |
| `searchRecentLabel` | `'Recent searches'` | `'Utafutaji wa hivi karibuni'` |
| `searchFilterAll` | `'All books'` | `'Vitabu vyote'` |
| `searchFilterOT` | `'Old Testament'` | `'Agano la Kale'` |
| `searchFilterNT` | `'New Testament'` | `'Agano Jipya'` |
| `searchOpenVerse` | `'Open'` | `'Fungua'` |

**Files:**
- `src/storage/index.ts`
- `src/data/i18n.ts`

**Verify:** `npm test` — key-parity assertion passes.

---

## Feature C — Reading Plans

### C-1. Define the Reading Plans data types and storage helpers

Create `src/data/plans/types.ts`:

```ts
export interface PlanDay {
  day: number
  readings: Array<{
    book: string
    chapter: number
    // verse range is optional; whole chapter if omitted
    verseFrom?: number
    verseTo?: number
  }>
  title?: string   // optional thematic title for the day
}

export interface ReadingPlan {
  id: string
  title: string
  titleKiswahili: string
  description: string
  descriptionKiswahili: string
  durationDays: number   // 7, 30, 90, or 365
  days: PlanDay[]
}
```

Add to `src/storage/index.ts`:
```ts
// planProgress[planId][dayNumber] = true when that day is marked complete
export function loadPlanProgress(): Record<string, Record<number, boolean>> {
  try { return JSON.parse(localStorage.getItem('daily-walk-plan-progress') ?? '{}') as Record<string, Record<number, boolean>> }
  catch { return {} }
}
export function savePlanProgress(p: Record<string, Record<number, boolean>>): void {
  localStorage.setItem('daily-walk-plan-progress', JSON.stringify(p))
}
// activePlanId: which plan the user is currently on; null = none selected
export function loadActivePlan(): string | null {
  return localStorage.getItem('daily-walk-active-plan')
}
export function saveActivePlan(id: string | null): void {
  if (id === null) localStorage.removeItem('daily-walk-active-plan')
  else localStorage.setItem('daily-walk-active-plan', id)
}
```

**Files:**
- `src/data/plans/types.ts` (new)
- `src/storage/index.ts` (add 4 functions)

**Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

### C-2. Write the four reading plan schedules

Create `src/data/plans/schedules.ts` exporting `readingPlans: ReadingPlan[]`.

**Plans to implement:**

**Plan 1 — "Start with Jesus" (7 days)**
A chronological journey through the life and teachings of Jesus using only the four Gospels.

| Day | Readings |
|-----|---------|
| 1 | Luke 1 (Birth foretold), Luke 2 (Birth and childhood) |
| 2 | Matt 3 (Baptism), Matt 4 (Temptation), Matt 5 (Sermon on the Mount) |
| 3 | Matt 6–7 (Sermon continued), John 2 (First miracle) |
| 4 | John 3 (Born again), Luke 10 (Good Samaritan), John 10 (Good Shepherd) |
| 5 | John 11 (Lazarus), Matt 21 (Triumphal entry), Matt 26 (Last Supper) |
| 6 | Luke 23 (Crucifixion), John 19 (The Cross) |
| 7 | Luke 24 (Resurrection), John 20 (Appearances), John 21 (Commission) |

**Plan 2 — "30 Days of Prayer" (30 days)**
One chapter per day drawn from Psalms and the New Testament, plus key prayer passages.

Days 1–10: Psalms of petition and praise (Pss 1, 8, 16, 22, 23, 32, 34, 40, 51, 63)
Days 11–20: NT prayer passages (Matt 6, Luke 11, Eph 1, Eph 3, Phil 4, Col 1, 1 Thess 5, 1 Tim 2, Heb 4, Jas 5)
Days 21–30: Psalms of trust and thanksgiving (Pss 46, 62, 84, 90, 91, 100, 103, 121, 130, 150)

**Plan 3 — "90-Day New Testament Journey" (90 days)**
Read all 27 New Testament books, 1–2 chapters per day in canonical order.

Distribute all 260 NT chapters across 90 days (avg ~2.9 chapters/day). Assign each book's chapters consecutively, rounding to natural chapter breaks. Where a book has fewer chapters than 1 day, combine it with the next short book on the same day.

Rough distribution by section:
- Days 1–28: Gospels (Matthew 28, Mark 16, Luke 24, John 21 = 89 chapters, ~3.2/day)
- Days 29–36: Acts 28 chapters, ~3.5/day
- Days 37–60: Paul's letters (Romans through Philemon = 87 chapters), ~3.6/day
- Days 61–70: Hebrews through Jude (Hebrews 13 + James 5 + 1 Pet 5 + 2 Pet 3 + 1 Jn 5 + 2 Jn 1 + 3 Jn 1 + Jude 1 = 34 chapters), ~3.4/day
- Days 71–90: Revelation 22 chapters + review and reflection days

**Plan 4 — "Walk Through the Bible in a Year" (365 days)**
Read the entire Bible (OT + NT), one or two readings per day, completing all 1,189 chapters.

Distribution strategy:
- OT (929 chapters): days 1–275 (Mon–Sat readings), leaving Sundays for NT.
- NT (260 chapters): every Sunday + an NT chapter added on most weekdays.
- Practical: assign ~2.4 OT chapters and ~0.7 NT chapters per day on average.
- Use a known balanced arrangement: roughly follow the M'Cheyne reading plan order (Genesis, Matthew, Ezra, Acts on day 1 — classic devotional structure). This is a public-domain arrangement; cite it in the description.

For the full 365-day plan, list all 365 `PlanDay` entries with their `readings` arrays. Each book name must match exactly what `bible-kjv.json` uses (the `name` field — e.g. `"Psalms"` not `"Psalm"`, `"Song of Solomon"` not `"Song of Songs"`).

**File:** `src/data/plans/schedules.ts` (new — large file, expected 500–1,500 lines depending on how the PlanDay objects are written)

**Verify:** `npm test` — all tests pass. `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

### C-3. Build the PlansView and plan-detail components

**Component structure:**
```
PlansView
├── plan-list view (default)
│   ├── header
│   └── for each plan: PlanCard
│       ├── title, description, duration badge
│       ├── progress bar (completed days / total days)
│       └── buttons: "Start" or "Continue" or "Completed ✓"; "Cancel" (if active)
└── plan-detail view (when a day is selected)
    └── PlanDayDetail
        ├── day number, thematic title if present
        ├── for each reading: book + chapter link (calls navigateToBible + setActive('bible'))
        ├── "Mark day complete" / "Completed ✓" toggle
        └── "Back to plan" button
```

The plan list renders all 4 plans from `readingPlans`. When no plan is active, all plans show a "Start" button. When one plan is active, that plan shows "Continue" (which navigates to the first incomplete day) and "Cancel" (which calls `saveActivePlan(null)`). Completing all days of a plan shows "Completed ✓" and allows starting the plan again.

**State in PlansView:**
- `planProgress: Record<string, Record<number, boolean>>` — from `loadPlanProgress()`.
- `activePlanId: string | null` — from `loadActivePlan()`.
- `detailPlan: ReadingPlan | null` — which plan's day list is displayed.
- `detailDay: number | null` — which day inside `detailPlan` is open.

**Props:**
```ts
interface Props {
  t: Record<string, string>
  setActive: (id: SectionId) => void
  navigateToBible: (book: string, chapter: number) => void
}
```

Update `App.tsx` case `'plans'` to pass `setActive` and `navigateToBible`.

**Files:**
- `src/features/plans/PlansView.tsx` (rewrite)
- `src/App.tsx` (update plans case)

**Verify:** `npm test` and `npx tsc -p tsconfig.app.json --noEmit` pass. Manually start a plan, mark a day complete, reload — confirm progress persists.

---

### C-4. Add plans i18n keys

Add to `src/data/i18n.ts` (both `en` and `sw`):

| Key | English | Kiswahili |
|-----|---------|-----------|
| `readingPlansHeading` | `'Reading plans'` | `'Mipango ya kusoma'` |
| `readingPlansSubtext` | `'Build a daily habit in God\'s Word.'` | `'Jenga tabia ya kila siku katika Neno la Mungu.'` |
| `planStart` | `'Start plan'` | `'Anza mpango'` |
| `planContinue` | `'Continue'` | `'Endelea'` |
| `planCancel` | `'Cancel plan'` | `'Sitisha mpango'` |
| `planCompleted` | `'Plan completed ✓'` | `'Mpango umekamilika ✓'` |
| `planDayComplete` | `'Mark day complete'` | `'Weka siku kama imekamilika'` |
| `planDayDone` | `'Completed ✓'` | `'Imekamilika ✓'` |
| `planDaysProgress` | `'{done} of {total} days'` | `'Siku {done} kati ya {total}'` |
| `planOpenChapter` | `'Open in Bible'` | `'Fungua kwenye Biblia'` |
| `planBackToList` | `'All plans'` | `'Mipango yote'` |
| `planDayLabel` | `'Day {n}'` | `'Siku {n}'` |

**File:** `src/data/i18n.ts`

**Verify:** `npm test` — key-parity assertion passes.

---

## Feature D — Hymns Library

### D-1. Define the Hymn data type and storage helpers

The `Hymn` type already exists in `src/types/prayer.ts`. Create a separate richer type for the library hymns in `src/data/hymns/types.ts`:

```ts
export interface LibraryHymn {
  id: string
  title: string
  titleKiswahili?: string    // flag with comment if uncertain
  author: string
  year: number               // must be < 1928 for English; Kiswahili originals: 2025
  category: HymnCategory
  scriptureRef: string       // e.g. "Romans 5:8"
  lyrics: string             // full English lyrics, stanza-separated by \n\n
  lyricsKiswahili?: string   // provide where well-known standard translation exists; comment-flag otherwise
  source: string             // e.g. "Public domain — first published [year]"
  kiswahiliCertain: boolean  // false → translation was auto-generated; needs native-speaker review
}

export type HymnCategory =
  | 'Grace & Salvation'
  | 'Praise & Worship'
  | 'Faith & Trust'
  | 'Prayer & Devotion'
  | 'The Cross & Atonement'
  | 'Holy Spirit'
  | 'Heaven & Eternity'
  | 'Christmas & Advent'
  | 'Easter & Resurrection'
  | 'Comfort & Healing'
  | 'Service & Mission'
  | 'Closing & Benediction'
```

Add to `src/storage/index.ts`:
```ts
export function loadHymnFavorites(): string[] {
  try { return JSON.parse(localStorage.getItem('daily-walk-hymn-favorites') ?? '[]') as string[] }
  catch { return [] }
}
export function saveHymnFavorites(ids: string[]): void {
  localStorage.setItem('daily-walk-hymn-favorites', JSON.stringify(ids))
}
```

**Files:**
- `src/data/hymns/types.ts` (new)
- `src/storage/index.ts` (add 2 functions)

**Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

### D-2. Write the hymn data (25 public-domain hymns)

Create `src/data/hymns/library.ts` exporting `hymnLibrary: LibraryHymn[]`.

All 25 hymns must be pre-1928 (English originals, public domain). Full lyrics required (all stanzas + chorus where applicable). No Kiswahili lyrics should be invented — only include `lyricsKiswahili` for hymns where a well-established Swahili version is documented (see list below). For all others, set `kiswahiliCertain: false` and omit `lyricsKiswahili` or include a placeholder comment for a translator.

**The 25 hymns:**

| # | Title | Author | Year | Category | Kiswahili status |
|---|-------|--------|------|----------|-----------------|
| 1 | Amazing Grace | John Newton | 1779 | Grace & Salvation | Provide: "Neema ya Bwana" is widely sung in Swahili churches |
| 2 | Holy, Holy, Holy | Reginald Heber | 1826 | Praise & Worship | Provide standard Swahili version |
| 3 | How Great Thou Art | Carl Boberg / Stuart Hine | 1885 | Praise & Worship | Provide: "Ee Mungu Mkuu" is well-established |
| 4 | Great Is Thy Faithfulness | Thomas Chisholm | 1923 | Faith & Trust | Provide standard Swahili version |
| 5 | What a Friend We Have in Jesus | Joseph Scriven | 1855 | Prayer & Devotion | Provide: "Yesu ni Rafiki Yangu" widely known |
| 6 | When I Survey the Wondrous Cross | Isaac Watts | 1707 | The Cross & Atonement | Flag for review |
| 7 | Rock of Ages | Augustus Toplady | 1776 | Grace & Salvation | Provide standard Swahili version |
| 8 | Abide with Me | Henry Lyte | 1847 | Comfort & Healing | Provide: "Kaa Nami Bwana" is established |
| 9 | Blessed Assurance | Fanny Crosby | 1873 | Faith & Trust | Flag for review |
| 10 | To God Be the Glory | Fanny Crosby | 1875 | Praise & Worship | Flag for review |
| 11 | O for a Thousand Tongues to Sing | Charles Wesley | 1739 | Praise & Worship | Flag for review |
| 12 | A Mighty Fortress Is Our God | Martin Luther | 1529 | Faith & Trust | Flag for review |
| 13 | Be Thou My Vision | Irish, translated Byrne/Hull | 8th century | Faith & Trust | Flag for review |
| 14 | Crown Him with Many Crowns | Matthew Bridges | 1851 | Praise & Worship | Flag for review |
| 15 | It Is Well with My Soul | Horatio Spafford | 1873 | Comfort & Healing | Flag for review |
| 16 | Just as I Am | Charlotte Elliott | 1835 | Grace & Salvation | Flag for review |
| 17 | O Come, All Ye Faithful | John Wade | 1743 | Christmas & Advent | Flag for review |
| 18 | Christ the Lord Is Risen Today | Charles Wesley | 1739 | Easter & Resurrection | Flag for review |
| 19 | Take My Life and Let It Be | Frances Havergal | 1874 | Service & Mission | Flag for review |
| 20 | The Lord's My Shepherd | William Whittingham / Scottish Psalter | 1650 | Comfort & Healing | Provide Swahili psalm paraphrase |
| 21 | Softly and Tenderly | Will Thompson | 1880 | Grace & Salvation | Flag for review |
| 22 | Near to the Heart of God | Cleland McAfee | 1901 | Prayer & Devotion | Flag for review |
| 23 | I Need Thee Every Hour | Annie Hawks | 1872 | Prayer & Devotion | Flag for review |
| 24 | Leaning on the Everlasting Arms | Elisha Hoffmann | 1887 | Faith & Trust | Flag for review |
| 25 | Doxology (Praise God from Whom All Blessings Flow) | Thomas Ken | 1709 | Closing & Benediction | Provide: widely known Swahili doxology |

**Flagging convention:** where `kiswahiliCertain: false`, the `lyricsKiswahili` field may be omitted. The `titleKiswahili` for flagged hymns may be an approximate translation with a comment `// FLAG: needs native-speaker verification`.

**Rights note:** all 25 English originals are pre-1928 and public domain in the US, UK, and Kenya. "How Great Thou Art" — the English words by Stuart Hine are 1949 (not public domain); use the original Carl Boberg Swedish text as translated by E. Gustav Johnson (1925), which is public domain. Set `year: 1885` (Boberg original) and credit `source` accordingly.

**File:** `src/data/hymns/library.ts` (new)

**Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0. Run the hymns data test from D-5.

---

### D-3. Build the HymnsView

Rewrite `src/features/hymns/HymnsView.tsx` with the following structure:

**Component states:** `library` (default), `detail` (single hymn open), `tts-playing`.

**Library view:**
```
HymnsView (library mode)
├── header: eyebrow, h1, subtext
├── search bar (filters by title/author/lyrics, local state, no debounce needed for 25 hymns)
├── category filter chips (one chip per HymnCategory + "All")
├── favorites toggle ("All" / "Favorites")
└── hymn list
    └── HymnCard: title, author, year, category badge, scripture ref, favorite button
```

**Detail view:**
```
HymnsView (detail mode)
├── back button
├── title, author, year, scripture ref
├── category badge
├── [Kiswahili toggle if lyricsKiswahili is provided]
├── full lyrics (pre-formatted, \n\n stanza breaks → <br/><br/>)
├── TTS read-aloud button (triggers AudioPlayer in read-aloud mode — see D-4)
├── scripture reference link (calls navigateToBible + setActive)
├── favorite button
└── rights/source note
```

**Favorites:** stored in `loadHymnFavorites()` / `saveHymnFavorites()`. The favorite toggle updates state and calls storage immediately.

**Props:**
```ts
interface Props {
  t: Record<string, string>
  lang: string
  saved: string[]
  toggleSaved: (item: string) => void
  setActive: (id: SectionId) => void
  navigateToBible: (book: string, chapter: number) => void
}
```

Update `App.tsx` case `'hymns'` to pass `lang`, `setActive`, and `navigateToBible`.

**Files:**
- `src/features/hymns/HymnsView.tsx` (rewrite)
- `src/App.tsx` (update hymns case)

**Verify:** `npm test` and `npx tsc -p tsconfig.app.json --noEmit` pass.

---

### D-4. TTS read-aloud for hymns

The existing `AudioPlayer` component (`src/components/bible/AudioPlayer.tsx`) takes a `verses: Array<{verse: number; text: string}>` prop and reads them in sequence. For hymn read-aloud, adapt the usage pattern used in `BibleView`: split the hymn lyrics by newline into an array of `{verse: number; text: string}` objects, then render `<AudioPlayer verses={...} bookTitle={hymn.title} t={t} />` in the hymn detail view.

No changes to `AudioPlayer.tsx` are needed — the component is already generic. The split logic lives in `HymnsView.tsx`:

```ts
function hymnToVerses(lyrics: string): Array<{verse: number; text: string}> {
  return lyrics
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map((text, i) => ({ verse: i + 1, text }))
}
```

**File:** `src/features/hymns/HymnsView.tsx` (the split helper is part of the rewrite in D-3)

**Verify:** open a hymn in the detail view and confirm the AudioPlayer controls appear and read the lyrics line by line.

---

### D-5. Add hymn i18n keys and tests

Add to `src/data/i18n.ts` (both `en` and `sw`):

| Key | English | Kiswahili |
|-----|---------|-----------|
| `hymnsSubtext` | `'Songs that turn our hearts towards God.'` | `'Nyimbo zinazoielekeza mioyo yetu kwa Mungu.'` |
| `hymnsEyebrow` | `'WORSHIP & PRAISE'` | `'IBADA NA SIFA'` |
| `hymnCategory` | `'Category'` | `'Aina'` |
| `hymnAllCategories` | `'All categories'` | `'Aina zote'` |
| `hymnFavorites` | `'Favorites'` | `'Vipendwa'` |
| `hymnAllHymns` | `'All hymns'` | `'Nyimbo zote'` |
| `hymnReadAloud` | `'Read aloud'` | `'Soma kwa sauti'` |
| `hymnLyricsKiswahili` | `'Kiswahili lyrics'` | `'Maneno ya Kiswahili'` |
| `hymnLyricsEnglish` | `'English lyrics'` | `'Maneno ya Kiingereza'` |
| `hymnScriptureRef` | `'Scripture reference'` | `'Rejeo la Maandiko'` |
| `hymnPublicDomain` | `'Public domain'` | `'Mali ya umma'` |
| `hymnSaved` | `'Hymn saved ✓'` | `'Wimbo umehifadhiwa ✓'` |
| `hymnSave` | `'Save hymn'` | `'Hifadhi wimbo'` |
| `hymnSearchPlaceholder` | `'Search hymns…'` | `'Tafuta nyimbo…'` |

Create `src/test/hymns.test.ts`:
- `hymnLibrary` has at least 25 entries.
- Each entry has a non-empty `id`, `title`, `author`, `lyrics`.
- All `year` values are either `< 1928` (English originals) or `>= 2025` (Kiswahili originals if any are added).
- No entry has empty lyrics.
- All `id` values are unique.

**Files:**
- `src/data/i18n.ts`
- `src/test/hymns.test.ts` (new)

**Verify:** `npm test` — all tests including hymns.test.ts pass.

---

## Feature E — Prayer History

### E-1. Extend the SavedPrayer type and add PrayerHistoryEntry

Modify `src/types/index.ts` to extend `SavedPrayer`:

```ts
export interface SavedPrayer {
  id: string            // UUID-lite: Date.now() + Math.random().toString(36).slice(2)
  text: string
  date: string          // ISO 8601
  category: string      // e.g. "Thanksgiving", "Guidance and wisdom"
  answered: boolean
  answeredDate?: string
  testimony?: string
  topicId?: string      // links to allPrayerTopics[].id if from a topic
}
```

This is a breaking change for existing `saved-prayers` data. Handle migration in `loadPrayers()` in `src/storage/index.ts`: after parsing, map any entry missing `id`, `answered`, or `category` to the new shape with defaults (`id: Date.now().toString()`, `answered: false`, `category: ''`). This ensures old saved prayers are not lost.

**Files:**
- `src/types/index.ts`
- `src/storage/index.ts` (update `loadPrayers` to migrate old format)

**Verify:** `npm test` — the existing storage.test.ts roundtrip test still passes (the new fields have defaults).

---

### E-2. Build the PrayerHistoryView component

Create `src/features/prayers/PrayerHistoryView.tsx`:

**Component structure:**
```
PrayerHistoryView
├── back button (returns to PrayerView main)
├── header: "Prayer History" / "Historia ya Sala"
├── filter bar
│   ├── search input (filter by text/category)
│   ├── category select: All | Thanksgiving | Guidance | ... (from prayerTopics in content.ts)
│   └── status filter: All | Unanswered | Answered
├── prayer list (sorted by date desc)
│   └── PrayerHistoryCard
│       ├── date (formatted locale)
│       ├── category badge (if set)
│       ├── prayer text (truncated to 3 lines, expandable)
│       ├── [Answered badge if answered]
│       ├── [Testimony text if present]
│       └── actions: "Mark answered" | "Remove answered mark"; "Add testimony"; "Delete"
├── testimony modal (inline edit — a textarea that appears below the card)
└── empty state: "No saved prayers yet." if list is empty
```

Filtering runs entirely in component state (no extra storage reads on each keystroke) using `useMemo`.

The `deleteJournalEntry` pattern from `JournalView.tsx` is the model for delete: filter the array and call `savePrayers` immediately.

**File:** `src/features/prayers/PrayerHistoryView.tsx` (new)

**Verify:** `npm test` and `npx tsc -p tsconfig.app.json --noEmit` pass.

---

### E-3. Integrate PrayerHistoryView into PrayerView

Modify `src/features/prayers/PrayerView.tsx`:

Add a "My prayer history" button/link above the prayer editor panel. Clicking it sets a local `view` state to `'history'`, which renders `<PrayerHistoryView ... />` instead of the main prayer content. The back button in `PrayerHistoryView` calls `onBack` to return to `'main'`.

Update the save-prayer handler to use the new `SavedPrayer` shape (add `id`, `answered: false`, `category` from the selected topic chip or empty string).

The 20 existing prayer topics remain exactly as they are. The prayer history is an addition to the same screen, not a replacement.

**File:** `src/features/prayers/PrayerView.tsx` (modify)

**Verify:** `npm test` passes. Navigate to Prayer Centre; click "My prayer history"; type a prayer, save it, then view it in history. Mark it answered, add a testimony, reload — confirm all data persists.

---

### E-4. Add prayer history i18n keys

Add to `src/data/i18n.ts` (both `en` and `sw`):

| Key | English | Kiswahili |
|-----|---------|-----------|
| `prayerHistory` | `'Prayer history'` | `'Historia ya sala'` |
| `prayerHistorySubtext` | `'Your saved prayers and answered prayers.'` | `'Sala zako zilizohifadhiwa na sala zilizojibiwa.'` |
| `prayerAnswered` | `'Answered ✓'` | `'Imejibiwa ✓'` |
| `prayerMarkAnswered` | `'Mark as answered'` | `'Weka kama imejibiwa'` |
| `prayerRemoveAnswered` | `'Remove answered mark'` | `'Ondoa alama ya kujibiwa'` |
| `prayerAddTestimony` | `'Add testimony'` | `'Ongeza ushuhuda'` |
| `prayerTestimonyPlaceholder` | `'What happened? How did God answer?'` | `'Nini kilitokea? Mungu alijibu vipi?'` |
| `prayerSaveTestimony` | `'Save testimony'` | `'Hifadhi ushuhuda'` |
| `prayerDeletePrayer` | `'Delete prayer'` | `'Futa sala'` |
| `prayerFilterAll` | `'All prayers'` | `'Sala zote'` |
| `prayerFilterAnswered` | `'Answered'` | `'Zilizojibiwa'` |
| `prayerFilterUnanswered` | `'Unanswered'` | `'Ambazo hazijajibiwa'` |
| `noPrayerHistory` | `'No saved prayers yet.'` | `'Hakuna sala zilizohifadhiwa bado.'` |
| `myPrayerHistory` | `'My prayer history'` | `'Historia yangu ya sala'` |

**File:** `src/data/i18n.ts`

**Verify:** `npm test` — key-parity assertion passes.

---

## Feature F — Bible Academy

### F-1. Define Academy data types and storage helpers

Create `src/data/academy/types.ts`:

```ts
export interface QuizQuestion {
  id: string
  question: string
  questionKiswahili: string
  options: string[]          // 4 options
  optionsKiswahili: string[]
  correctIndex: number       // 0–3
  explanation: string        // shown after answering
  explanationKiswahili: string
}

export interface AcademyLesson {
  id: string
  title: string
  titleKiswahili: string
  scriptureRef: string       // e.g. "John 3:16"
  content: string            // main lesson text, 300–600 words
  contentKiswahili: string
  quiz: QuizQuestion[]       // 3–5 questions
}

export interface AcademyCourse {
  id: string
  title: string
  titleKiswahili: string
  description: string
  descriptionKiswahili: string
  category: string
  lessons: AcademyLesson[]  // minimum 3
}
```

Add to `src/storage/index.ts`:
```ts
// completedLessons[lessonId] = true
export function loadAcademyProgress(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem('daily-walk-academy-progress') ?? '{}') as Record<string, boolean> }
  catch { return {} }
}
export function saveAcademyProgress(p: Record<string, boolean>): void {
  localStorage.setItem('daily-walk-academy-progress', JSON.stringify(p))
}
```

**Files:**
- `src/data/academy/types.ts` (new)
- `src/storage/index.ts` (add 2 functions)

**Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

### F-2. Write three complete courses

Create `src/data/academy/courses.ts` exporting `academyCourses: AcademyCourse[]`.

**Course 1 — "Who Is Jesus?" (5 lessons)**

Lesson 1 — "The Son of God" (John 1:1–14)
- Content: Introduce the prologue of John. What "the Word was God" means. The incarnation — God becoming flesh in Jesus. Why this matters for faith: Jesus is not just a good teacher but God himself walking among us.
- Quiz (4 questions): (1) What does John 1:1 say about the Word? (2) Who is "the Word" referring to? (3) What does the incarnation mean? (4) Why does John begin his Gospel with "In the beginning"?

Lesson 2 — "Born of a Virgin" (Luke 1:26–38)
- Content: The Annunciation to Mary. The prophecy of Isaiah 7:14. What the virgin birth means theologically: Jesus had no human father, so he inherited no Adamic sin. Mary's response — "be it unto me according to thy word" — as a model of faith.
- Quiz (4 questions): (1) Who appeared to Mary? (2) What was the name the angel gave the baby? (3) What does "Son of the Highest" mean? (4) What was Mary's response?

Lesson 3 — "Jesus the Teacher" (Matthew 5:1–12 — the Beatitudes)
- Content: Context of the Sermon on the Mount. Walk through each Beatitude in simple language. The kingdom values Jesus taught are upside-down from the world's values. What it means to be "poor in spirit" vs rich in resources.
- Quiz (4 questions): (1) Where did Jesus sit to teach? (2) Who does Jesus say will inherit the earth? (3) What does "blessed are the pure in heart" promise? (4) Why are those who mourn called blessed?

Lesson 4 — "Jesus the Saviour" (John 3:14–17)
- Content: The bronze serpent of Numbers 21 as the type Christ fulfils. John 3:16 unpacked word by word. What "perish" means vs "everlasting life." The difference between a saviour and a moral example.
- Quiz (5 questions): (1) What OT story does Jesus reference in John 3:14? (2) What does "God so loved the world" reveal about God? (3) What is required to have everlasting life according to John 3:16? (4) What does "perish" mean in context? (5) What was God's purpose in sending Jesus — judgment or salvation?

Lesson 5 — "The Risen Lord" (1 Corinthians 15:1–8, 55–57)
- Content: Paul's summary of the Gospel — died, buried, risen, appeared. The eyewitness testimony: 500+ people. Why the resurrection is not optional to faith: "if Christ be not risen, your faith is vain" (v.17, cited accurately). The victory over death.
- Quiz (4 questions): (1) According to Paul, what are the core events of the Gospel? (2) How many people saw the risen Christ at once according to 1 Cor 15:6? (3) What does Paul say about faith if Christ did not rise? (4) What victory does the resurrection give believers?

---

**Course 2 — "How to Pray" (5 lessons)**

Lesson 1 — "What Prayer Is" (Matthew 6:5–8)
- Content: What Jesus said about how NOT to pray (showy, repetitive). Prayer is personal conversation with God. The difference between prayer and magic (not a formula). God already knows our needs — prayer aligns our hearts with his will.
- Quiz (3 questions): (1) What did Jesus warn against when praying? (2) Why does Jesus say we don't need to use many words? (3) What does "your Father knoweth what things ye have need of" tell us about prayer?

Lesson 2 — "The Lord's Prayer" (Matthew 6:9–13)
- Content: Walk through each line of the Lord's Prayer. "Our Father" — relationship, not distance. "Thy kingdom come" — praying for God's purposes, not just our own. "Daily bread" — dependence. "Forgive us as we forgive" — prayer and character are connected. "Deliver us from evil" — spiritual warfare is real.
- Quiz (4 questions): (1) What does "Our Father which art in heaven" tell us about God? (2) What is "thy kingdom come" asking? (3) What does "daily bread" teach about dependence on God? (4) Why is forgiving others linked to receiving forgiveness?

Lesson 3 — "Praying in Times of Trouble" (Psalm 51:1–12)
- Content: David's prayer after his greatest sin. The structure: acknowledge, confess, ask, yield. God does not refuse a contrite heart. The difference between guilt and conviction. How to pray when you feel unworthy.
- Quiz (4 questions): (1) What prompted David to write Psalm 51? (2) What does David ask God to do in verse 2? (3) What does "Create in me a clean heart" show about what prayer can do? (4) What does "a broken and a contrite heart" mean (Ps 51:17)?

Lesson 4 — "Intercessory Prayer" (Colossians 1:9–12)
- Content: Paul's prayer for the Colossians — a model for praying for others. The specific things Paul asks: knowledge of God's will, worthy walk, fruitfulness, strength. How to pray for someone you disagree with. Intercession is love in action.
- Quiz (3 questions): (1) What did Paul pray that the Colossians would be filled with? (2) What does "worthy of the Lord" mean practically? (3) How does praying for others affect our own hearts?

Lesson 5 — "When Prayer Seems Hard" (Romans 8:26–27)
- Content: The Spirit helps our weakness. What groaning in prayer means. God searches our hearts and intercedes for us. Unanswered prayer is not ignored prayer — God's answers take three forms (yes, not yet, something better). Perseverance in prayer: Luke 18:1.
- Quiz (4 questions): (1) What does Romans 8:26 say the Spirit does for us? (2) What does "groanings which cannot be uttered" suggest about prayer? (3) What are three forms God's answers to prayer can take? (4) What does the parable in Luke 18:1 teach about prayer?

---

**Course 3 — "Understanding Salvation" (5 lessons)**

Lesson 1 — "What Sin Is" (Romans 3:23; Genesis 3:1–7)
- Content: The original meaning of sin (hamartia = missing the mark). Adam and Eve's choice — the fall and its consequences. All have sinned: not just big sins. Sin as separation from God, not just breaking rules. Why we need salvation before we can get to grace.
- Quiz (4 questions): (1) What does Romans 3:23 say about all people? (2) What was the first sin recorded in the Bible? (3) What is the original Greek meaning of sin? (4) What did sin do to humanity's relationship with God?

Lesson 2 — "What Grace Is" (Ephesians 2:8–9)
- Content: Grace = God's undeserved favour. Not earned, not bought, not deserved. The contrast between grace and law. Salvation is a gift — you cannot work your way to God. The parable of the prodigal son (Luke 15:20–24) as grace in action.
- Quiz (4 questions): (1) What does Ephesians 2:8 say salvation is NOT by? (2) What is grace in simple terms? (3) In the parable of the prodigal son, what did the father do when his son returned? (4) Why can salvation not be earned?

Lesson 3 — "The Work of the Cross" (Romans 5:8; Isaiah 53:5)
- Content: What the atonement means — at-one-ment. Substitution: Jesus took the punishment we deserved. Isaiah 53 as prophecy fulfilled. "He was wounded for our transgressions" — not his own. The cross is not just sad history; it is the pivot of all history.
- Quiz (4 questions): (1) What does Romans 5:8 show about the timing of God's love? (2) What does "atonement" mean? (3) What does Isaiah 53:5 say the punishment achieved? (4) Why was it necessary that Jesus die? (Heb 9:22)

Lesson 4 — "Repentance and Faith" (Acts 2:38; Romans 10:9–10)
- Content: What repentance is NOT (not just feeling sorry) — it is turning around. Faith is trusting, not just believing facts. The two together are the response to the Gospel. Baptism as the outward sign. Practical: how to respond to the Gospel right now.
- Quiz (4 questions): (1) What two things did Peter command in Acts 2:38? (2) What is the difference between feeling sorry and repentance? (3) According to Romans 10:9, what must you confess and believe? (4) Why is faith more than just believing Jesus existed?

Lesson 5 — "New Life in Christ" (2 Corinthians 5:17; John 10:10)
- Content: The "new creation" — what changes when someone is saved. The indwelling Holy Spirit. The abundant life Jesus promises. Salvation is not the end — it is the beginning of a walk with God. Assurance of salvation: 1 John 5:13.
- Quiz (4 questions): (1) What does 2 Corinthians 5:17 say about someone in Christ? (2) What does Jesus promise in John 10:10? (3) What is the role of the Holy Spirit in a new believer's life? (4) What does 1 John 5:13 say we can know?

---

**Kiswahili:** provide full Kiswahili lesson content and quiz translations for all 15 lessons. These are well-known theological concepts that have established Kiswahili vocabulary; standard church Kiswahili (using terms like `dhambi`, `neema`, `wokovu`, `toba`, `imani`, `upatanisho`) is correct and stable. Flag any line where the precise theological nuance is uncertain with an inline `// FLAG` comment.

**File:** `src/data/academy/courses.ts` (new)

**Verify:** `npm test` — all existing tests pass. Add data tests in F-4.

---

### F-3. Build the AcademyView and lesson components

Rewrite `src/features/academy/AcademyView.tsx` with the following structure:

**Component states:** `course-list` (default), `lesson-list` (a course is selected), `lesson-detail` (a lesson is open with quiz).

**Course list view:**
```
AcademyView (course-list mode)
├── header: eyebrow, h1, subtext
└── course cards (one per course)
    ├── course number, title, description
    ├── progress bar: completed lessons / total lessons
    └── "Open" button
```

**Lesson list view:**
```
AcademyView (lesson-list mode — course selected)
├── back button ("All courses")
├── course title, description
└── lesson list
    └── LessonRow: lesson number, title, scripture ref, completed badge if done, "Open" button
```

**Lesson detail view:**
```
AcademyView (lesson-detail mode)
├── back button ("Back to course")
├── lesson title, scripture ref
├── [lang toggle: English / Kiswahili]
├── lesson content (lang-aware, rendered as paragraphs — split on \n\n)
├── quiz section
│   ├── for each question (shown one at a time, advancing on correct answer):
│   │   ├── question text
│   │   ├── 4 option buttons
│   │   ├── [after answer: show correct/incorrect + explanation]
│   │   └── "Next question" button
│   └── quiz complete state: score (n/total), "Mark lesson complete" button
└── [if lesson already complete: "Completed ✓" badge; "Review lesson" mode skips quiz]
```

**Quiz state:** `quizState: 'pending' | 'active' | 'complete'`. In `'pending'`, show a "Take quiz" button. In `'active'`, show questions one at a time with `currentQuestion: number` and `answers: number[]`. In `'complete'`, show score and completion button.

**Completion:** clicking "Mark lesson complete" calls `saveAcademyProgress` with `{ ...existing, [lessonId]: true }` and returns to the lesson list. The course-list progress bar then reflects the new count.

**Props:**
```ts
interface Props {
  t: Record<string, string>
  lang: string
}
```

Update `App.tsx` case `'academy'` to pass `lang`.

**Files:**
- `src/features/academy/AcademyView.tsx` (rewrite)
- `src/App.tsx` (update academy case)

**Verify:** `npm test` and `npx tsc -p tsconfig.app.json --noEmit` pass. Manually: open a course, open a lesson, take the quiz, mark complete, go back — confirm the progress bar updates and persists on reload.

---

### F-4. Add academy tests and i18n keys

Create `src/test/academy.test.ts`:
- `academyCourses` has at least 3 entries.
- Each course has at least 3 lessons.
- Each lesson has 3–5 quiz questions.
- Each `correctIndex` is in [0, 3].
- No lesson content is empty.
- No question or option is empty.
- No `[...]` stub markers in any string field.

Add to `src/data/i18n.ts` (both `en` and `sw`):

| Key | English | Kiswahili |
|-----|---------|-----------|
| `academySubtext` | `'Clear lessons for building a strong foundation in the Christian faith.'` | `'Masomo wazi ya kujenga msingi imara wa imani ya Kikristo.'` |
| `academyCourses` | `'Courses'` | `'Kozi'` |
| `academyLessons` | `'Lessons'` | `'Masomo'` |
| `academyOpenCourse` | `'Open course'` | `'Fungua kozi'` |
| `academyOpenLesson` | `'Open lesson'` | `'Fungua somo'` |
| `academyBackToCourse` | `'Back to course'` | `'Rudi kwa kozi'` |
| `academyBackToCourses` | `'All courses'` | `'Kozi zote'` |
| `academyTakeQuiz` | `'Take quiz'` | `'Fanya mtihani'` |
| `academyNextQuestion` | `'Next question'` | `'Swali lijalo'` |
| `academyMarkComplete` | `'Mark lesson complete'` | `'Weka somo kama limekamilika'` |
| `academyCompleted` | `'Completed ✓'` | `'Imekamilika ✓'` |
| `academyScore` | `'{correct} of {total} correct'` | `'Sahihi {correct} kati ya {total}'` |
| `academyProgress` | `'{done} of {total} lessons'` | `'Masomo {done} kati ya {total}'` |
| `academyReviewLesson` | `'Review lesson'` | `'Pitia somo'` |

**Files:**
- `src/test/academy.test.ts` (new)
- `src/data/i18n.ts`

**Verify:** `npm test` — all tests pass, including new academy.test.ts.

---

## Cross-cutting: HomeView progress panel

### G-1. Connect the HomeView progress panel to real data

The current `HomeView.tsx` progress panel shows hardcoded "01 / 365" and "Day one of your 2026 walk". Replace this with real data derived from `loadDevotionProgress()`.

Changes to `HomeView.tsx`:
- Import `loadDevotionProgress` from `../../storage`.
- Compute `const completedCount = Object.values(loadDevotionProgress()).filter(Boolean).length`.
- Display `completedCount` / 365 in the progress number.
- Replace the hardcoded subtitle with a computed string using the new `devotionDayOf` i18n key (or a simple English/Kiswahili string using `lang`).
- The progress track `<span />` width: `${(completedCount / 365) * 100}%`.

Do not connect this to reading plans progress or anything else — just devotion completion. This is a targeted fix of the most visible hardcoded value.

Also add `t` as a prop (the `HomeView` currently receives only `lang`, not `t`). Pass `t={t}` from `App.tsx`.

**Files:**
- `src/features/home/HomeView.tsx`
- `src/App.tsx` (add `t={t}` to `<HomeView>` case)

**Verify:** `npm test` and `npx tsc -p tsconfig.app.json --noEmit` pass.

---

## Final verification

After all features are implemented:

1. `npx tsc -p tsconfig.app.json --noEmit` — must exit 0.
2. `npm test` — all tests (original 64 + new tests from A-5, D-5, F-4) must pass.
3. `npm run build` — `tsc -b && vite build` must complete without errors.
4. Navigate to every section in the sidebar and confirm each one renders without console errors.

---

## Digest

### Files this plan touches

| File | Block to change | Test covering it |
|------|----------------|-----------------|
| `src/data/devotions/types.ts` | new file — `DevotionEntry` interface | `src/test/devotion.test.ts` |
| `src/data/devotions/entries.ts` | new file — `devotionEntries: DevotionEntry[]` (365 entries) | `src/test/devotion.test.ts` |
| `src/utils/devotionUtils.ts` | new file — `dayOfYear`, `todaysDevotionIndex` | `src/test/devotion.test.ts` |
| `src/features/devotion/DevotionView.tsx` | full rewrite — 365-day UI with nav, lang toggle, completion | `src/test/devotion.test.ts` (data layer); manual |
| `src/data/bible.ts` | add `SearchResult` interface + `searchVerses` function (after `getAllVersesFlat`) | `src/test/bible.test.ts` (existing KJV integrity passes) |
| `src/content.ts` | add `'search'` to `SectionId` union + sections array | `src/test/lang.test.ts` (SectionId export) |
| `src/features/search/SearchView.tsx` | full rewrite — full-text search UI | manual |
| `src/data/plans/types.ts` | new file — `PlanDay`, `ReadingPlan` interfaces | `src/test/storage.test.ts` |
| `src/data/plans/schedules.ts` | new file — `readingPlans: ReadingPlan[]` (4 plans) | manual + tsc |
| `src/features/plans/PlansView.tsx` | full rewrite — plan selector + day detail + progress | manual |
| `src/data/hymns/types.ts` | new file — `LibraryHymn`, `HymnCategory` | `src/test/hymns.test.ts` |
| `src/data/hymns/library.ts` | new file — `hymnLibrary: LibraryHymn[]` (25 hymns) | `src/test/hymns.test.ts` |
| `src/features/hymns/HymnsView.tsx` | full rewrite — library, detail, TTS, favorites | `src/test/hymns.test.ts` (data); manual |
| `src/data/academy/types.ts` | new file — `QuizQuestion`, `AcademyLesson`, `AcademyCourse` | `src/test/academy.test.ts` |
| `src/data/academy/courses.ts` | new file — `academyCourses: AcademyCourse[]` (3 courses, 15 lessons) | `src/test/academy.test.ts` |
| `src/features/academy/AcademyView.tsx` | full rewrite — course list, lesson list, lesson detail + quiz | `src/test/academy.test.ts` (data); manual |
| `src/features/prayers/PrayerHistoryView.tsx` | new file — prayer history list with filter, answered marking, testimony | manual + storage.test.ts |
| `src/features/prayers/PrayerView.tsx` | add history button, update save handler to new SavedPrayer shape | `src/test/storage.test.ts` |
| `src/types/index.ts` | extend `SavedPrayer` with `id`, `category`, `answered`, `answeredDate`, `testimony`, `topicId` | `src/test/storage.test.ts` |
| `src/storage/index.ts` | add 10 new functions (devotion progress/bookmarks, search history, plan progress/activePlan, hymn favorites, academy progress); update `loadPrayers` migration | `src/test/storage.test.ts` |
| `src/data/i18n.ts` | add ~60 new keys to both `en` and `sw` objects | `src/test/lang.test.ts` |
| `src/App.tsx` | update `DevotionView`, `PlansView`, `HymnsView`, `AcademyView`, `HomeView` prop passing; add SearchView import, iconMap entry, case | manual + tsc |
| `src/features/home/HomeView.tsx` | add `t` prop, replace hardcoded progress with `loadDevotionProgress()` data | manual + tsc |
| `src/test/devotion.test.ts` | new test file — data integrity checks for A | `npm test` |
| `src/test/hymns.test.ts` | new test file — data integrity checks for D | `npm test` |
| `src/test/academy.test.ts` | new test file — data integrity checks for F | `npm test` |

### Build and test commands (verified)
- Type check: `npx tsc -p tsconfig.app.json --noEmit` (exit 0 at HEAD before any changes)
- Tests: `npm test` (vitest run — 64/64 passing at HEAD before any changes)
- Full build: `npm run build` (runs `tsc -b && vite build`)

### Existing tests that must remain green
`bible.test.ts` · `dailyVerse.test.ts` · `dailyVerse.component.test.tsx` · `date.test.ts` · `lang.test.ts` · `prayers.test.ts` · `situations.test.ts` · `storage.test.ts` · `theme.test.ts`

### Storage keys introduced by this plan

| Key | Type | Feature |
|-----|------|---------|
| `daily-walk-devotion-progress` | `Record<number, boolean>` | A |
| `daily-walk-devotion-bookmarks` | `number[]` | A |
| `daily-walk-search-history` | `string[]` (max 10) | B |
| `daily-walk-plan-progress` | `Record<string, Record<number, boolean>>` | C |
| `daily-walk-active-plan` | `string` (plan id) or absent | C |
| `daily-walk-hymn-favorites` | `string[]` (hymn ids) | D |
| `daily-walk-academy-progress` | `Record<string, boolean>` (lesson ids) | F |
| `daily-walk-prayers` | `SavedPrayer[]` (extended shape, with migration) | E |

All keys follow the `daily-walk-` prefix convention. All reads use defensive `try/catch → safe default` per the Phase 1 pattern already established in `src/storage/index.ts`.
