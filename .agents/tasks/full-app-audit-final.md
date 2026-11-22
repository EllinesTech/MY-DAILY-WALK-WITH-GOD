# Full App Audit — MY DAILY WALK WITH GOD
**Date:** 2025  
**Auditor:** Investigation agent (read-only)  
**Build:** `npm run build` → ✅ clean (12.70s, no errors)  
**Tests:** `npm test` → ✅ 64/64 passing (9 test files)

---

## Summary

The app is structurally sound and builds cleanly. The Bible reader, prayer system, journal, bookmarks, search, settings, and hymns are all functionally complete. However, **five concrete gaps** remain before a "finished" release:

1. **DevotionView shows a static, hardcoded devotion** — the rich `DailyDevotion` data layer (45 entries, Jan + Feb) is completely disconnected from the UI.
2. **The sidebar verse shows only the reference, not the verse text, and has no TTS button** — the CSS infrastructure for both exists but the component doesn't render them.
3. **PlansView and AcademyView are content stubs** — they render placeholder cards with "COMING IN CONTENT PACK" / "COURSE OUTLINE PLANNED" tags and no interactive functionality.
4. **HomeView progress panel is hardcoded** — "01 / 365" and "Day one of your 2026 walk" never update from real storage.
5. **`feb.ts` devotions are not included in `allDevotions`** — the index only spreads `janDevotions`; February's 28 devotions are stranded.

---

## Per-Feature Evidence

### 1. DevotionView — `src/features/devotion/DevotionView.tsx`

**Status: Partially broken (static content only)**

- Line 2: `import { devotion } from '../../content'` — this imports a single hardcoded object from `src/content.ts`.
- `src/content.ts` lines 15–28: `devotion` is a static literal: title = `'Walk with God, one day at a time'`, reference = `'Proverbs 3:5–6'`. It never changes regardless of the date.
- The `devotionService.ts` and the `allDevotions` array (jan.ts + feb.ts, 45 real devotions) are **never imported** anywhere in any feature view. `devotionService.ts:19` exports `getTodaysDevotion()` but zero consumers call it.
- DevotionView has no day navigation (previous/next day), no streak display, no reflection questions from `DailyDevotion.reflectionQuestions`, no Kiswahili toggle, no `markDevotionComplete` call.
- `src/data/devotions/index.ts:3`: `allDevotions` only spreads `janDevotions` — `febDevotions` is imported in `feb.ts` but never added: `export const allDevotions: DailyDevotion[] = [...janDevotions]`. February's 28 entries (days 32–59) are unreachable.

**What needs fixing:**
- Wire `DevotionView` to `getTodaysDevotion()` from `devotionService.ts`.
- Add `febDevotions` to `allDevotions` in `src/data/devotions/index.ts`.
- Add day navigation using `getDevotionByDay(day ± 1)`.
- Call `markDevotionComplete` from `src/storage/index.ts` when user completes a devotion.
- Display `reflectionQuestions` and optionally show Kiswahili fields.

---

### 2. Sidebar DailyVerse — `src/components/layout/DailyVerse.tsx`

**Status: Incomplete — reference only, no text, no audio**

- Line 78 (the entire render output): `{verse.book} {verse.chapter}:{verse.verse}` — only the reference is rendered.
- `verse.text` is available on the `FlatVerse` object but is never displayed.
- `src/styles.css:751`: `.footer-verse-text` CSS class is defined (font-size 11px, italic, opacity 0.85) but never assigned to any DOM element.
- `src/styles.css:759`: `.verse-speak-btn` CSS class is defined (with hover and focus states) but no speak button exists in `DailyVerse.tsx`.
- The user specifically reported this: "on the side nav bar was just to be the verse the on the bible area that where the use should listen the bible and isn't working."

**What needs fixing:**
- Add `<p className="footer-verse-text">{verse.text}</p>` after the ref line.
- Add a TTS speak button using the existing `useTTS` hook from `src/hooks/useTTS.ts`, styled with `verse-speak-btn`.

---

### 3. PlansView — `src/features/plans/PlansView.tsx`

**Status: Stub — no functional plans**

- Lines 12–16: Three plan cards, each ending with `<span className="tag">{t.comingInContentPack}</span>`.
- No plan data exists (no `src/data/plans/` directory, no plan type definitions).
- No navigation into any plan detail, no progress tracking, no reading schedule.

**What needs fixing (or accepting as-is):** Either implement at least one real plan (e.g. "Start with Jesus" 7-day plan with day entries) or replace the "COMING IN CONTENT PACK" tags with a clearer "coming soon" message if the feature is intentionally deferred.

---

### 4. AcademyView — `src/features/academy/AcademyView.tsx`

**Status: Stub — lesson cards with no content**

- Lines 11–19: Six lesson cards (Who is Jesus?, Understanding salvation, etc.), each with `<span className="tag">{t.courseOutlinePlanned}</span>`.
- No lesson data, no lesson detail view, no navigation.
- Clicking a card does nothing.

**What needs fixing (or accepting as-is):** Same as PlansView — implement at least one real lesson or replace the stub tags with an honest "coming soon" notice.

---

