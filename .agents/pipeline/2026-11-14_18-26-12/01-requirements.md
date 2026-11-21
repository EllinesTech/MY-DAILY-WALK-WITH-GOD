# Requirements: Populate Full KJV Bible Text

**Workflow:** wf_9ac70aea54ac7ee4  
**Date authored:** 2026-11-14  
**Source:** User request ("make sure that we have the full bible versers and chapters from genessi to the end") plus investigation report at `.agents/tasks/bible-completeness-investigation.md`

---

## Summary

The app already has all 66 canonical Protestant Bible books with correct chapter counts (1,189 chapters total). What is missing is verse text: only 41 verses across 14 chapters are present. This feature delivers complete KJV verse text for every chapter of every book — Genesis 1 through Revelation 22 — using a public-domain KJV dataset, integrated into the existing TypeScript data structure so the Bible reader can display any chapter without modification to the UI.

---

## Functional Requirements

### FR-1 Complete verse text coverage
Every chapter in every one of the 66 canonical Protestant books must have verse text. No chapter may remain empty after this change. Specifically:
- All 929 Old Testament chapters across 39 books must contain their full verse text.
- All 260 New Testament chapters across 27 books must contain their full verse text.
- Total: 1,189 chapters, 31,102 verses (standard KJV count).

### FR-2 Public-domain KJV translation
The verse text must be King James Version (1611/1769 Blayney revision), which is public domain in the United States. The dataset source must be identified and its licence confirmed as freely distributable before the text is committed. A reliable starting point is the structured JSON at `https://raw.githubusercontent.com/aruljohn/Bible-kjv/master/Books.json` or an equivalent open-source KJV repository.

### FR-3 Exact verse accuracy
Every verse must match the standard KJV text for its reference:
- Verse numbers must be correct (e.g. Genesis 1 has verses 1–31, not 1–30 or 1–32).
- Verse text must not be truncated, paraphrased, or combined across verse numbers.
- Spelling and capitalisation must match the KJV source dataset faithfully (e.g. "thee", "thou", "hath").

### FR-4 Preserve the 41 existing sample verses
The 14 chapters that already have hand-coded sample verses must retain verse text that is identical (or improved to match the full chapter) after the migration. No existing verse may be lost or degraded. Where a sample verse is a subset of a full chapter (e.g. Genesis 1 currently has only vv. 1, 2, 3, 26 out of 31), the full chapter text replaces the partial set — the existing 4 verses must still be present within it.

### FR-5 Maintain the existing data key format
Verse text must be stored under the same key format already in use: `"<BookName>-<ChapterNumber>"` (e.g. `"Genesis-1"`, `"Psalms-23"`, `"1 Corinthians-13"`). Book names must exactly match the `name` field of the `books` array in `src/content.ts`. Chapter numbers are 1-based integers with no leading zeros.

### FR-6 Maintain the existing verse object format
Each verse must remain a plain object `{ verse: number; text: string }`. The `verse` field is a 1-based integer. The `text` field is the verse string without any reference prefix (e.g. the text of Genesis 1:1 is `"In the beginning God created the heaven and the earth."` — not `"Gen 1:1 In the beginning..."`).

### FR-7 No regression in UI or build
After populating the full text, the app must still build successfully (`npm run build` or equivalent) and the Bible reader UI must render chapters without errors. The existing `BibleView.tsx` lookup (`sampleVerses["BookName-ChapterNumber"]`) must continue to work without any change to `BibleView.tsx`.

### FR-8 Data delivery mechanism
Because the full KJV text is approximately 4–5 MB of raw text, and the investigation found no existing content pack loader, the implementer must choose one of two approaches and justify the choice:

- **Option A — Extend `src/content.ts` inline:** Add all verses directly to the `sampleVerses` export (renaming it if needed). Simple, zero new infrastructure, but increases the initial JS bundle by ~4–5 MB.
- **Option B — Split into per-book files with a loader:** Place verse data in `content-packs/bible-kjv-2024/books/<bookname>.json` and add a loader in `src/content.ts` or a new module. Matches the architecture described in `docs/03-TECHNICAL-ARCHITECTURE.md` Phase 2, keeps the initial bundle small, but requires a loader and async handling in `BibleView.tsx`.

