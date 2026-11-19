# Implementation Plan

## Summary

Three targeted changes: silence the Vite chunk-size warning, correct two stale UI strings, and add a permanent test suite that verifies Bible data integrity. No data files, no component logic, and no build infrastructure change beyond the three files listed.

---

- [x] 1. Silence the Vite chunk-size warning.
      Add `build: { chunkSizeWarningLimit: 5000 }` to the existing `defineConfig` call.
      `vite.config.ts` already has `plugins: [react(), VitePWA(...)]` and nothing else in the config object; add `build` as a sibling key.
      Files: `vite.config.ts`
      Verify: `npm run build` — exits 0, no "chunk size" warning in stdout/stderr.

- [x] 2. Update the two stale i18n strings in both locales.
      In `src/data/i18n.ts`, under `en`, replace:
        - `noteOnContent`: `'Full Scripture text requires a licensed source — this edition uses KJV (public domain). Text loading will be connected when the content pack is installed.'`
          → `'Scripture text: King James Version (1611/1769 Blayney revision), public domain.'`
        - `sampleVerses`: `'Sample verses'`
          → `'Scripture'`
      Under `sw`, replace:
        - `noteOnContent`: `'Maandiko kamili yanahitaji chanzo chenye leseni — toleo hili linatumia KJV (mali ya umma). Upakiaji wa maandishi utaunganishwa wakati kifurushi cha maudhui kitakapowekwa.'`
          → `'Maandiko: Toleo la King James (marekebisho ya Blayney, 1769), mali ya umma.'`
        - `sampleVerses`: `'Mstari wa mfano'`
          → `'Maandiko'`
      No changes to key names; TypeScript's `I18NKey` derivation stays intact.
      Files: `src/data/i18n.ts`
      Verify: `npm test` — all existing tests pass (the `lang.test.ts` suite checks that `en` and `sw` have matching keys; a key-name typo would fail it). `npm run build` exits 0 (TypeScript catches any `I18NKey` mismatch at compile time).

- [x] 3. Create the Bible data integrity test suite.
      Create `src/test/bible.test.ts` following the same import style as `src/test/situations.test.ts` and `src/test/lang.test.ts`. The file must contain exactly the tests described in Change 3 of the design:
      — One describe block `'KJV Bible data — completeness'`
      — Completeness test iterating all 1,189 chapters (timeout: 60 000 ms)
      — Individual `it()` blocks for: Genesis 1 (31 verses), John 3:16 text, Revelation 22 (21 verses), Exodus 20 (26 verses), Psalms 119 (176 verses), Proverbs 31 (31 verses), Isaiah 53 (12 verses), Matthew 5 (48 verses), John 11 (57 verses), Romans 8 (39 verses), 1 Corinthians 13 (13 verses)
      Imports: `{ describe, it, expect }` from `'vitest'`; `{ books }` from `'../content'`; `{ getChapterVerses }` from `'../data/bible'`
      (Depends on items 1 and 2 being done, but can be authored in any order — it only needs to run after the codebase is in a buildable state.)
      Files: `src/test/bible.test.ts` (create)
      Verify: `npm test` — all tests pass, including every new `it()` in `bible.test.ts`. The completeness test alone exercises all 1,189 chapters and must pass within its 60-second timeout.

---

## Digest

### `vite.config.ts`
- Block: the `defineConfig({})` call (lines 5–32). Add `build: { chunkSizeWarningLimit: 5000 }` as a sibling of `plugins`.
- Tests: none directly; verified by `npm run build` exiting 0 without a chunk-size warning.
- Verified today: `npm run build` succeeds with one chunk-size warning (the warning this change suppresses).

### `src/data/i18n.ts`
- Block: `en.noteOnContent` (line 83), `en.sampleVerses` (line 84), `sw.noteOnContent` (line 158), `sw.sampleVerses` (line 159). Edit the string values only; key names are unchanged.
- Tests: `src/test/lang.test.ts` — the key-parity test (`en and sw have matching keys`) and the TypeScript compile step (`tsc -b` in `npm run build`) both catch key renames or additions.
- Verified today: `npm test` passes all 3 existing tests. `npm run build` exits 0.

### `src/test/bible.test.ts` (create)
- Block: new file; pattern follows `src/test/situations.test.ts` (direct import of the data module, no mocking).
- Tests: this file is itself the test; run with `npm test`.
- Verified today: file does not yet exist. `src/data/bible.ts` and `src/data/bible-kjv.json` are present and correct (spot-checked in design).

### Commands
- Build: `npm run build` (runs `tsc -b && vite build`)
- Test: `npm test` (runs `vitest run`)
- Tests that pass today: `src/test/lang.test.ts` (3), `src/test/situations.test.ts` (2), `src/test/date.test.ts` (number not checked but suite passes)
