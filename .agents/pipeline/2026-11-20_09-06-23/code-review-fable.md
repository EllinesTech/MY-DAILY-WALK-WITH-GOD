# Compact footer with date-seeded daily verse

The change adds a one-line daily verse to the app footer: a new `DailyVerse` component mounts a verse line above the existing wordmark/tagline row, a pure FNV-1a hash of the local `YYYY-MM-DD` key picks an index into a flat array of all 31,102 verses, and the selection is cached in `sessionStorage` so it survives in-app navigation within the day. The footer padding and wordmark were reduced to tighten the bar. The verse text comes exclusively from the existing `bible-kjv.json` chunk via a new memoized `getAllVersesFlat` export; no verse content is duplicated in source. Tests cover determinism, the component render path with storage blocked, and an AC guard that scans the new files for embedded verse text.

**Watch for:** the verse landed in the main-area footer, not the nav bar footer the request named, and the sidebar's static hardcoded James 4:8 verse is still there (both likely requirement-fit gaps); the date is captured once at mount, so a tab left open past midnight keeps yesterday's verse; and the footer now drags the ~4 MB Bible chunk on every fresh session even for users who never open the Bible reader.

**Verdict**: NEEDS_CHANGES

## High-level view

The selection mechanism is a clean split: `src/utils/dailyVerse.ts` is pure (hash, key format, index), the data layer gained a memoized flat-verse export, and the component owns all async/deferred behavior. The design constraint honored throughout is that the 4 MB JSON chunk must not be fetched eagerly, which the component handles by deferring to `requestIdleCallback` (3 s timeout) or a 2 s `setTimeout` fallback.

The placement question is the biggest open item. The user asked for the verse in the "nav bar footer," and the codebase's nav bar (sidebar) has its own bottom section that already displays a hardcoded static verse ("Draw near to God..." James 4:8). This change put the daily verse in the app-wide footer under the main content instead, leaving the sidebar's static, source-embedded verse untouched. Either interpretation is defensible, but the result is two different verse displays in one shell, one dynamic and one frozen, and the sidebar footer was never made smaller.

Determinism is per-mount, not per-day. The date key is computed once inside a `useEffect` with an empty dependency array, so a long-lived tab never rolls over to the new day's verse. The `sessionStorage` cache is keyed by date, so a reload does re-pick correctly; only the never-reloaded session is stale. This is confirmed from the effect structure.

Payload cost: because the picker needs the full verse array, every fresh session now downloads the 4.2 MB Bible chunk (once, deferred) regardless of whether the user ever opens the Bible reader. The module memo keeps it to one fetch per session, and the deferral keeps it off the critical path, but the cost is real on slow connections.

Test coverage is solid for what exists: determinism, index bounds, error inputs, the integration with real JSON, the component render with storage blocked, and a guard against verse text creeping into the new source files. Not tested: the `requestIdleCallback` path (only the `setTimeout` fallback runs under jsdom), the midnight-rollover behavior, and the cache-hit path (storage is mocked to throw in every component test).

<details>
<summary>Issues (6)</summary>

1. **Verse placement vs. requested location** — the daily verse went into the main-area footer while the nav bar (sidebar) footer still shows a static hardcoded verse; confirm with the user which footer was meant, or wire the daily verse into the sidebar and retire the static one.
2. **Sidebar verse text embedded in source** — `Sidebar.tsx` contains the James 4:8 text inline, contradicting the "no duplicated verse text" requirement's spirit; source it from the data layer or remove it when the placement is settled.
3. **No midnight rollover** — the date key is read once at mount (empty effect deps), so a tab kept open across midnight never refreshes to the new day's verse until a reload or remount; re-check the key on an interval or visibility change.
4. **4 MB chunk fetched for every visitor** — the daily verse forces the full Bible chunk download even for users who never open the Bible reader; consider precomputing a tiny day-index→reference table, or prebuilding a small "verse of the day" dataset, so the footer doesn't pull the whole Bible.
5. **`requestIdleCallback` path untested** — jsdom only exercises the `setTimeout` fallback; the idle-callback branch (including cancel-on-unmount) has no automated coverage.
6. **Cache-hit path untested** — both component tests mock storage to throw, so the `sessionStorage` short-circuit never runs under test; a passing cache could desync from the picker and nothing would catch it.

</details>

<details>
<summary>Details</summary>

### Pure date-seeded selection in dailyVerse.ts

The selector is a 32-bit FNV-1a hash of the `YYYY-MM-DD` string, reduced modulo the verse count, with a strict regex validating the key format and a `RangeError` on zero/negative totals. The strict throw is deliberate and documented in the component: a malformed key should fail loudly rather than silently rendering the wrong verse.

One statistical note, not a defect: `2^32 mod 31102 ≈ 428552`, so some indices are marginally more likely than others (bias on the order of 1e-5 per index) — irrelevant for a devotional picker. The hash is an unseeded transform of the date, so the sequence is fully predictable; arguably a feature, since every visitor sees the same verse.

### Flat-verse export on the data layer

`getAllVersesFlat` reuses the existing memoized `loadBibleData` and walks the 66 books into a flat `FlatVerse[]`, memoized at module scope so the walk runs once per session. The type carries book name, 1-indexed chapter, 1-indexed verse, and text, which is exactly the reference format requirement 3 needs. The 31,102-verse count is asserted in the integration test against the real JSON, and the AC6 test scans both new source files for string literals over 80 chars or containing known verse fragments, enforcing the "no duplicated text" rule mechanically on the new code. What that guard can't see is `Sidebar.tsx`, which is outside its file list — see the placement section below.

