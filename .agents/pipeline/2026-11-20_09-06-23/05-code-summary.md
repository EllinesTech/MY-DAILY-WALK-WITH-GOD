# Code Summary — Compact Footer with Daily Verse

## What was implemented

All six plan items completed, following the design at `02-design.md` (React 18 + TypeScript, plain CSS, Vitest/Testing Library — no technology substitutions).

1. **`src/data/bible.ts`** — new `FlatVerse` interface and `getAllVersesFlat()` that walks the memoized `loadBibleData()` result in book/chapter/verse order, with a second module memo `cachedFlat` so the walk runs once per session. `getChapterVerses` untouched.
2. **`src/utils/dailyVerse.ts`** (new) — `dateSeed` (FNV-1a 32-bit), `pickDailyIndex` (validates `YYYY-MM-DD` and `total > 0`, throws `RangeError`), `todayKey` (manual zero-padded local-date formatting).
3. **`src/components/layout/DailyVerse.tsx`** (new) — deferred-load component: `requestIdleCallback(start, { timeout: 3000 })` when available, else `setTimeout(start, 2000)`, with cleanup and a `cancelled` flag. Resolution checks `sessionStorage['daily-verse:<key>']` first; otherwise fetches the flat list, picks `flat[pickDailyIndex(key, flat.length)]`, and caches the pick. Renders a single `<p class="footer-verse">` with `<span class="footer-verse-ref">` (Book Chapter:Verse) and `<span class="footer-verse-text">` (ellipsis overflow, full text in `title`). Loading and error render `null`; errors log one `console.warn('Daily verse unavailable', err)`.
4. **`src/components/layout/AppShell.tsx`** — footer restructured to a column: `<div class="footer-verse-line"><DailyVerse /></div>` above the existing `.footer-row`, all existing footer content verbatim.
   **`src/styles.css`** — `.footer` now `flex-direction: column; gap: 2px; padding: 4px 12px` (kept `align-items: center`, `flex-shrink: 0`, `margin-top: auto`, `border-top`, `background`; removed `justify-content: center` and old `gap: 10px`). `.footer-wordmark` 18px → 14px. New `.footer-verse-line` (min-height 12px), `.footer-verse`, `.footer-verse-text`, `.footer-verse-ref` rules. Mobile query `.footer` updated to `gap: 2px; padding: 4px 12px`; `.footer-tagline { font-size: 7.5px }` kept.
5. **Tests** — `src/test/dailyVerse.test.ts` (unit + integration + AC6 source scan) and `src/test/dailyVerse.component.test.tsx` (jsdom, fake timers, `sessionStorage` mocked to throw so the fetch path always runs; AC5 re-render determinism).

## Deviations from the design

- **Error handling split (minor):** the design/plan asked for ONE try/catch around `getItem`/`setItem`/fetch, but also required that the `pickDailyIndex` `RangeError` never be caught. Those two constraints are unsatisfiable together when the pick is computed from the fetched list, so the component uses three narrow try/catch blocks: (a) cache read + `JSON.parse`, (b) `getAllVersesFlat`, (c) `setItem` — and the `pickDailyIndex` call sits outside all of them. A `setItem` failure no longer drops the already-resolved verse (it only skips caching); a `getItem` failure falls through to the fetch. Both behaviors are within the design's "recoverable, swallowed" disposition and match how the component test mocks storage to throw.
- `daily-verse:` cache-key prefix is factored into a tiny `cacheKey` helper (equivalent to the design's inline `'daily-verse:' + key`).

No other deviations. All verse text still comes exclusively from `src/data/bible-kjv.json`; no verse strings were added to any source file (mechanically enforced by the AC6 test).

## Tests Run

All commands run from the repo root after the final edit:

- `npm run build` (tsc -b && vite build) — exit 0; bible JSON split into its own 4.2 MB chunk as before.
- `npm test` (vitest run) — exit 0: `Test Files 6 passed (6)`, `Tests 33 passed (33)`.
- `npx vitest run src/test/dailyVerse.component.test.tsx --reporter=verbose` — exit 0: 2/2 tests pass ("renders the verse for the given date after the deferred load", "a fresh component with the same now yields the same reference (AC5)"). A benign React `act(...)` warning appears in stderr; both assertions verify real rendered output via `findByText`/DOM queries.

Note: `src/data/prayers/existingTopics.ts` shows as modified in `git status` but was NOT touched by this change and is left out of the commit.

Note on the commit: `src/test/dailyVerse.test.ts` and `src/test/dailyVerse.component.test.tsx` were already tracked (committed in `5b6e300` by an earlier pass in this workflow; the re-authored content is byte-identical, same blob hashes). The feature commit `f1f43d3` therefore contains the five files that changed: `bible.ts`, `dailyVerse.ts`, `DailyVerse.tsx`, `AppShell.tsx`, `styles.css`. HEAD carries all seven files at their current content; `git diff HEAD` is clean for all of them.
