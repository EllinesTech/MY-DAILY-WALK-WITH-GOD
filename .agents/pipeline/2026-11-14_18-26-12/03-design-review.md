# Design Review: Populate Full KJV Bible Text (Revision)

**Reviewing:** `02-design.md` (revised after prior design review)  
**Against requirements:** `01-requirements.md`  
**Prior review:** `03-design-review.md` (first pass, same file, now overwritten by this revision)  
**Date:** 2026-11-14  
**Verdict:** CHANGES_REQUESTED

---

## Prior findings status

The design responds to all 7 findings from the first review. Findings 1–3 (all HIGH) and 6–7 (NIT) are resolved by replacing the data-generation approach entirely. Finding 4 (MEDIUM) and Finding 5 (MEDIUM) are addressed in the revised design. All prior findings are closed. New findings below concern the revised design only.

---

## Numbered Findings

### Finding 1 — HIGH: `t.noteOnContent` is not rendered anywhere; Change 2 has no user-visible effect

**Location:** "Change 2: Stale i18n strings" section; statement "BibleView.tsx already renders both of these via `{t.noteOnContent}` and `{t.sampleVerses}`."

**Problem:** This claim is factually wrong. A search of every `.tsx` file in the project finds **zero** uses of `t.noteOnContent`. The current `BibleView.tsx` uses `t.sampleVerses` (line 186) and `t.scripture` (line 159) — both present — but `noteOnContent` is dead code in `i18n.ts`: defined but never referenced by any component.

As a result, updating `noteOnContent` to a correct string has no user-visible effect. The stale string will remain in the bundle but users will never see it. If the intent of Change 2 is to remove false user-facing text, it fails to achieve that for `noteOnContent`.

**Concrete fix — choose one:**

Option A (preferred): Remove `noteOnContent` from both locales in `i18n.ts` entirely. It is dead code. Also remove the `noteOnContent` row from the i18n stale-strings table in the design. Update `lang.test.ts`'s key-matching test to pass (it will still pass since both locales are modified in sync).

Option B: Keep the key but acknowledge in the design that it is currently unused — "the key is dead code today; we update it now so it carries accurate text if re-introduced later." This avoids a deletion but requires the design to drop the false claim that the key is currently rendered.

Under either option, the sentence "BibleView.tsx already renders both of these via `{t.noteOnContent}` and `{t.sampleVerses}`" must be corrected to: "`BibleView.tsx` renders `{t.sampleVerses}` (line 186). `noteOnContent` is currently unused."

---

### Finding 2 — MEDIUM: AC-1 requirement is not tested; test suite exercises a different path

**Location:** "Change 3: Permanent Vitest test file" section; test comment `// AC-1 ... all 1,189 chapters`; "Responses to design-review findings" — "AC-1 through AC-7."

**Problem:** AC-1 in the requirements states:

> `Object.keys(sampleVerses)` (or the equivalent export after any rename) contains entries for all 1,189 chapters across all 66 books.

The design's test for "all 1,189 chapters return at least one verse" calls `getChapterVerses(book.name, ch)` for every chapter. This covers the data layer but does **not** test `Object.keys(sampleVerses)` or any equivalent key-indexed structure. The design's own rationale for not testing `sampleVerses` ("it is not in the display path") is correct, but the design does not update or replace the AC-1 requirement language — it simply re-labels the completeness test as "AC-1" without noting that AC-1's literal wording is superseded.

This creates a gap: a coder reading the requirements will see AC-1 referencing `sampleVerses`, while the test references `getChapterVerses`. If `sampleVerses` is later tested independently, the AC is ambiguous.

**Concrete fix:** Add one sentence to the design's "Change 3" or "Approach decision" section acknowledging that AC-1's reference to `sampleVerses["<key>"]` is superseded. For example:

> AC-1 references `Object.keys(sampleVerses)` because the requirements were written before `getChapterVerses` existed. The intent — that all 1,189 chapters are accessible — is satisfied by the completeness test below. The `sampleVerses` export is a 14-chapter stub not in the display path; testing it would verify the wrong thing.

