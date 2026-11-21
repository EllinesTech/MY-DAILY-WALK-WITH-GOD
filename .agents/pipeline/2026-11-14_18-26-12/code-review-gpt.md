# Full KJV Bible text population (Genesis to Revelation)

The change bundles a complete KJV Bible dataset into the app. Before this, only 41 hand-picked verses across 14 chapters existed in a static `sampleVerses` object; the UI displayed a placeholder notice for every other chapter. This change replaces that stub with `src/data/bible-kjv.json` (4.1 MB, all 66 books, all 1,189 chapters, every verse), loads it via a dynamic `import()` so Vite code-splits it into a separate chunk, and rewires `BibleView.tsx` to call an async `getChapterVerses()` instead of the synchronous inline lookup. A second commit silences the resulting chunk-size build warning and adds a Vitest suite that verifies completeness.

Watch for: **confirmed** — the `sampleVerses` export in `content.ts` is now dead code but is still exported and compiled into the main bundle; it carries ~41 verses of duplicate text that serves no runtime purpose. **confirmed** — `chunkSizeWarningLimit: 5000` suppresses the build warning but does not address the underlying 4.2 MB single-chunk size, which will delay first meaningful paint on the Bible reader over slow connections. **confirmed** — the UI still labels full chapter text as "Scripture" (renamed from "Sample verses") but renders it inside a `verse-sample` CSS class — a naming inconsistency left over from the sample-verse era.

**Verdict**: APPROVED

---

## High-level view

The data sourced from `thiagobodruk/bible` on GitHub (public-domain KJV) maps perfectly onto the existing `books` catalogue in `content.ts`: all 66 book names match exactly, including edge cases like `Song of Solomon`, `1 John`, `2 John`, `3 John`, and `Philemon`. Chapter counts in the JSON agree with the catalogue for every book, and no chapter in the dataset has zero verses (the minimum is 2, in Psalms 117). Verse text spot-checks against the existing 41 `sampleVerses` entries confirm the JSON dataset uses identical KJV wording — the original sample verses are a strict subset of the new data, so no content regression occurs even though `sampleVerses` is no longer read at runtime.

The loading architecture uses a module-level cache (`cachedData`) in `bible.ts` so the 4.1 MB JSON is fetched and parsed once per session, then served from memory on subsequent chapter navigations. The dynamic import makes Vite emit it as a separate chunk (`bible-kjv`), so it is not part of the initial JS payload. The Workbox `maximumFileSizeToCacheInBytes` was raised to 5 MB to include this chunk in the service worker precache — meaning the full Bible is available offline after the first load, which fits the PWA's offline-first design.

The `useEffect` in `BibleView.tsx` sets a `cancelled` flag to discard results from superseded fetches when the user navigates before the previous load resolves — but that cancellation path has no test coverage. The integrity test suite covers the full 1,189-chapter completeness in a single loop plus 11 specific spot-checks. All 20 tests pass.

---

<details>
<summary>Issues (3)</summary>

1. **Dead `sampleVerses` export** — `src/content.ts` still exports `sampleVerses` and its supporting `VerseKey` type, which are no longer imported anywhere. The object (41 verses of string data) compiles into the main JS bundle unnecessarily. Remove the export and its type alias.

2. **4.2 MB single chunk, no progressive loading** — The entire Bible is emitted as one Vite chunk. `chunkSizeWarningLimit: 5000` hides the warning but does not reduce transfer time. Users on slow connections will wait for the full 4.2 MB before any chapter renders. Consider splitting per-book or per-testament, or at minimum document the known latency trade-off.

3. **`verse-sample` CSS class on full chapter text** — `BibleView.tsx` wraps all rendered verses in `<div className="verse-sample ...">`, a class name that made sense for the old sample-verse stub but is now a misnomer for complete chapter text. If the class carries styling assumptions about small snippet display, it may apply incorrect layout to long chapters.

</details>

---

<details>
<summary>Details</summary>

## `sampleVerses` is now orphaned dead code

`content.ts` still exports `sampleVerses` and the `VerseKey` type alias. `BibleView.tsx` no longer imports either — the import line was changed to `import { books } from '../../content'`. Nothing else in `src/` imports `sampleVerses`. The grep result confirms the only references are the declaration in `content.ts` and the i18n key `t.sampleVerses` (which is a translation string key, not a reference to the data object). The object — 41 verse strings totalling a few kilobytes — compiles into the main bundle. This is confirmed dead code, not speculative.

