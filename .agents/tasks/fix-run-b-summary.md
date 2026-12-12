# Fix run B — Saved items surfacing (audit CONFIRMED-3)

Commit: `feat(saved): surface saved verses, devotions, hymns and private prayers with accurate saved messaging` on master (parent `ae8e70f`).

## Scope
Only the saved-items feature from `.agents/tasks/final-gap-audit.md` CONFIRMED-3 (quick-saves + private saved prayers were persisted but never listed back, and Home claimed "Saved to bookmarks ✓"). No other audit findings were touched.

## Changes

### Saved section (`src/features/bookmarks/BookmarksView.tsx`)
- New "Saved items" section below the bookmarks list, fed by the shared quick-saves state App already owns (`daily-walk-quick-saves`).
- Rows are classified by the key shape each feature writes — no storage format change:
  - Verse refs `Book C:V` (Home) → label plus a verse text preview loaded lazily via `getChapterVerses` (KJV data layer, cached per chapter); tapping opens the Bible reader through the existing `setNavigateToBible` + `setActive('bible')` wiring.
  - Devotion keys `Daily devotion · Day N` (the stable `devotionSaveKey(dayNumber)` scheme) → `Day N · <title from devotion data>`; tapping opens the Devotion view at that day via a new `openDevotion(day)` prop.
  - Hymn ids (hymn hearts) → `<title> · <category>`; tapping switches to the Hymns section.
  - Unrecognised legacy keys are skipped, never guessed.
- Every saved row has a remove action that goes through App's shared `toggleSaved`, so storage (`saveQuickSaves`) updates immediately.
- Localized empty state for the saved section (`savedItemsTitle`, `savedItemsDesc`, `savedVerses`, `savedDevotions`, `savedHymns`, `noSavedItems`, plus `dayLabel`) added to both `en` and `sw` in `src/data/i18n.ts`.

### Devotion day navigation
- `src/features/devotion/DevotionView.tsx` accepts an optional `initialDay` prop (defaults to today, behavior unchanged otherwise).
- `src/App.tsx` holds `devotionDay` state; `openDevotion(day)` sets it and activates the devotion section, and DevotionView is remounted per requested day via `key` so a saved devotion opens at its day.

### Saved private prayers (`src/features/prayers/PrayerHistoryView.tsx`)
- Distinct "Saved prayers" group below the requests list, reading `daily-walk-prayers` through the existing `loadPrayers`/`savePrayers` helpers (defensive parse retained). Each card shows date, a title derived from the prayer text, and the full text; removal asks for confirmation first (same pattern as prayer-request deletion) and persists immediately.
- Keys `savedPrayersTitle` / `savedPrayersEmpty` added to `en` + `sw`.

### Accurate saved messaging
- Home's verse-panel label now uses the new key `savedToast` — `en: 'Saved ✓'`, `sw: 'Imehifadhiwa ✓'` — replacing the false "Saved to bookmarks ✓".
- The misleading key `savedToBookmarks` was removed from both language blocks (its only consumer was Home's verse panel).
- `devotionSaved` ("Devotion saved ✓" / "Ibada imehifadhiwa ✓") and the hymn `hymnSave`/`hymnRemoveSaved` labels were already accurate and are reused as-is; `prayerSaved` in PrayerView is likewise accurate and untouched. No Kiswahili string needed a TODO — all additions are plain, standard phrasings.

### Export/import (verified, unchanged)
`STORAGE_KEYS.quickSaves` = `daily-walk-quick-saves` and `STORAGE_KEYS.prayers` = `daily-walk-prayers` are canonical keys whose `daily-walk-` prefix is in `STORAGE_KEY_PREFIXES`, so both are collected by `collectBackupData()` and restored by `applyBackupData()`; `src/test/backup.test.ts` continues to assert payload completeness. The backup format was not modified, and a new test pins both keys inside `STORAGE_KEYS`.

### Tests (`src/test/savedItems.component.test.tsx`, new; `src/test/bookmarks.component.test.tsx`, extended props)
- Saved verses/devotions/hymns render from seeded quick-saves storage, grouped under their localized headings, with unknown legacy keys skipped.
- Saved-section empty state renders when nothing is saved.
- Removing a saved item routes through the shared quick-saves toggle.
- Row taps navigate to the Bible reader, the requested devotion day (`openDevotion`), and the hymns section.
- Verse text preview resolves from the real KJV data layer.
- DevotionView honors `initialDay` (renders that day's title and reference).
- PrayerHistoryView renders the saved-prayers group from storage, removes with confirm-then-persist, and shows its localized empty state.
- i18n: `savedToast` present in en+sw with accurate values, `savedToBookmarks` absent from both, and all new keys exist with parity.

## Verification (single runs, on this commit)
- `npx tsc -b` — exit 0.
- `npx vitest run` — 153/153 passed across 21 files (baseline was 142/142 across 20 files; the new saved-items file adds 11 tests).
- `npm run build` — succeeds; `dist/sw.js`, `dist/manifest.webmanifest` and hashed assets regenerate as before.

## Not done (out of scope, per brief)
- Other audit findings (devotion Kiswahili rendering, hymn/academy localization, dead-code sweep, Settings inert rows) remain as listed in `.agents/tasks/final-gap-audit.md`.
