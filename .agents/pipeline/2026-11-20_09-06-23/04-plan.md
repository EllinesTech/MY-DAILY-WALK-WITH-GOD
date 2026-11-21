# Implementation Plan — Compact Footer with Daily Verse

All commands run from the repo root: `/home/redmask/Projects/MY-DAILY-WALK-WITH-GOD`.
Test command: `npm test` (vitest run, jsdom, `src/**/*.test.{ts,tsx}`). Build: `npm run build` (`tsc -b && vite build`).

- [x] 1. Add the flat-verse accessor to `src/data/bible.ts`.
      Export `interface FlatVerse { book: string; chapter: number; verse: number; text: string }` and
      `async function getAllVersesFlat(): Promise<FlatVerse[]>` that calls the existing `loadBibleData()`
      (module memo `cachedData`), walks `book.chapters[chapterIdx][verseIdx]` in book/chapter/verse order,
      and returns the flat array. Add a second module-level memo `let cachedFlat: FlatVerse[] | null = null`
      so the walk runs once per session, mirroring `cachedData`. Leave `getChapterVerses` untouched.
      Files: `src/data/bible.ts`
      Verify: `npm test -- src/test/dailyVerse.test.ts` after item 5, or temporarily `npm run build` — compiles clean.

- [x] 2. Create the pure date-seeded selector `src/utils/dailyVerse.ts`.
      Export:
      - `dateSeed(dateStr: string): number` — FNV-1a 32-bit: start `h = 0x811c9dc5`, per char `h = (h ^ code) * 16777619`, return `h >>> 0`.
      - `pickDailyIndex(dateStr: string, total: number): number` — validate `dateStr` against `/^\d{4}-\d{2}-\d{2}$/` and `total > 0`, else throw `RangeError` (never caught anywhere downstream); return `dateSeed(dateStr) % total`.
      - `todayKey(now: Date = new Date()): string` — build `'YYYY-MM-DD'` manually from `getFullYear()/getMonth()/getDate()` with zero-padding (no `toLocaleDateString`).
      Files: `src/utils/dailyVerse.ts`
      Verify: `npm run build` compiles; unit tests arrive in item 5.

- [x] 3. Create the component `src/components/layout/DailyVerse.tsx`.
      `export function DailyVerse({ now }: { now?: Date })` with optional `now` (default `new Date()`) as test injection.
      State: `{ status: 'loading' } | { status: 'ok', verse: FlatVerse } | { status: 'error' }`; loading and error both render `null`;
      on error one `console.warn('Daily verse unavailable', err)`.
      Mount effect: do NOT fetch immediately. Schedule the resolve via `requestIdleCallback(start, { timeout: 3000 })`
      when available, else `setTimeout(start, 2000)`; clean up with `cancelIdleCallback`/`clearTimeout` and a `cancelled` flag.
      Resolution: `const key = todayKey(now)`; try `sessionStorage.getItem('daily-verse:' + key)` (hit short-circuits the fetch);
      otherwise `const flat = await getAllVersesFlat()`, take `flat[pickDailyIndex(key, flat.length)]`,
      `sessionStorage.setItem('daily-verse:' + key, JSON.stringify(pick))`. Wrap `getItem`, `setItem`, and the fetch
      in ONE try/catch; do NOT catch the `RangeError` from `pickDailyIndex` (per design, it must fail loudly).
      Empty flat list → error state.
      Render on success, a single block-level `<p>` (no wrapper div):
      ```tsx
      <p className="footer-verse" title={verse.text}>
        <span className="footer-verse-ref">{verse.book} {verse.chapter}:{verse.verse}</span>
        <span className="footer-verse-text">{verse.text}</span>
      </p>
      ```
      Files: `src/components/layout/DailyVerse.tsx`
      Verify: `npm run build` compiles; component test in item 5.

- [x] 4. Restructure the footer in `src/components/layout/AppShell.tsx` and compact the footer CSS in `src/styles.css`.
      AppShell: add `import { DailyVerse } from './DailyVerse'`; footer becomes a column with a `<div>` wrapper
      (NOT `<p>` — the component renders the only `<p>`):
      ```tsx
      <footer className="footer">
        <div className="footer-verse-line"><DailyVerse /></div>
        <div className="footer-row"> ...existing wordmark/seps/tagline/credit, verbatim... </div>
      </footer>
      ```
      styles.css `.footer` block (currently lines 655–665): keep `flex-shrink: 0`, `margin-top: auto`, `border-top`,
      `display: flex`, `align-items: center`, `background: var(--bg)`; change to `flex-direction: column; gap: 2px; padding: 4px 12px;`
      and remove `justify-content: center` and the old `gap: 10px`.
      `.footer-wordmark`: `height: 18px` → `14px`.
      Add new rules:
      - `.footer-verse-line { min-height: 12px; margin: 0; }`
      - `.footer-verse { display: flex; align-items: baseline; gap: 6px; font-size: 9px; font-style: italic; min-width: 0; margin: 0; }`
      - `.footer-verse-text { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }`
      - `.footer-verse-ref { font-style: normal; font-weight: 600; color: var(--gold); flex-shrink: 0; }`
      Mobile query at ~line 926: replace `.footer { gap: var(--space-2); padding: 5px 12px; }` with `.footer { gap: 2px; padding: 4px 12px; }`; keep `.footer-tagline { font-size: 7.5px; }`.
      Files: `src/components/layout/AppShell.tsx`, `src/styles.css`
      Verify: `npm run build` succeeds; `npm test` existing suite stays green.

