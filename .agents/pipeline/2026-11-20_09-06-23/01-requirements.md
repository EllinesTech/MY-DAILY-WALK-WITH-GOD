# Requirements: Compact Nav Footer with Daily Verse

## Summary
Shrink the existing footer inside the navigation bar (`src/components/layout/AppShell.tsx`) and add a daily Bible verse to it. The verse is selected pseudo-randomly, seeded by the current date, so every visitor sees the same verse all day and a new verse each day. The verse text and reference (e.g. "John 3:16") come from the existing KJV dataset (`src/data/bible-kjv.json` via `src/data/bible.ts`); no verse text is duplicated or re-fetched.

## Functional Requirements
- FR1: The footer rendered in `AppShell.tsx` becomes visually smaller/more compact (reduced padding/height, smaller text; exact values are a design decision). All existing footer content (wordmark, tagline, credit link) remains present but condensed.
- FR2: The footer displays a Bible verse: verse text plus its reference in `Book Chapter:Verse` form (e.g. `John 3:16 — For God so loved...`). Reference and text are shown together.
- FR3: Verse selection is seeded by the current local calendar date (`YYYY-MM-DD`, local time) so the selection is deterministic: all page loads within the same day show the same verse; the verse changes on the next day. It must not change on every page load or per session.
- FR4: Selection covers the whole Bible (all 66 books / 31,102 verses) using a uniform index derived from the date seed (e.g. hash of date string → index over the verse list), not a hand-picked subset.
- FR5: The verse data is read from the existing `bible-kjv.json` / `bible.ts` loader. No new verse data files, no embedded verse arrays, no network fetch.
- FR6: Since `getChapterVerses` is async, the daily verse component renders gracefully while loading (e.g. placeholder or nothing) and shows the verse once resolved; a data-load failure must not break the footer or the page.

## Non-Functional Requirements
- NFR1: The daily-verse selection function is pure and unit-testable given a date string (determinism is verifiable without rendering).
- NFR2: Footer compaction must not break existing layout responsiveness; the footer still fits on narrow (mobile) widths, with the verse wrapping or truncating gracefully rather than overflowing.

## Acceptance Criteria
1. AC1: The rendered footer is measurably smaller than before (reduced height/padding; verified by inspection or DOM/style assertion) and still shows the wordmark, tagline content (possibly shortened), and the credit link.
2. AC2: The footer shows a verse and its reference in `Book Chapter:Verse` form, sourced from the KJV dataset.
3. AC3: Given a fixed date, the selection function returns the same verse on repeated calls (unit test).
4. AC4: Two different dates yield (with overwhelming likelihood) different verses — more precisely: the selection is a pure function of the date string, so a test asserting `select(dateA) === select(dateA)` and that the mapping is stable across days (e.g. `select("2026-11-20") !== select("2026-11-21")` for at least the seeded implementation's actual values, asserted from the implementation rather than hardcoded) passes.
5. AC5: Reloading the page on the same day shows the same verse (manual check or integration test with mocked date).
6. AC6: No verse text exists outside `src/data/bible-kjv.json` in application source (test or grep check).
7. AC7: Existing test suite (`vitest run`) still passes, including any new unit test for the daily-verse selector.

## Out of Scope
- Any change to verse data content or the `bible.ts` loader's public API (a small internal export may be added if needed, e.g. access to the flat verse list).
- User-configurable verse, favorites, or verse history.
- Localization of the reference format.
- Any changes outside the footer/nav area.

## Assumptions
- "Nav bar footer" means the `<footer>` inside `src/components/layout/AppShell.tsx` (the only footer in the codebase).
- "Randomly once per day" means deterministic per calendar day, local timezone; no persistence needed beyond the date seed.
- The verse may replace or sit alongside the tagline in the compact footer; keeping all existing elements is required, but the design may shorten the tagline. The full tagline can move or be dropped only if design review confirms; default is to keep it.
- Tests use vitest (already configured).