The design step must choose one approach; the implementer must not make this architectural choice.

---

## Non-Functional Requirements

### NFR-1 Build performance
If Option A is chosen, the build tool (Vite) must still produce a working production build. Code splitting or lazy loading may be used to prevent the full Bible text from blocking the initial page render.

### NFR-2 Offline capability
The app is a PWA that must work offline. All verse text must be available without a network connection after the app is first loaded or installed.

### NFR-3 Source attribution
The dataset's source URL and licence must be recorded in a comment at the top of whatever file(s) hold the verse data, so future maintainers know where the text came from.

---

## Acceptance Criteria

1. **AC-1 Book count:** `Object.keys(sampleVerses)` (or the equivalent export after any rename) contains entries for all 1,189 chapters across all 66 books.

2. **AC-2 Genesis 1 — verse count:** `sampleVerses["Genesis-1"]` has exactly 31 verses, numbered 1 through 31, with no gaps.

3. **AC-3 John 3 — specific verse text:** `sampleVerses["John-3"][15]` (verse 16) text equals `"For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."` (or as numbered: the object with `verse: 16`).

4. **AC-4 Revelation 22 — verse count:** `sampleVerses["Revelation-22"]` has exactly 21 verses.

5. **AC-5 Spot-check verse counts (10 books):** The following chapters each have the correct standard KJV verse count:
   - Genesis 1: 31 verses
   - Exodus 20: 26 verses
   - Psalms 119: 176 verses
   - Proverbs 31: 31 verses
   - Isaiah 53: 12 verses
   - Matthew 5: 48 verses
   - John 11: 57 verses
   - Romans 8: 39 verses
   - 1 Corinthians 13: 13 verses
   - Revelation 22: 21 verses

6. **AC-6 No empty chapters:** A script or test that iterates every entry in `books[]` and checks `sampleVerses["<name>-<n>"]` for each chapter number returns zero empty arrays.

7. **AC-7 Existing sample verses preserved:** The 41 verses from the 14 chapters listed in the investigation report are present (by verse number) in the final dataset. Their text must match the KJV source dataset — if the existing hand-coded text is accurate KJV, it may differ only in inconsequential whitespace.

8. **AC-8 Build passes:** `npm run build` (or the project's equivalent build command) completes without error after the changes.

9. **AC-9 No UI changes required:** `BibleView.tsx` is unchanged, and the Bible reader correctly renders Genesis 1, Psalms 23, and Revelation 22 in the browser.

10. **AC-10 Source attribution present:** The file(s) containing verse data include a comment naming the KJV dataset source and confirming it is public domain.

---

## Out of Scope

- Adding books not in the 66-book Protestant canon (Deuterocanonical / Apocryphal books).
- Cross-references, Strong's numbers, footnotes, or any study Bible annotations.
- Alternative Bible translations (NIV, ESV, NKJV, etc.).
- Changes to the UI beyond what is strictly necessary to consume the populated data.
- Verse-level bookmark IDs using the `kjv:<book>:<chapter>:<verse>` scheme (mentioned in the Phase 2 tracker — a separate task).
- Server-side or API-based Bible fetching; this remains a client-side static app.
- Performance optimisation beyond ensuring the build completes (e.g. IndexedDB caching, service worker cache strategy) unless forced by the build tooling.

---

## Assumptions

> These were inferred from the investigation report and codebase; flag any that do not hold during design review.

- **A1:** The KJV dataset at `https://raw.githubusercontent.com/aruljohn/Bible-kjv/master/Books.json` (or an equivalent repo) is freely redistributable and public domain. The implementer must confirm the specific repo's licence file before bundling its text.
- **A2:** The book names in any external KJV dataset will need to be mapped to the names already in `books[]` in `src/content.ts` (e.g. a dataset that uses "Song of Songs" must be mapped to "Song of Solomon").
- **A3:** The `sampleVerses` export name may be renamed to something more accurate (e.g. `bibleVerses` or `verses`) as long as all import sites are updated consistently.
- **A4:** Vite's default chunking is sufficient; no custom Rollup configuration is required unless the build fails due to bundle size limits.
- **A5:** No test suite currently exists for Bible data; verification is performed via a one-off script run during implementation, not a persistent test file (unless the codebase already has a test framework in place).