- [x] 5. Add tests in `src/test/dailyVerse.test.ts` (+ component test in `src/test/dailyVerse.component.test.tsx` if a .tsx file is cleaner for JSX).
      Unit (design's Testability items 1–4):
      - `pickDailyIndex('2026-11-20', 31102)` stable across repeated calls and within `[0, total)` over a range of dates.
      - Determinism: same call twice equal; smoke: `pickDailyIndex('2026-11-20', 31102) !== pickDailyIndex('2026-11-21', 31102)` (values derived from the implementation, not hardcoded — compute both, assert; if they collide pick two adjacent dates that don't, but assert distinctness of at least one adjacent pair over a week span).
      - `todayKey(new Date(2026, 10, 5)) === '2026-11-05'`.
      - `pickDailyIndex` throws `RangeError` for `'2026/11/20'`, `''`, and `total = 0`.
      Integration with real JSON (item 5 of design): `getAllVersesFlat()` resolves with length > 31,000; every entry has non-empty `text` and `book` present in the 66 book names (compare against `books` from `src/content.ts`); memoization: a second call returns the same array reference.
      Component test (jsdom, Testing Library): render `<DailyVerse now={new Date(2026, 10, 20)} />`
      (mock/stub `requestIdleCallback` absent so the 2 s `setTimeout` path runs; use `vi.useFakeTimers` + `advanceTimersByTimeAsync(2500)`,
      and mock `sessionStorage` to throw so the fetch path always runs); await the verse text; assert reference matches `/^[\w ]+ \d+:\d+$/`
      style (Book Chapter:Verse); render a fresh component with the same `now` and assert the same reference (AC5).
      AC6 mechanical check: a test reads `src/utils/dailyVerse.ts` and `src/components/layout/DailyVerse.tsx` with `fs.readFileSync`
      (resolve paths from `import.meta.url`/`__dirname` equivalent) and fails if any string literal exceeds 80 chars or contains
      a verse substring (`"For God so loved"`, `"In the beginning"`).
      Files: `src/test/dailyVerse.test.ts` (and/or `src/test/dailyVerse.component.test.tsx`)
      Verify: `npm test` — all new tests pass and the existing suite (bible, date, situations, lang) stays green.

- [x] 6. Final verification pass.
      Run `npm run build` (tsc + vite, must succeed) and `npm test` (full suite green). Quick manual smoke via
      `npm run dev` if desired: footer shows wordmark row immediately, verse line appears shortly after, no layout jump.
      Files: none
      Verify: `npm run build && npm test` both exit 0.

## Digest

- `src/data/bible.ts` — add `FlatVerse` interface + `getAllVersesFlat()` with `cachedFlat` memo, after `getChapterVerses` (file is 38 lines; current exports `VerseEntry`, `getChapterVerses`; internal `loadBibleData` + `cachedData`). Covered by new `src/test/dailyVerse.test.ts` integration tests; existing `src/test/bible.test.ts` covers `getChapterVerses` (all 1,189 chapters > 0 verses) and passes today.
- `src/utils/dailyVerse.ts` — new file; `dateSeed`, `pickDailyIndex`, `todayKey`. Follows the utility style of `src/utils/date.ts`. Covered by new unit tests.
- `src/components/layout/DailyVerse.tsx` — new file. Pattern reference: existing components under `src/components/` (React 18, function components, plain CSS classes). No `.test.tsx` exists yet in the repo; the new one is the first — vitest config (`vitest.config.ts`) already includes `src/**/*.test.tsx` and loads `@vitejs/plugin-react`, jsdom env, setup `src/test/setup.ts` (`@testing-library/jest-dom`).
- `src/components/layout/AppShell.tsx` — footer JSX currently lines 33–43; insert `<div className="footer-verse-line"><DailyVerse /></div>` before `.footer-row`, keep all existing footer content verbatim.
- `src/styles.css` — `.footer` block at lines 655–665 (verified contents above); `.footer-wordmark` at 671–675 (`height: 18px`); mobile `.footer` override at line 926.
- `src/test/dailyVerse.test.ts` (+ component `.test.tsx`) — new tests per design Testability items 1–7.

Verified today: `npm test` infrastructure exists (vitest 5, jsdom, Testing Library in devDependencies, config in place). Build/test commands come from `package.json` scripts: `npm test`, `npm run build`.