### DailyVerse component: deferred load, cache, and lifecycle

The component resolves in three stages: a `sessionStorage` lookup keyed `daily-verse:YYYY-MM-DD` short-circuits the chunk fetch within a session; a miss triggers the flat-array fetch and a fresh pick; either path lands in an `ok`/`loading`/`error` state machine. Storage failures (private mode) are caught on both read and write and degrade to always-fresh resolution, which is the right fail-open shape for a decorative element.

The fetch start is deferred: `requestIdleCallback` with a 3 s timeout when available, otherwise a 2 s `setTimeout`, and the unmount path cancels whichever handle was taken. While loading or on error, the component renders `null`; the `.footer-verse-line` wrapper's `min-height: 12px` keeps the footer from jumping when the verse arrives.

The structural gap: the `useEffect` dependency array is empty while `resolveVerse` closes over `now` and computes `todayKey(now)`. In production `now` is never passed, so the effect uses the mount-time date and never runs again. A session spanning midnight pins yesterday's key, and the `sessionStorage` hit for yesterday's date keeps serving yesterday's verse on any remount until the clock-keyed cache misses on a fresh mount; in practice the rollover trigger is a page reload. A date re-check (interval, or on `visibilitychange`) would close this. Confirmed from the effect body and the empty deps array.

The rendered reference span (`Book Chapter:Verse`, gold, non-italic) and the ellipsised single-line text sit at `font-size: 9px` — legible but small — and long verses show only their opening, with the full text available in the `title` tooltip. That matches the "compact" requirement.

### Placement: main footer vs. nav bar footer

The user's words were "make the nav bar footer small with a vers." The codebase has two candidate footers: the sidebar's `.sidebar-bottom`, which has displayed a static hardcoded verse (James 4:8) since an earlier commit, and the main-area `.footer` under the content. This change compacted the main-area footer (padding 6px 20px → 4px 12px, wordmark 18px → 14px, gap 10px → 2px, and the layout switched from a centered row to a two-line column with the verse on top) and mounted `DailyVerse` there. The sidebar footer's styles and content are untouched.

The static sidebar verse is pre-existing and therefore technically out of diff scope, but the feature lands next to it, so the end state matters: the nav bar footer the user named still shows the same verse every day, embedded in `Sidebar.tsx`, while the dynamic verse lives in a different bar. Two adjacent verse displays, one dynamic and one frozen, is the kind of inconsistency a reviewer should force a decision on. The clean resolution is to either wire `DailyVerse` into `sidebar-bottom` (replacing the hardcoded verse, and compaction would target that section) or confirm with the user that the main footer was the intent. As shipped, requirement 1 ("make the nav bar footer smaller") is only satisfied if the main footer is the nav bar footer.

### Payload and caching cost

The picker needs the whole flat array, so the footer pulls the 4.2 MB `bible-kjv` chunk on any session where the day's pick isn't cached in `sessionStorage`. Deferral and the module memo keep it to one late fetch per session, and the PWA precaches the chunk (the build's 11 MB precache already included it, so offline users aren't affected). But for a first-time visitor on a slow connection who never opens the Bible reader, the app now downloads 4 MB it previously wouldn't have. Alternatives that keep the requirement intact: generate a compact `verse-of-the-day` index (date key → book/chapter/verse, resolved against the big chunk only if it's already loaded), or ship a precomputed list of ~366 curated verses referenced by address and fetch text lazily. Neither is required to ship, but the current trade should be a conscious one.

### Test coverage

The unit file covers determinism across repeated calls, index bounds over 60 consecutive dates, adjacent-day distinctness, `RangeError` on malformed keys and non-positive totals, `todayKey` zero-padding, and the 32-bit unsigned seed. The integration block asserts the flat array exceeds 31,000 verses with every entry matching a known book name and non-empty text, memoization by reference, and validity of the picked verse for a fixed date. The component test renders with fake timers, advances past the 2 s fallback, and asserts the exact reference string and text against the expected flat-array pick, plus a second-mount determinism check (AC5). Storage is mocked to throw, so the fetch path is what's exercised. Not covered: the `requestIdleCallback` branch (never runs under jsdom), the `sessionStorage` cache-hit short-circuit, the empty-array and fetch-rejection error renders (the `catch` path has no test), and any rollover behavior. Build and the 33-test suite both pass on the current tree (verified in this review).

### Unrelated work in the working tree

The uncommitted `src/data/prayers/existingTopics.ts` edits (Kiswahili translation corrections, added hymn verses, rewritten short prayers) belong to the prayer-topics stream, not this feature, and are not part of the reviewed commit. They should be committed separately and not squashed into the footer work.

</details>

<details>
<summary>Files changed</summary>

- `src/components/layout/AppShell.tsx` — mounts `DailyVerse` in a new verse line inside the footer.
- `src/components/layout/DailyVerse.tsx` — new component: deferred chunk fetch, sessionStorage day cache, reference + ellipsised text render.
- `src/data/bible.ts` — new `FlatVerse` type and memoized `getAllVersesFlat` export over the existing JSON loader.
- `src/utils/dailyVerse.ts` — new pure helpers: FNV-1a `dateSeed`, validated `pickDailyIndex`, local-time `todayKey`.
- `src/styles.css` — footer compaction (padding/gap/wordmark), column layout, and verse-line/ref/text styles; mobile query updated.
- (tests, uncommitted/adjacent) `src/test/dailyVerse.test.ts`, `src/test/dailyVerse.component.test.tsx` — determinism, integration, and component coverage.

Full diff: `git show f1f43d3` on `master`.
</details>