This one sentence prevents an implementer from second-guessing the test or adding a redundant `sampleVerses` check.

---

### Finding 3 — NIT: `t.sampleVerses` label change applies to both full-chapter display and the loading/error states

**Location:** "Change 2: Stale i18n strings" section; proposed replacement `sampleVerses: 'Scripture'`.

**Problem:** `BibleView.tsx` uses `{t.sampleVerses}` as the section heading rendered only when `verses.length > 0` (line 186). The fallback "No verses found for this chapter" text is a hardcoded string on line 196, not an i18n key. The design correctly notes that the loading/fallback branch will never appear after the fix. However, the new label `'Scripture'` for `sampleVerses` is slightly inconsistent with `t.scripture` (`'SCRIPTURE · KJV'`) used just above it in the same reading frame panel (line 159). Users will see "SCRIPTURE · KJV" (gold label eyebrow) and then "Scripture" (grey eyebrow) a few lines apart. This is a minor visual inconsistency.

**Concrete fix:** Use `'Verses'` instead of `'Scripture'` for the `sampleVerses` key, or keep `'Sample verses'` and only update `noteOnContent`. Alternatively, leave it as `'Scripture'` and accept the duplication. Either is acceptable; this finding does not block the design — flag it for the implementer to decide.

---

## Verified Assumptions

