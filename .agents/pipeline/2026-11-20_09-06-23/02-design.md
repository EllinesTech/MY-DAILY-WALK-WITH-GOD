# Technical Design: Compact Nav Footer with Daily Verse (Revision 1)

## Overview

This change touches three layers: a data-access addition in `src/data/bible.ts` (a cached flat verse list), a new pure date-seeded selector plus helpers in `src/utils/dailyVerse.ts`, and a new `DailyVerse` component rendered inside the existing `<footer>` of `src/components/layout/AppShell.tsx`, with CSS compaction of the footer block in `src/styles.css`. All verse text continues to come exclusively from `src/data/bible-kjv.json` via the existing dynamic-import loader; no verse data is duplicated anywhere. The stack is locked: React 18 + TypeScript, plain CSS (`src/styles.css`), Vitest + Testing Library (jsdom) — exactly what the project already uses.

This is a revision of the previously reviewed design; see "Review responses" at the end for the disposition of each finding.

## Data layer — `src/data/bible.ts`

**New export: `getAllVersesFlat()`** (the public `getChapterVerses` API is unchanged):

```ts
export interface FlatVerse {
  book: string        // e.g. "John" — matches JSON book.name
  chapter: number      // 1-indexed
  verse: number        // 1-indexed
  text: string
}
export async function getAllVersesFlat(): Promise<FlatVerse[]>
```

It calls the existing `loadBibleData()` (module-level `cachedData` memo), walks `data[book].chapters[chapterIdx][verseIdx]` in book/chapter/verse order, and returns the flat array (exactly 31,102 entries; 66 books; no empty chapters — verified against the JSON by the reviewer and by the existing `bible.test.ts` "all 1,189 chapters return at least one verse" test). A second module-level memo `cachedFlat: FlatVerse[] | null` caches the walk so it runs once per session, mirroring the existing `cachedData` pattern. Book names already match `src/content.ts` names, so no mapping is needed.

## Pure selector — new file `src/utils/dailyVerse.ts`

```ts
export function dateSeed(dateStr: string): number        // FNV-1a 32-bit
export function pickDailyIndex(dateStr: string, total: number): number  // seed % total
export function todayKey(now: Date = new Date()): string  // 'YYYY-MM-DD', local time
```

- Hash: FNV-1a 32-bit (`h = (h ^ code) * 16777619`), starting at `0x811c9dc5`, final `h >>> 0`. Chosen over `Math.random` (non-deterministic) and `Date.now() % n` (poor spread across adjacent dates). Index is `seed % total`.
- Validation: `pickDailyIndex` throws `RangeError` if `dateStr` does not match `/^\d{4}-\d{2}-\d{2}$/` or `total <= 0`. **This throw is never caught anywhere** — `todayKey()` always emits a matching string, so it is unreachable in production; it exists to fail loudly in dev/test. The implementer must NOT wrap it in the component's try/catch (which covers only the async data load).
- `todayKey` builds the string manually from `getFullYear()/getMonth()/getDate()` with zero-padding (deterministic across locales and testable with a fixed `Date`, unlike `toLocaleDateString`).

## Component — new file `src/components/layout/DailyVerse.tsx`

```tsx
export function DailyVerse({ now }: { now?: Date })
```

- `now` is an optional prop (default `new Date()`) purely as a test injection point.
- **Deferred load (revision):** the 4 MB Bible chunk must not compete with initial app JS/CSS. The mount effect does not call `getAllVersesFlat()` immediately; it schedules it at browser idle:

```ts
useEffect(() => {
  let cancelled = false
  const start = () => { void resolveVerse() }
  const idle = typeof window !== 'undefined' && 'requestIdleCallback' in window
    ? (window as any).requestIdleCallback(start, { timeout: 3000 })
    : window.setTimeout(start, 2000)
  const cancel = () => {
    cancelled = true
    if (idle !== undefined && typeof idle === 'number') {
      if ('cancelIdleCallback' in window) (window as any).cancelIdleCallback(idle)
      else clearTimeout(idle)
    }
  }
  return cancel
}, [])
```

  (Exact shape may be simplified by the implementer, but the contract is: **the chunk request begins at idle / after ~2 s fallback, never at mount.** The `requestIdleCallback` timeout of 3000 ms bounds the worst case so the verse still appears promptly on a busy main thread.)