### 5. HomeView progress panel — `src/features/home/HomeView.tsx:116–119`

**Status: Hardcoded**

```tsx
<div className="progress-number">01 <small>/ 365</small></div>
<p>Every day is a new opportunity to grow closer to God.</p>
<div className="progress-track"><span /></div>
<small className="muted">Day one of your 2026 walk</small>
```

- The day number (`01`), total (`365`), and label (`Day one of your 2026 walk`) are hardcoded strings, never read from storage.
- `src/storage/index.ts` has `loadDevotionProgress()` and `markDevotionComplete()` already implemented, but HomeView never calls them.
- `getDayOfYear()` in `devotionService.ts` can supply the actual day of year.

**What needs fixing:** Read `loadDevotionProgress()` and `getDayOfYear(new Date())` and render real values.

---

### 6. BibleView — `src/features/bible/BibleView.tsx`

**Status: Fully implemented ✅**

- Loads all 11 Bible versions via dynamic import with caching.
- AudioPlayer (`src/components/bible/AudioPlayer.tsx`) uses Web Speech API with verse-by-verse TTS, word highlighting, voice gender selection, speed control (0.75×–1.5×), Chrome keepalive workaround.
- Book/chapter navigation, prev/next chapter (crosses book boundaries), last-read persistence.
- Verse highlighting, bookmarking, copy, context menu.
- In-view search mode (top 50 results, debounced 300ms).
- Chapter notes with localStorage persistence.
- Font size controls (small/medium/large/xlarge).
- Version attribution line.
- No broken imports or TypeScript issues.

---

### 7. SearchView — `src/features/search/SearchView.tsx`

**Status: Fully implemented ✅**

- Full-text search across all verses of the user's chosen Bible version.
- Debounced 300ms, capped at 200 results, highlight matches in snippet.
- Result click navigates to BibleView at the correct book/chapter.
- Auto-focuses input on mount.
- All i18n keys present in both `en` and `sw`.
- No stubs or TODOs.

---

### 8. PrayerView + PrayerDetail — `src/features/prayers/PrayerView.tsx`, `PrayerDetail.tsx`

**Status: Fully implemented ✅**

- 20 prayer topics in `src/data/prayers/existingTopics.ts`, all with `completenessStatus: 'COMPLETE'`.
- Topics: thanksgiving, worship, healing-sickness, protection, deliverance, spiritual-warfare, family, marriage, children, financial-difficulties, work-business, grief, fear, forgiveness, repentance, guidance, travel, peace, salvation, addiction-recovery.
- PrayerDetail shows scripture, explanation, prayer (with EN/KI toggle), hymn, blessing, practical guidance, short prayer, expandable extended prayer, reflection question, tags.
- Bookmark to localStorage, share via Web Share API / clipboard fallback, print.
- Personal prayer textarea saves to localStorage via `savePrayers()`.
- No broken imports.

---

### 9. JournalView — `src/features/journal/JournalView.tsx`

**Status: Fully implemented ✅**

- Save/delete journal entries backed by `saveJournalEntries` / `loadJournalEntries` from `src/storage/index.ts`.
- Entries passed down from App.tsx state (loaded at startup).
- Real-time text search over past entries (case-insensitive, `useMemo`).
- Draft entry persisted to `localStorage('daily-walk-journal')` between sessions.
- Delete with correct index resolution (uses `journalEntries.indexOf(entry)` to handle filtered list).

---

### 10. BookmarksView — `src/features/bookmarks/BookmarksView.tsx`

**Status: Mostly correct, minor UX gap**

- Reads from shared `bookmarks` state (loaded at startup from localStorage).
- Shows book + chapter; "Open" navigates back to BibleView at the right chapter.
- Displays associated chapter notes from localStorage.
- Delete removes all entries matching `book + chapter` (which is correct since BibleView deduplicates same `book + chapter + verse` before adding).
- **Minor gap:** BookmarksView renders `bm.book · Chapter {bm.chapter}` but does not show the specific verse number stored in `bm.verse`. If a user bookmarks Genesis 3:16, the card says "Genesis · Chapter 3" with no indication of verse 16. This is a UX gap but not a data/storage bug.

---

### 11. HymnsView — `src/features/hymns/HymnsView.tsx`

**Status: Fully implemented ✅**

- 80 hymns from `src/data/hymns-generated.ts` (SDA Hymnal public-domain dataset).
- Categories: Classic Hymns, Praise & Worship, Christmas, Easter & Resurrection, Prayer, Comfort & Hope, Doxology & Benediction.
- Full lyric display with adjustable font size (SM/MD/LG), persisted to localStorage.
- Search by title, author, or tag.
- Save/unsave (heart button) backed by `toggleSaved` / `loadQuickSaves`.
- Share via clipboard copy.
- No audio stubs — no audio was ever promised at this layer; audio is in BibleView only.

---

### 12. SettingsView — `src/features/settings/SettingsView.tsx`

**Status: Fully implemented ✅**