## Chunk size suppression vs. real mitigation

The 4.2 MB Bible chunk is a single code-split unit. Raising `chunkSizeWarningLimit` to 5000 KB makes the build output clean but does nothing about the actual transfer size. For a PWA targeting low-bandwidth users (a reasonable assumption for a devotional app), 4.2 MB gated behind a single dynamic import means the first chapter navigation blocks on a full download. The service worker precaches this chunk on install, so subsequent visits are instant — but that first load on a slow connection will stall. Per-book splitting (66 chunks of ~60 KB each) or per-testament splitting would eliminate this. The current approach is a known trade-off, not a bug, but it is not documented and the warning suppression makes it invisible to future maintainers.

## `verse-sample` class naming

The rendered verse block:

```tsx
<div className={`verse-sample ${highlight ? 'highlighted' : ''}`}>
  <p className="eyebrow" style={{ marginTop: 16 }}>{t.sampleVerses}</p>
  {verses.map((v, i) => (
    // ...
  ))}
</div>
```

The class `verse-sample` was introduced when the UI showed 2–4 cherry-picked verses. It now wraps complete chapters (up to 176 verses in Psalms 119). If `verse-sample` has CSS rules that assume a short card-like snippet — fixed max-height, hidden overflow, compact line spacing — those rules will apply to full chapters. This is a visual concern, not a data concern, and was not verified in this review. Worth a visual regression check on a long chapter.

## Test coverage

The completeness test iterates all 1,189 chapters and asserts `verses.length > 0`. The 11 spot-checks cover verse count accuracy (Genesis 1, Exodus 20, Psalms 119, Proverbs 31, Isaiah 53, Matthew 5, John 11, Romans 8, 1 Corinthians 13, Revelation 22) and one text-equality check (John 3:16). The text-equality check is brittle — if the upstream JSON is ever refreshed with a minor textual correction, the hardcoded string will fail — but that is an acceptable trade-off for a stable public-domain text. What is not tested: the cancellation path in `useEffect` (the `cancelled` flag), the loading state rendering, and behavior when `getChapterVerses` is called with a book name that has no match in the JSON (returns `[]` per the implementation, which the UI renders as "No verses found").

## Uncommitted changes (out of scope)

The working tree contains two modified files (`PrayerView.tsx`, `src/types/index.ts`) that rename `Situation`/`SituationDetail`/`SITUATIONS` to `PrayerTopic`/`PrayerDetail`/`allPrayerTopics`. These are unrelated to the Bible text feature and are not reviewed here.

</details>

---

<details>
<summary>File map</summary>

| File | Change |
|------|--------|
| `scripts/fetch-kjv.mjs` | New utility script — downloads `en_kjv.json` from GitHub and writes it to `src/data/bible-kjv.json`; not part of the build, run once at development time |
| `src/data/bible-kjv.json` | New file — 4.1 MB, 66 books, 1,189 chapters, full KJV verse text from thiagobodruk/bible |
| `src/data/bible.ts` | New module — `getChapterVerses(bookName, chapterNumber)` with module-level cache and dynamic import for code splitting |
| `src/features/bible/BibleView.tsx` | Replaced synchronous `sampleVerses` lookup with async `getChapterVerses()` call; added `verses`/`versesLoading` state; added loading indicator; removed placeholder notices and `ShieldCheck` icon |
| `tsconfig.app.json` | Added `resolveJsonModule: true` to allow TypeScript to type-check the JSON import |
| `vite.config.ts` | Raised Workbox `maximumFileSizeToCacheInBytes` to 5 MB (commit 1); added `build.chunkSizeWarningLimit: 5000` to suppress chunk-size warning (commit 2) |
| `src/data/i18n.ts` | Updated `noteOnContent` and `sampleVerses` label strings in English and Swahili |
| `src/test/bible.test.ts` | New Vitest suite — 1 completeness sweep + 11 spot-check assertions |
| `.agents/tasks/bible-population-plan.md` | Agent planning document — not production code |
| `.agents/tasks/bible-population-summary.md` | Agent summary document — not production code |

Full diff: `git -C /home/redmask/Projects/MY-DAILY-WALK-WITH-GOD show b930371 f0f6652`

</details>