- Resolution: compute `const key = todayKey(now)`, try `sessionStorage.getItem('daily-verse:' + key)` (cache hit short-circuits the chunk fetch entirely within the session); otherwise `await getAllVersesFlat()`, pick `flat[pickDailyIndex(key, flat.length)]`, and `sessionStorage.setItem` the pick. **Both `getItem` and `setItem` are wrapped in the same try/catch as the fetch** (sessionStorage can throw, e.g. privacy mode); a storage failure is swallowed exactly like a load failure.
- State: `{ status: 'loading' } | { status: 'ok', verse: FlatVerse } | { status: 'error' }`. Loading and error both render `null`; on error a single `console.warn('Daily verse unavailable', err)` is emitted. The verse is decorative; a failed chunk fetch (offline PWA edge case) must not break the footer or the page, and no retry makes sense at this severity.
- Renders (single block-level `<p>`, no wrapper in the parent — see Layout):

```tsx
<p className="footer-verse" title={verse.text}>
  <span className="footer-verse-ref">{verse.book} {verse.chapter}:{verse.verse}</span>
  <span className="footer-verse-text">{verse.text}</span>
</p>
```

Reference format `Book Chapter:Verse` per FR2. The `title` attribute exposes the full text on hover when the line truncates.

## Layout — `src/components/layout/AppShell.tsx`

The footer becomes a two-row column. **The verse line wrapper is a `<div>`, not a `<p>`** (a `<p>` cannot contain the `<p>` that `DailyVerse` renders; nested paragraphs auto-close in the HTML parser and break the layout-shift reservation):

```tsx
<footer className="footer">
  <div className="footer-verse-line"><DailyVerse /></div>
  <div className="footer-row">
    <img src={wordmarkSrc} alt="My Daily Walk With God" className="footer-wordmark" />
    <span className="footer-sep">·</span>
    <span className="footer-tagline">Read His Word · Sing His Praise · Pray Without Ceasing · Grow Every Day</span>
    <span className="footer-sep">·</span>
    <span className="footer-credit">Built by <a href="https://tech.ellines.co.ke" target="_blank" rel="noopener noreferrer">Ellines Tech</a></span>
  </div>
</footer>
```

All existing footer content is preserved verbatim. One block-level `<p>` inside one block-level `<div>` is valid HTML.

## CSS — `src/styles.css`

Changes to the footer block (current lines ~655–700) and the mobile query (~line 926):