| Assumption | Design claim | Verification result |
|---|---|---|
| `src/data/bible-kjv.json` exists in the repo | Design: "already exists … 4.2 MB" | ✓ Present at that path; `wc -c` = 4,216,125 bytes |
| JSON has 66 books | Design: "all 66 books" | ✓ `len(data) = 66` |
| JSON has 1,189 chapters total | Design: "all 1,189 chapters" | ✓ `sum(len(b['chapters']) for b in data) = 1189` |
| JSON has 31,102 verses total | Design: "31,102 verses" | ✓ `sum(len(ch) for b in data for ch in b['chapters']) = 31102` |
| Zero empty chapters | Design: "Empty chapters: 0" | ✓ Every chapter has at least one verse |
| All 66 book names in JSON match `books[]` in `src/content.ts` exactly | Design: "All 66 `name` fields … match … exactly" | ✓ Direct comparison confirms all 66 names identical, including "Song of Solomon", "Psalms", "1 Samuel", "1 Corinthians" |
| Genesis 1 has 31 verses | Design spot-check table | ✓ `len(book['chapters'][0]) = 31` |
| Exodus 20 has 26 verses | Design spot-check table | ✓ |
| Psalms 119 has 176 verses | Design spot-check table | ✓ |
| Proverbs 31 has 31 verses | Design spot-check table | ✓ |
| Isaiah 53 has 12 verses | Design spot-check table | ✓ |
| Matthew 5 has 48 verses | Design spot-check table | ✓ |
| John 3 has 36 verses | Design spot-check table | ✓ |
| John 11 has 57 verses | Design spot-check table | ✓ |
| Romans 8 has 39 verses | Design spot-check table | ✓ |
| 1 Corinthians 13 has 13 verses | Design spot-check table | ✓ |
| Revelation 22 has 21 verses | Design spot-check table | ✓ |
| John 3:16 text matches AC-3 exactly | Design: exact text in spot-check section | ✓ `data[43]['chapters'][2][15]` matches word-for-word |
| `src/data/bible.ts` uses dynamic `import()` and caches the result | Design: "dynamic `import()` … cached promise" | ✓ `loadBibleData()` checks `cachedData !== null` before importing; module-level variable |
| `getChapterVerses(bookName, chapterNumber)` returns `[]` for unknown book or out-of-range chapter | Design: "returns `[]` for unknown book names or out-of-range chapter numbers" | ✓ `if (!book) return []`; `if (!chapter) return []` |
| `BibleView.tsx` imports `getChapterVerses` from `src/data/bible` | Design claim | ✓ Line 6 of `BibleView.tsx` |
| `BibleView.tsx` does NOT import `sampleVerses` from `src/content` | Design: "does not use `sampleVerses` from `src/content.ts` for verse display" | ✓ No `sampleVerses` import in `BibleView.tsx` |
| `BibleView.tsx` renders `{t.sampleVerses}` | Design claim | ✓ Line 186 of `BibleView.tsx` |
| `BibleView.tsx` logic/imports/signature are unchanged by this design | Design claim | ✓ Design touches only `vite.config.ts`, `i18n.ts`, and a new test file |
| `vite.config.ts` has no `build.chunkSizeWarningLimit` today | Implied by design proposing to add it | ✓ Current `vite.config.ts` has no `build:` key; only `plugins:` |
| `vite.config.ts` Workbox `maximumFileSizeToCacheInBytes` is already set to 5 MB | Design: NFR-2 offline capability | ✓ `maximumFileSizeToCacheInBytes: 5 * 1024 * 1024` present in `vite.config.ts` |
| `src/test/` directory exists | Design: "following the same pattern as … `lang.test.ts` and `situations.test.ts`" | ✓ `src/test/` contains `date.test.ts`, `lang.test.ts`, `setup.ts`, `situations.test.ts` |
| All 3 existing Vitest tests pass today | Design: "All 3 existing Vitest tests pass" | ✓ `npm test -- --run` → 3 test files, 8 tests, all passed |
| Build succeeds today (before changes) with one chunk-size warning | Design: "npm run build succeeds today … one chunk-size warning" | ✓ Build output shows `(!) Some chunks are larger than 500 kB` warning for `bible-kjv-*.js` (4,216 KB); no errors |
| `I18NKey` is derived via `keyof typeof I18N['en']` | Design: "caught by TypeScript compile error … `I18NKey` is derived" | ✓ `export type I18NKey = keyof typeof I18N['en']` in `i18n.ts` |
| `lang.test.ts` checks that `en` and `sw` have matching keys | Design: i18n key mismatch caught | ✓ `lang.test.ts` has `expect(enKeys).toEqual(swKeys)` test |
| Attribution comment exists in `src/data/bible.ts` satisfying AC-10 / NFR-3 | Design: "Data source: thiagobodruk/bible on GitHub (public domain KJV)" | ✓ Comment block at top of `bible.ts` with URL |
| `vitest.config.ts` uses `jsdom` environment (supports dynamic import) | Design: "jsdom environment … supports `import()` without mocking" | ✓ `environment: 'jsdom'` in `vitest.config.ts` |
| `src/content/index.ts` re-exports everything from `src/content.ts` | Design claim | ✓ `export * from '../content'` |
| All 41 hand-coded sample verses are present in `bible-kjv.json` at their correct positions | AC-7 / design claim "superset that contains all the sample verse texts" | ✓ All 41 verses verified by position; texts match within cosmetic space-before-punctuation differences (e.g. `LORD ,` vs `LORD,`) which AC-7 permits as "inconsequential whitespace" |

---

## Unverified / Wrong Assumptions

| Assumption | Design claim | Actual |
|---|---|---|
| `BibleView.tsx` renders `{t.noteOnContent}` | Design: "BibleView.tsx already renders both of these via `{t.noteOnContent}` and `{t.sampleVerses}`" | **WRONG.** No `.tsx` file in the project uses `t.noteOnContent`. The key exists in `i18n.ts` but is dead code. Only `t.sampleVerses` is rendered (Finding 1). |

---

## Verdict

**CHANGES_REQUESTED**

There is 1 HIGH finding and 1 MEDIUM finding. The HIGH finding requires correcting a false statement about `t.noteOnContent` being rendered, and deciding whether to delete the dead i18n key or keep it with an honest description. The MEDIUM finding requires one clarifying sentence about AC-1's superseded `sampleVerses` reference. Neither requires structural changes to the approach — the data, loader, build config, and test suite are all correct. These are documentation and dead-code corrections only.
