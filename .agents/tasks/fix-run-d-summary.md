# Fix-run-D summary

**Commit:** `5de6365`  
**Branch:** `master`  
**Baseline:** 60461f2 — tsc clean, 153/153 tests (21 files), build OK

---

## 1. Dead-code consolidation

| Item | Action |
|---|---|
| `src/services/devotionService.ts` | Already deleted in a prior run; nothing to do |
| `src/hooks/useTTS.ts` | Deleted — no consumers anywhere in `src/**` |
| `src/data/situations.ts` | Deleted — `SITUATIONS` dataset never imported by app code |
| `src/types/index.ts` Situation re-export | Removed — no consumer imported `Situation` from types |
| `src/content/index.ts` | Deleted — re-export wrapper with no consumers |
| `src/data/i18n.ts` dead key `bookmarkedAlert` | Removed from both `en` and `sw` blocks (parity maintained) |
| `bibleSubtext`, `eyebrowBible`, `sampleVerses`, `selectChapter`, `noteOnContent`, `findBook` | Not present in i18n.ts at baseline — already removed in earlier runs |
| `copyVerse`, `modernVersions`, `classicVersions` | Live consumers in `BibleView.tsx`; left untouched |
| `loadDevotionNotes` / `saveDevotionNote` in `src/storage/index.ts` | Removed; `DEVOTION_NOTES_KEY` local constant and `devotionNotes` key in `STORAGE_KEYS` removed |
| `src/test/backup.test.ts` `devotionNotes` assertion | Removed to match the STORAGE_KEYS change |

---

## 2. New test coverage

| File | Tests | What is covered |
|---|---|---|
| `src/test/search.component.test.tsx` | 8 | 2-char threshold, no-call when query < 2 chars, 200-result cap + cap hint, result-click `navigateToBible(book, chapter)`, error panel on load failure, retry re-runs search |
| `src/test/hymns.component.test.tsx` | 7 | All-hymns default, Classic Hymns filter, Praise & Worship filter, filter + query narrows, clear filters restores all, saved state via rerender, Remove/Save button toggle |
| `src/test/plans.component.test.tsx` | 7 | `currentDay` = 1 when start = today, last day, clamps to last day for far-past start; `toggleChapter` completes day when all chapters checked, removes day when chapter unchecked; 0% / rounded% / 100% progress; cancel removes from storage and shows plan list |
| `src/test/academy.component.test.tsx` | 8 | Submit disabled before selection, enabled after; explanation visible after submit; next/finish shown after submit; score screen after all questions; retry resets to Q1 with submit disabled; completing first quiz saves lesson to storage; pre-completed lesson shown as done |
| `src/test/devotion.component.test.tsx` | 4 | SW title rendered as `<h1>` when `lang="sw"`; EN title as `<h1>` when `lang="en"`; SW reflection paragraph visible; EN fallback branch verified via `lang="en"` path |

**lang.test.ts corrupted-value tests:** Already present in baseline — no addition needed.

---

## 3. Docs refresh

- **README.md** — replaced stale scaffold text with accurate feature table, dev/build/test commands, PWA install instructions for Android, iOS and desktop, tech stack table, privacy note, Kiswahili review note. Under 150 lines.
- **docs/06-IMPLEMENTATION-STATUS-TRACKER.md** — added historical pre-build-notes header directing readers to `KIRO-PRODUCT-MATURITY-REPORT.md`.
- **KIRO-PRODUCT-MATURITY-REPORT.md** — added fix-run-d row in the post-Phase-6 runs table; updated test count from 130/18 to 190/26.

---

## 4. Verification

| Check | Result |
|---|---|
| `npx tsc -b` | exit 0 |
| `npx vitest run` | 190/190 passing (26 files) |
| `npm run build` | success |
| `dist/sw.js` | present |
| `dist/manifest.webmanifest` | present |
| No `coming soon` in `src/features/**` | confirmed (placeholders.test.ts green) |
| i18n parity | confirmed (i18n.test.ts green) |