- `.footer`: set `flex-direction: column; gap: 2px; padding: 4px 12px;` (was row, `6px 20px`). **Keep** the existing `display: flex`, `align-items: center` (with column direction this is now the horizontal centering of both rows — load-bearing), `flex-shrink: 0`, `margin-top: auto`, `border-top`, and `background: var(--bg)`. Remove only the old row-axis `justify-content: center` and `gap: 10px` (spacing between the wordmark/tagline is now carried by `.footer-row`'s own `gap: 8px`).
- `.footer-wordmark`: `height: 14px` (was 18).
- `.footer-verse-line`: `min-height: 12px; margin: 0;` — reserves the row during the deferred load so no layout shift when the verse resolves.
- `.footer-verse`: `display: flex; align-items: baseline; gap: 6px; font-size: 9px; font-style: italic; min-width: 0; margin: 0;` with `.footer-verse-text { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }` and `.footer-verse-ref { font-style: normal; font-weight: 600; color: var(--gold); flex-shrink: 0; }`.
- **Mobile media query (existing block at ~line 926): replace `.footer { gap: var(--space-2); padding: 5px 12px; }` with `.footer { gap: 2px; padding: 4px 12px; }`** so the compacted column spacing is identical on mobile (NFR2) and the old 8 px gap doesn't fight the new 2 px one. Keep the existing `.footer-tagline { font-size: 7.5px; }`. The verse text keeps `nowrap` + ellipsis on narrow widths (graceful truncation per NFR2); `.footer-row` wraps as it already does.

Net footer height target: ~30 px total (was ~34–40 px) with visibly tighter padding. AC1 is verified by style inspection (padding/height values) rather than pixel measurement.

## Files to modify/create

| File | Change |
|---|---|
| `src/data/bible.ts` | Add `FlatVerse`, `getAllVersesFlat()` with `cachedFlat` memo |
| `src/utils/dailyVerse.ts` | New: `dateSeed`, `pickDailyIndex`, `todayKey` |
| `src/components/layout/DailyVerse.tsx` | New: resolving component with idle-deferred load |
| `src/components/layout/AppShell.tsx` | Insert verse line (div wrapper), restructure footer to column |
| `src/styles.css` | Compact `.footer` block; add verse styles; update mobile query |
| `src/test/dailyVerse.test.ts` | New unit + integration tests (below) |

## Error handling summary

| Operation | Failure condition | Disposition |
|---|---|---|
| `import('./bible-kjv.json')` inside `getAllVersesFlat` | Chunk fetch fails (offline, blocked) | Recoverable: component error state, renders `null`, `console.warn`, footer/page unaffected |
| `sessionStorage.getItem/setItem` | Privacy mode / storage full | Recoverable: swallowed by the same try/catch; determinism comes from the seed, not storage |
| `pickDailyIndex` validation | Bad date string or `total <= 0` | Fatal, never caught: unreachable in production (`todayKey` always emits valid), fails loudly in dev/test |
| Empty flat list | Only if import produced empty data | Same as fetch failure: error state, renders `null` |

## Edge cases

- **Deferred-load window**: the footer shows the wordmark row immediately; the verse appears once the idle callback fires and the chunk resolves. The `min-height` reservation prevents a height jump.
- **Midnight rollover while the tab is open**: the verse updates only on next mount (reload). FR3 requires per-day determinism, not live rollover; a midnight `setInterval` is rejected as unnecessary complexity. Accepted behavior.
- **Very long verses** (e.g. Esther 8:9): single-line ellipsis + `title`.
- **SSR**: none (Vite SPA), so `new Date()` in the effect is safe.
- **Collisions**: FNV-1a over consecutive dates gives a near-uniform mapping over 31,102 bins; adjacent-day collisions are possible but rare, and the determinism test does not depend on their absence.

## Testability

Unit/integration in new `src/test/dailyVerse.test.ts`:

1. `pickDailyIndex('2026-11-20', 31102)` is stable across repeated calls (AC3), and the index is within `[0, total)` for a range of dates.
2. Adjacent days map through the implementation's own computed values; assert `pickDailyIndex('2026-11-20', n) === pickDailyIndex('2026-11-20', n)` (determinism) and, as a smoke assertion, `select('2026-11-20', n) !== select('2026-11-21', n)` — derived from the implementation, not hardcoded (AC4).
3. `todayKey(new Date(2026, 10, 5)) === '2026-11-05'` (zero-padding, local fields).
4. `pickDailyIndex` throws `RangeError` for `'2026/11/20'`, `''`, and `total = 0`.
5. Integration with the real JSON: `getAllVersesFlat()` resolves > 31,000 verses; `flat[pickDailyIndex(todayKey(), flat.length)]` has non-empty `text` and a `book` among the 66 names (FR4/FR5).
6. Component test (jsdom): render `<DailyVerse now={fixedDate} />`, await the verse text, assert reference shape `/^\d? ?[\w ]+ \d+:\d+$/`; re-render a fresh component with the same `now` and assert the same reference (AC5).
7. **AC6 mechanical check (revision):** a test reads the source of `src/utils/dailyVerse.ts` and `src/components/layout/DailyVerse.tsx` (via `fs.readFileSync` relative to the test file) and fails if any string literal in them exceeds 80 characters or matches a sample verse substring (e.g. `"For God so loved"`, `"In the beginning"`). This mechanically enforces "no verse text outside bible-kjv.json" for the new files, satisfying AC6's "test or grep check".

Existing suite (`npm test` → `vitest run`) must stay green (AC7).

## Review responses

- **Finding 1 (HIGH — nested `<p>`):** Addressed. The parent wrapper is now `<div className="footer-verse-line">`; `DailyVerse` renders the only `<p>`. Valid HTML, layout reservation intact.
- **Finding 2 (MEDIUM — AC6 unenforced):** Addressed. Testability item 7 adds a mechanical source-scan test (long-string-literal + verse-substring check) instead of "enforced by review".
- **Finding 3 (MEDIUM — 4 MB chunk on every load):** Addressed. `DailyVerse` now starts `getAllVersesFlat()` at `requestIdleCallback` (fallback `setTimeout` 2 s, idle timeout 3 s), so the chunk request begins at idle, not at mount; the sessionStorage cache also short-circuits re-resolution within a session. The remaining first-visit cost is the accepted price of FR5 (no duplicate data).
- **Finding 4 (NIT — RangeError disposition):** Addressed. Stated explicitly in the selector section and the error-handling table: the `RangeError` is never caught; it is unreachable in production and fails loudly in dev/test; the implementer must not wrap it in the component's try/catch.
- **Finding 5 (NIT — unstated `align-items: center`):** Addressed. The CSS section now lists exactly what `.footer` keeps (`align-items: center` as the horizontal centering of both rows, `margin-top: auto`, `border-top`, `background`) and what is removed (`justify-content: center`, old `gap: 10px`).
- **Finding 6 (NIT — mobile gap/padding conflict):** Addressed. The mobile query's `.footer` rule is updated to `gap: 2px; padding: 4px 12px;` matching desktop, per the fix.
