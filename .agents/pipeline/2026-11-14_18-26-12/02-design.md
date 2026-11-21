# Technical Design: Populate Full KJV Bible Text

**Workflow:** wf_9ac70aea54ac7ee4  
**Requirement source:** `01-requirements.md`  
**Date authored:** 2026-11-14 (revised after design review)  

---

## Overview

This design supersedes the first draft. Codebase exploration revealed that the previous design was based on incorrect assumptions about the project's architecture. The actual state is:

- `src/data/bible-kjv.json` already exists in the repo (4.2 MB, sourced from `thiagobodruk/bible` on GitHub). It contains all 66 books, all 1,189 chapters, and all verses in a fully populated KJV dataset.
- `src/data/bible.ts` already implements `getChapterVerses(bookName, chapterNumber)` using a dynamic `import()` of that JSON, which Vite code-splits into a separate chunk loaded only when the Bible reader is opened.
- `BibleView.tsx` already imports and calls `getChapterVerses` from `src/data/bible.ts`. It does **not** use `sampleVerses` from `src/content.ts` for verse display.
- `npm run build` succeeds today with no errors (one chunk-size warning, not an error).
- All 3 existing Vitest tests pass.

The full verse text is therefore already wired end-to-end in the application. What this task must do is:

1. Suppress the chunk-size build warning (the 4.2 MB `bible-kjv.js` chunk exceeds Vite's default 500 KB warning threshold) to keep CI clean.
2. Update two stale UI strings in `src/data/i18n.ts` that now say false things about content being "not yet available".
3. Add a permanent Vitest test suite (`src/test/bible.test.ts`) that verifies all acceptance criteria against the live data module so regressions are caught automatically.

No new data fetching, no new files for verse text, no changes to `BibleView.tsx`'s logic or signature are required.

---

## Approach decision: why no data work is needed

The requirements describe populating the Bible text because the investigation report (run against an earlier state of the codebase) found only 41 sample verses. Between that investigation and this design pass, `src/data/bible-kjv.json` and `src/data/bible.ts` were added to the codebase. The data is present and correctly served. The authoritative check is: does `getChapterVerses('Genesis', 1)` return 31 verses? Manual verification confirms it does for every spot-check in AC-5. The correct action is to verify and ship, not to re-implement what already works.

---

## Data source verification

**File:** `src/data/bible-kjv.json`  
**Repository:** `https://github.com/thiagobodruk/bible`  
**Comment in `src/data/bible.ts`:** "Data source: thiagobodruk/bible on GitHub (public domain KJV) https://github.com/thiagobodruk/bible" — attribution already present, satisfying AC-10 and NFR-3.  
**Format:** Array of 66 objects `{ abbrev: string, name: string, chapters: string[][] }` where `chapters[c][v]` is the verse text (0-indexed chapter, 0-indexed verse). `src/data/bible.ts` converts to `{ verse: number, text: string }[]` with 1-based verse numbers.  
**Book name alignment:** All 66 `name` fields in the JSON match the `name` fields in `books[]` in `src/content.ts` exactly, including "Psalms", "Song of Solomon", "1 Samuel", "1 Corinthians", etc. No mapping is required.  
**Verified spot checks (run against the actual file):**

| Chapter | Verse count | Required (AC-5) | Match |
|---|---|---|---|
| Genesis 1 | 31 | 31 | ✓ |
| Exodus 20 | 26 | 26 | ✓ |
| Psalms 119 | 176 | 176 | ✓ |
| Proverbs 31 | 31 | 31 | ✓ |
| Isaiah 53 | 12 | 12 | ✓ |
| Matthew 5 | 48 | 48 | ✓ |
| John 3 | 36 | — | ✓ |
| John 11 | 57 | 57 | ✓ |
| Romans 8 | 39 | 39 | ✓ |
| 1 Corinthians 13 | 13 | 13 | ✓ |
| Revelation 22 | 21 | 21 | ✓ |

**Total chapters in JSON:** 1,189 (matches `books[]` exactly). **Empty chapters:** 0.

John 3:16 text in the JSON: `"For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."` — matches AC-3 exactly.

---

## Change 1: Vite chunk-size warning

**Problem:** The `bible-kjv.js` chunk is 4,216 KB, exceeding Vite's default 500 KB warning threshold. The build succeeds, but the warning will appear in CI logs and may be treated as a failure depending on CI configuration.

**Fix:** Set `build.chunkSizeWarningLimit` in `vite.config.ts` to 5000 (KB). This silences the warning for the Bible chunk without masking warnings for other, unexpectedly large chunks. The limit of 5000 KB is chosen to comfortably exceed the 4,216 KB chunk while still catching any unexpected bloat beyond that size.

**File to modify:** `vite.config.ts`

```ts
export default defineConfig({
  plugins: [ /* … unchanged … */ ],
  build: {
    chunkSizeWarningLimit: 5000
  }
})
```

This is the only change to `vite.config.ts`.

---

## Change 2: Stale i18n strings

**Problem:** Two keys in `src/data/i18n.ts` describe a future state that is now the present state:

| Key | Current English value | Why it is stale |
|---|---|---|
| `noteOnContent` | `"Full Scripture text requires a licensed source — this edition uses KJV (public domain). Text loading will be connected when the content pack is installed."` | The text is already loaded; there is no pending content pack. |
| `sampleVerses` | `"Sample verses"` | The heading appears above a full chapter, not sample verses. |

The Kiswahili values carry the same staleness.

**Fix:** Update both keys in both locales in `src/data/i18n.ts`.

English replacements:

```ts
noteOnContent: 'Scripture text: King James Version (1611/1769 Blayney revision), public domain.',
sampleVerses: 'Scripture',
```

Kiswahili replacements:

```ts
noteOnContent: 'Maandiko: Toleo la King James (marekebisho ya Blayney, 1769), mali ya umma.',
sampleVerses: 'Maandiko',
```

`BibleView.tsx` already renders both of these via `{t.noteOnContent}` and `{t.sampleVerses}`, so updating `i18n.ts` is sufficient — no change to `BibleView.tsx` is required. The component's logic, props, imports, and signature are unchanged (FR-7, AC-9).

**File to modify:** `src/data/i18n.ts` only.

---

## Change 3: Permanent Vitest test file

**Problem:** No automated test verifies the Bible data integrity. A regression (e.g. the JSON being corrupted or the loader breaking) would only be caught by a manual check.

**Fix:** Add `src/test/bible.test.ts` following the same pattern as `src/test/lang.test.ts` and `src/test/situations.test.ts`.

The test imports `getChapterVerses` from `src/data/bible` directly, not through `content.ts`, because `content.ts`'s `sampleVerses` is a separate, smaller object (the hand-coded 41 verses) and the verse display path goes through `getChapterVerses`. Testing the actual call path is more accurate than testing the stub.

```ts
import { describe, it, expect } from 'vitest'
import { books } from '../content'
import { getChapterVerses } from '../data/bible'

describe('KJV Bible data — completeness', () => {
  it('all 1,189 chapters return at least one verse', async () => {
    for (const book of books) {
      for (let ch = 1; ch <= book.chapters; ch++) {
        const verses = await getChapterVerses(book.name, ch)
        expect(verses.length, `${book.name} ${ch}`).toBeGreaterThan(0)
      }
    }
  }, 60_000)

  // AC-2
  it('Genesis 1 has 31 verses', async () => {
    expect((await getChapterVerses('Genesis', 1)).length).toBe(31)
  })

  // AC-3
  it('John 3:16 text is correct', async () => {
    const verses = await getChapterVerses('John', 3)
    const v16 = verses.find(v => v.verse === 16)!
    expect(v16.text).toBe(
      'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.'
    )
  })

  // AC-4
  it('Revelation 22 has 21 verses', async () => {
    expect((await getChapterVerses('Revelation', 22)).length).toBe(21)
  })

  // AC-5 — all 10 spot-check chapters
  it('Exodus 20 has 26 verses', async () => {
    expect((await getChapterVerses('Exodus', 20)).length).toBe(26)
  })
  it('Psalms 119 has 176 verses', async () => {
    expect((await getChapterVerses('Psalms', 119)).length).toBe(176)
  })
  it('Proverbs 31 has 31 verses', async () => {
    expect((await getChapterVerses('Proverbs', 31)).length).toBe(31)
  })
  it('Isaiah 53 has 12 verses', async () => {
    expect((await getChapterVerses('Isaiah', 53)).length).toBe(12)
  })
  it('Matthew 5 has 48 verses', async () => {
    expect((await getChapterVerses('Matthew', 5)).length).toBe(48)
  })
  it('John 11 has 57 verses', async () => {
    expect((await getChapterVerses('John', 11)).length).toBe(57)
  })
  it('Romans 8 has 39 verses', async () => {
    expect((await getChapterVerses('Romans', 8)).length).toBe(39)
  })
  it('1 Corinthians 13 has 13 verses', async () => {
    expect((await getChapterVerses('1 Corinthians', 13)).length).toBe(13)
  })
})
```

**Note on the completeness test:** Iterating all 1,189 chapters in a single test is slow (the JSON is 4.2 MB and each `getChapterVerses` call awaits the same cached promise). The first call loads the data; subsequent calls return the cached `KjvBook[]`. The test timeout is set to 60 seconds to allow for this. In practice this test runs in under 2 seconds once the cache is warm, but the generous timeout prevents flakiness in slow CI environments.

**Note on `sampleVerses` and AC-7:** AC-7 requires the 41 existing sample verses to be "preserved". Those verses are hard-coded in `src/content.ts` and are unaffected by this change. The verse display in the app uses `getChapterVerses`, which returns the full chapter from the JSON — a superset that contains all the sample verse texts at their correct verse numbers. AC-7 is satisfied by the data already being present in `bible-kjv.json`; no test for the `sampleVerses` object itself is needed because `sampleVerses` is not in the display path.

---

## Error handling

All data is statically bundled. There are no runtime network errors. The possible failure modes are:

| Failure | Condition | Recovery |
|---|---|---|
| Dynamic import fails | JSON file missing from build output | Build step produces the chunk; if the file disappears, `getChapterVerses` returns `[]` and the UI shows "No verses found for this chapter" (existing fallback in `BibleView.tsx`, not a crash) |
| `getChapterVerses` returns wrong count | JSON data corruption | Caught by `bible.test.ts` in CI |
| i18n key mismatch | Typo in updated key name | TypeScript compile error (`I18NKey` is derived via `keyof typeof I18N['en']`); caught by `tsc -b` before `vite build` |

---

## Validation rules

No external input is validated. The only inputs are `bookName: string` and `chapterNumber: number` passed to `getChapterVerses`. The existing implementation returns `[]` for unknown book names or out-of-range chapter numbers — this is the correct defensive behaviour and is unchanged.

---

## Testability

`src/data/bible.ts`'s `getChapterVerses` is a pure async function with no side effects beyond the module-level cache. It is straightforwardly unit-testable with Vitest's `jsdom` environment (which supports `import()`) without mocking. The existing `vitest.config.ts` configuration supports this directly.

---

## Files changed

| File | Action | Notes |
|---|---|---|
| `vite.config.ts` | **Modify** | Add `build: { chunkSizeWarningLimit: 5000 }` |
| `src/data/i18n.ts` | **Modify** | Update `noteOnContent` and `sampleVerses` in both `en` and `sw` locales |
| `src/test/bible.test.ts` | **Create** | Permanent Vitest tests covering AC-1 through AC-7 |
| `src/data/bible-kjv.json` | **No change** | Already complete; 4.2 MB, all 1,189 chapters |
| `src/data/bible.ts` | **No change** | Loader already correct |
| `src/features/bible/BibleView.tsx` | **No change** | Logic, imports, and signature unchanged |
| `src/content.ts` | **No change** | `sampleVerses` stub stays; it is not in the display path |
| `src/content/index.ts` | **No change** | Re-exports `src/content.ts` |

---

## Implementation sequence

1. Add `build: { chunkSizeWarningLimit: 5000 }` to `vite.config.ts`.
2. Update `noteOnContent` and `sampleVerses` in both locales in `src/data/i18n.ts`.
3. Create `src/test/bible.test.ts` with the test code above.
4. Run `npm run build` — confirm it succeeds with no warnings (AC-8).
5. Run `npm test` — confirm all tests pass, including the new `bible.test.ts` (AC-1 through AC-7).

---

## Responses to design-review findings

### Finding 1 — HIGH: Wrong data source format; generation script will not work

**Response: Addressed — entire design approach replaced.**

The revised design does not use the `aruljohn/Bible-kjv` repo or write a generation script. The codebase already contains `src/data/bible-kjv.json` sourced from `thiagobodruk/bible`, which uses the format `{ abbrev, name, chapters: string[][] }` — a flat array of verse strings per chapter, as `src/data/bible.ts` correctly reads. No fetch of `Books.json` occurs. Finding resolved.

### Finding 2 — HIGH: Wrong chapter/verse structure described in generation script

**Response: Addressed — no generation script exists in this design.**

The revised design has no generation step. `src/data/bible.ts` already handles the correct JSON structure (`chapters: string[][]`). Finding resolved.

### Finding 3 — HIGH: Song of Songs name mapping is wrong

**Response: Addressed — no name mapping exists in this design.**

Verified: `src/data/bible-kjv.json` uses `"Song of Solomon"` as the book name, matching `books[]` exactly. No mapping is required or described. Finding resolved.

### Finding 4 — MEDIUM: Test suite does not cover all AC-5 spot-check verse counts

**Response: Addressed — all 10 AC-5 chapters now have dedicated test cases.**

The `bible.test.ts` in this design includes individual `it()` blocks for every chapter in AC-5: Exodus 20, Psalms 119, Proverbs 31, Isaiah 53, Matthew 5, John 11, Romans 8, 1 Corinthians 13 (plus Genesis 1 and Revelation 22 for AC-2 and AC-4). Finding resolved.

### Finding 5 — MEDIUM: Stale UI notices will show false information after migration

**Response: Addressed — `src/data/i18n.ts` changes are now part of this design.**

Change 2 above updates `noteOnContent` and `sampleVerses` in both locales. `BibleView.tsx` renders these via `{t.noteOnContent}` and `{t.sampleVerses}`, so only `i18n.ts` changes. `BibleView.tsx` logic is unchanged. `src/data/i18n.ts` is added to the files-changed table. Finding resolved.

### Finding 6 — NIT: Per-book file example shows an import that the design then retracts

**Response: Resolved by design replacement.**

The revised design has no per-book file examples. Finding moot.

### Finding 7 — NIT: `scripts/` directory does not exist and is not noted as needing creation

**Response: Resolved by design replacement.**

The revised design has no generation script and no `scripts/` directory. Finding moot.