- Dark/light theme toggle: persists to `daily-walk-theme`, applies `data-theme` attribute immediately via `useTheme` hook.
- Language toggle (EN/SW): persists to `daily-walk-lang`, sets `document.documentElement.lang` via `useLanguage` hook.
- Font size (Small/Medium/Large): persists to `daily-walk-fontsize`, applies `data-fontsize` attribute via `useFontSize` hook.
- Export: downloads all `daily-walk-*` localStorage keys as JSON.
- Import: validates JSON, shows confirmation with key count, restores on confirm, toasts on success/error.
- No broken imports.

---

### 13. Storage — `src/storage/index.ts`

**Status: Solid ✅**

- All keys namespaced with `daily-walk-` prefix.
- Bookmarks, journal entries, prayers, quick saves, devotion progress, devotion notes — all have load/save pairs with `try/catch` fallback to empty arrays/objects.
- `markDevotionComplete` recalculates consecutive streak correctly.
- Not consumed by HomeView or DevotionView (see issues above) but the functions are correct.

---

### 14. i18n — `src/data/i18n.ts`

**Status: Complete ✅**

- Both `en` and `sw` objects have identical key sets (Python analysis found zero missing keys in either direction; the only "missing" hit was the string literal `'en'` as a type value, not a missing key).
- All SearchView, AudioPlayer, PrayerDetail, Settings, Journal, Bookmarks keys present in both languages.

---

### 15. Navigation / Routing

**Status: Fully wired ✅**

- All 11 `SectionId` values (`home`, `bible`, `devotion`, `search`, `plans`, `hymns`, `prayers`, `journal`, `bookmarks`, `academy`, `settings`) have corresponding view components and sidebar entries.
- Back navigation: BibleView uses `navigateToBible(book, chapter)` from App state; BookmarksView → BibleView works; PrayerDetail has ArrowLeft back button.
- No dead routes.

---

## Build & Test Results

```
npm run build  →  ✅ 0 errors, 0 warnings  (12.70s)
npm test       →  ✅ 64 tests passed, 0 failed (9 files)
```

**Grep for stubs/TODOs/placeholders in src/**  
Only hits are:
- `src/data/i18n.ts:140,285` — input placeholder strings (correct usage, not stubs)
- `src/test/prayers.test.ts` — test code checking for `[...]` stub markers in prayer data
- `src/data/hymns-generated.ts:2634` — the word "stubborn" in a hymn lyric (not a code stub)

No actual code TODOs, FIXMEs, or "coming soon" comments in implementation files.

---

## Prioritised Fix List

| # | Priority | Issue | File | Line(s) |
|---|----------|-------|------|---------|
| 1 | **HIGH** | `feb.ts` devotions not included in `allDevotions` | `src/data/devotions/index.ts` | 3 |
| 2 | **HIGH** | DevotionView uses hardcoded static devotion instead of real data | `src/features/devotion/DevotionView.tsx` | 2, entire component |
| 3 | **HIGH** | Sidebar verse shows ref only — no text, no TTS button | `src/components/layout/DailyVerse.tsx` | 76–79 |
| 4 | **HIGH** | HomeView progress panel is fully hardcoded (day, total, streak) | `src/features/home/HomeView.tsx` | 116–119 |
| 5 | **MEDIUM** | PlansView: all plans are stubs with "COMING IN CONTENT PACK" | `src/features/plans/PlansView.tsx` | 11–16 |
| 6 | **MEDIUM** | AcademyView: all lessons are stubs with "COURSE OUTLINE PLANNED" | `src/features/academy/AcademyView.tsx` | 11–19 |
| 7 | **LOW** | BookmarksView doesn't show the specific verse number in each bookmark | `src/features/bookmarks/BookmarksView.tsx` | 38 |

---

## Recommended Fixes (not implemented)

**Fix 1 — Add `febDevotions` to `allDevotions`:**
```ts
// src/data/devotions/index.ts
import { janDevotions } from './jan';
import { febDevotions } from './feb';
export const allDevotions: DailyDevotion[] = [...janDevotions, ...febDevotions];
```

**Fix 2 — Wire DevotionView to real data:**
Replace the static `devotion` import with `getTodaysDevotion()` from `devotionService.ts`. Display `mainScripture.text`, `reflection`, `reflectionQuestions[0]`, `prayer`, and add a "Mark complete" button that calls `markDevotionComplete(devotion.dayNumber)`.

**Fix 3 — Sidebar verse text + TTS:**
In `DailyVerse.tsx`, the `verse` object already has `.text`. Add:
```tsx
<p className="footer-verse-text">"{verse.text}"</p>
```
Add a speak button using `useTTS` from `src/hooks/useTTS.ts`:
```tsx
const { speaking, speak, stop } = useTTS('female', 0.9)
<button className="verse-speak-btn" onClick={() => speak(verse.text)}>…</button>
```

**Fix 4 — HomeView real progress:**
```tsx
const progress = loadDevotionProgress()
const todayDayNum = getDayOfYear(new Date())
// render progress.completedDays.length and progress.currentStreak
```

**Fix 5/6 — Plans & Academy:** Either add real content (minimum one plan with daily reading entries, one full lesson) or change the stub tags from "COMING IN CONTENT PACK" to a simple "Coming soon" message so it doesn't look like a technical placeholder to users.
