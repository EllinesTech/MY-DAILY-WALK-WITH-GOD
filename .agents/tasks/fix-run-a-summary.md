# Fix run A — audit CONFIRMED defects 1, 2, 4, 5, 6, 7, 9

Commit on master after baseline `4ac6d55`. All seven defects below are fixed with surgical diffs; verification for this commit: `npx tsc -b` exit 0, `npx vitest run` 142/142 across 20 files (baseline 130/18 — the 12 new tests are the ones listed below), `npm run build` succeeds (dist/sw.js + workbox regenerated).

## 1. Leap-year devotion lookup (audit CONFIRMED-1)
- Consolidated the duplicate services into one canonical implementation at `src/data/devotions/devotionService.ts`; deleted `src/services/devotionService.ts` (and the now-empty `src/services/` dir). App views and both test files now import the same service.
- The canonical service keeps `getDayOfYear` (1-based, returns 366 on a leap-year Dec 31) and clamps everywhere a devotion is resolved: new `getTodaysDayNumber()` returns `Math.min(day, 365)`, `getTodaysDevotion()` resolves the clamped day (with first-entry fallback), `getDevotionByDate()` clamps to 365. `getDevotionByDay` returns `null` for a missing day (both views treat falsy as "no devotion").
- `DevotionView` initialises `currentDay` from `getTodaysDayNumber()` (no longer day 366 → empty state on leap-year Dec 31); `HomeView` uses the same helper for its day label, and `getTodaysDevotion()` never returns undefined so Home no longer falls back to static title/reference copy.
- Tests added in `src/test/devotion.test.ts`: leap-year Dec 31 maps to day 366, `getDevotionByDate(leap Dec 31)` resolves day 365 / date `12-31`, `getTodaysDayNumber() ≤ 365`, and `getDevotionByDay(366)` is null while the clamped date lookup equals day 365's entry.

## 2. Verse-scoped bookmark deletion (CONFIRMED-2)
- `BookmarksView`'s `deleteBookmark` now takes `verse` as a third parameter and filters on `book && chapter && verse`, normalising missing/zero verses to `undefined` so chapter-level bookmarks (legacy/imported rows without a verse) are matched only against other chapter-level rows. The delete button passes `bm.verse`.
- Tests added in `src/test/bookmarks.component.test.tsx` (component-level, jsdom): deleting John 3:17 keeps sibling John 3:16, the chapter-level John 3 bookmark and Psalms 1:1 (both in state via `setBookmarks` and in persisted `daily-walk-bookmarks`); deleting a chapter-level bookmark keeps that chapter's verse bookmarks.

## 3. was CONFIRMED-4 — stable devotion save key
- `DevotionView` now derives the quick-save key from a new exported `devotionSaveKey(dayNumber)` helper (`Daily devotion · Day N`) instead of the locale-formatted date label, so the key is language-independent and specific to the browsed devotion (`currentDay`/`devotion.dayNumber`), not to today's date.
- Tests added in `src/test/devotion.test.ts`: the key is identical across languages for the same day, embeds the day number with no locale-formatted date, and all 365 day numbers produce distinct keys.

## 4. was CONFIRMED-5 — Bible context-menu label
- `BibleView` context-menu copy action now renders `t.copyVerse ?? 'Copy verse'` (previously the toast string `t.copiedToClipboard`, which showed "Copied to clipboard!" as a button). The toast on copy still uses `copiedToClipboard`.

## 5. was CONFIRMED-6 — Academy quiz button labels
- Added `academySubmit` / `academyNext` / `academyFinish` to both the `en` ("Submit" / "Next" / "Finish") and `sw` ("Tuma" / "Ifuatayo" / "Maliza") blocks in `src/data/i18n.ts`; `AcademyView` uses them for the submit, next-question and finish buttons (previously "Correct?", "Lesson →" and "Score"). i18n parity tests stay green (key sets still match exactly).

## 6. was CONFIRMED-7 — corrupt `daily-walk-lang` / font-size values
- `useLanguage` now validates the stored value against `['en','sw']` via a `loadSavedLang()` helper mirroring `loadSavedVersion` in BibleView, falling back to `'en'`; `useFontSize` validates against `['small','medium','large']` via `loadSavedFontSize()`, falling back to `'medium'`. A garbage value can no longer make `I18N[lang]` undefined and blank the app.
- Tests added: corrupt `"xx"` lang falls back to `'en'` with `I18N[lang]` defined, and a valid stored `'sw'` is kept (`src/test/lang.test.ts`); default/valid/corrupt font-size initialisation plus set-and-persist behaviour (`src/test/fontSize.test.ts`).

## 7. was CONFIRMED-9 — install banner copy
- `installBannerTitle` now reads `'Install Ellines Bible'` (en) and `'Sakinisha Ellines Bible'` (sw) in `src/data/i18n.ts`, matching the manifest name and the component's own fallback string.

## Explicitly untouched
- All other audit findings (saved-items surfacing, Kiswahili devotion rendering, hymn/academy localization, dead-code sweep, docs) remain as documented in `.agents/tasks/final-gap-audit.md`; no i18n keys were removed, no Scripture content was altered, and no existing test was weakened or deselected.
