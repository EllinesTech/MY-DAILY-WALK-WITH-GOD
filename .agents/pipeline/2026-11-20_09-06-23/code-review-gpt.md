# Compact footer with date-seeded daily verse

The footer of the app shell was slimmed down (padding, wordmark height, mobile spacing) and gained a new `DailyVerse` component that shows one KJV verse with its reference (`Book Chapter:Verse`). The verse is picked by hashing the local date with FNV-1a and indexing into a flat array of all 31,102 verses, so every reload within a day shows the same verse and each new day rotates. The 4 MB Bible JSON is loaded through the existing data layer (`getAllVersesFlat`, a memoized walk over `bible-kjv.json`), deferred to `requestIdleCallback` so it never competes with initial render, and the day's pick is cached in `sessionStorage` so the big chunk is fetched at most once per session. Tests cover determinism, integration with the real JSON, component rendering, and a guard that no verse text is duplicated into the new source files.

**Watch for:** every visitor now downloads the full ~4 MB Bible chunk once per session just to render one footer line (inherent to the "use the existing dataset, don't duplicate" requirement, but worth a conscious decision); the `sessionStorage` cache is parsed without shape validation; a page kept open across midnight keeps yesterday's verse; and the working tree carries an unrelated Kiswahili prayer-content edit.

**Verdict**: APPROVED

## High-level view

Selection is a pure, dependency-free `dateSeed`/`pickDailyIndex` pair that turns `YYYY-MM-DD` into a stable array index, with malformed input failing loudly by design; the same verse is guaranteed for all users on the same local date, and the `sessionStorage` cache makes the day's second visit skip the chunk fetch entirely.

The 4 MB payload is the structural cost of the requirement not to duplicate verse text: any verse could be the daily pick, so the whole dataset must be resident. The change mitigates this well (idle-time deferral with a 2s/3s cap, session cache), but a fresh session still pays the download, and the footer now triggers it on every page of the app rather than only in the Bible reader. A tiny build-time generator that picks the verse into a small module would avoid the cost, at the price of violating the no-duplication constraint the task imposed.

The footer compaction is a straightforward CSS change: padding cut from `6px 20px` to `4px 12px`, wordmark from 18px to 14px, mobile footer tightened to match. The verse line is a 9px italic single line with ellipsis, reference in gold bold, and a reserved `min-height` so the footer doesn't jump when the verse arrives.

Error handling is fail-open to nothing: on any fetch failure or empty dataset the component renders `null` and the footer simply has no verse. That's the right posture for a decorative element, but there is no retry and no fallback verse, so a user whose chunk fetch fails never sees a verse that session.

<details>
<summary>Issues (8)</summary>

1. **4 MB chunk per session for one footer line** — every new session on any page triggers the full Bible download once (idle-deferred). Inherent to the no-duplication requirement; if unacceptable, generate the day's verse at build time into a small module (accepting a single duplicated verse per day) or accept the cost consciously.
2. **Unvalidated sessionStorage cache** — the cached JSON is parsed with no shape check; a corrupt or foreign value under the `daily-verse:*` key could set `verse` to a non-object and crash the footer render. Validate the parsed shape (or wrap in try) before trusting it.
3. **Stale verse across midnight** — the day key is computed once at mount; a tab left open past midnight shows yesterday's verse until reload. Cheap fix: re-resolve when `todayKey` changes (e.g. a midnight `setTimeout` or focus-time recheck).
4. **No retry on transient fetch failure** — a failed chunk fetch at the 2–3 second mark means no verse for the rest of the session; retry on window focus or visibility change.
5. **Unrelated Kiswahili prayer edits in the working tree** — `src/data/prayers/existingTopics.ts` has ~49 lines of uncommitted rewording/hymn-verse additions unrelated to this feature. Commit separately so the feature diff stays reviewable.
6. **Weak adjacent-day test** — the "distinct adjacent indices" test only requires one distinct pair across a week, which is nearly vacuous; tighten it (all 7 distinct, or a collision-rate bound over a year) if rotation quality matters.
7. **Reference-only hover for full text** — the full verse is only available via the `title` attribute, which touch devices don't expose. Consider a tap-to-expand or `aria-label` with the full text.
8. **9px verse font on mobile** — nothing in the mobile media query bumps the 9px verse text up; verify readability on a small screen.

</details>

<details>
<summary>Details</summary>

### Date-seeded selection and its determinism contract

`src/utils/dailyVerse.ts` is deliberately pure: `todayKey` builds a local-time `YYYY-MM-DD` string, `dateSeed` runs FNV-1a over it, `pickDailyIndex` returns `seed % total` after validating input. The local-timezone key is the right call for a devotional app: the "day" rolls over at the user's midnight, not UTC's. Users in different timezones therefore see different verses on the same calendar date, which is consistent with the per-day requirement rather than a defect.

One behavioral edge: `pickDailyIndex` throws `RangeError` on malformed input by design, and the component calls it *outside* its try/catch so the throw surfaces as an unhandled rejection rather than being swallowed into the silent error state. Since `todayKey` always produces a well-formed key and `flat.length === 0` is checked first, this path is unreachable in practice. But if it ever fired in production the footer would just stay empty with only a console rejection — the same visible outcome as the swallowed failure it's guarding against.

### The 4 MB fetch: mitigated but inherent

`getAllVersesFlat` is memoized per session, the component defers calling it via `requestIdleCallback` (3s cap) with a `setTimeout(2000)` fallback, and the picked verse is cached under a date-stamped `sessionStorage` key.

The residual cost stands: any visitor who never opens the Bible reader now downloads the 4 MB chunk once per session, on every page of the app, because the footer renders on all routes through `AppShell`. The idle deferral keeps it off the critical path, but on a slow metered connection a one-line footer verse is the reason for a multi-megabyte fetch. Alternatives were constrained by the task: precomputing the pick at build time would require either duplicating the chosen verse's text (explicitly forbidden) or shipping the whole dataset anyway. Given the constraint, the current design is the honest option; the decision worth making explicit is whether the constraint should be relaxed to permit a per-day single-verse module generated from the canonical JSON.

### Cache trust boundary

The `sessionStorage` read path is the one place untrusted data enters the render: `JSON.parse` of whatever sits under `daily-verse:<date>`. The value is trusted as a `FlatVerse` with no validation. If the key ever holds `null` (e.g. a `setItem` of a failed pick from a future or sibling code path, or a stale entry from an older version), `JSON.parse("null")` returns null, `cached` is truthy, and the render dereferences `verse.book` on null, throwing inside the footer render and taking the whole shell down. React renders the error through the nearest boundary; there is none here, so this would blank the app. The write side only ever stores valid picks, so this needs an external actor (older deployment, another tab, manual tampering) — but storage is a shared trust boundary and the fix is a one-line shape check. (possible)

A second, milder aspect: old day keys are never evicted, so entries accumulate for the life of the session tab. Harmless at one small object per day.

### Day rollover and lifecycle

The day key is captured once inside the mount-time effect, so the verse is frozen for the lifetime of the component. A long-lived tab that crosses midnight keeps showing yesterday's verse — arguably "the verse you started the day with," but it contradicts the once-per-day rotation for that user until the next reload. A midnight-scheduled re-resolve or a recheck on window focus would close the gap. (likely, low severity)

### Footer compaction and rendering

`styles.css` cuts footer padding to `4px 12px`, wordmark to 14px, tightens the mobile footer, and stacks the verse line above the wordmark row in a column layout. Two details matter beyond the raw shrink: the wrapper reserves 12px of `min-height` so the footer's height is stable before the verse resolves (no layout shift two seconds in), and the reference is a separate span so it survives the ellipsis even for long verse text. The 9px verse font is at the edge of comfortable readability, and the mobile query doesn't bump it up — inspect on a small screen before calling the compaction done.

### Error posture

Failures anywhere in the storage-or-fetch pipeline collapse to `state: 'error'`, which renders `null` — the footer simply has no verse, and the wordmark row still renders. There is no retry, no fallback verse, and only a `console.warn`. The gap: the failure is permanent for the session (the idle effect runs once), so a transient network blip at the 2–3 second mark means no verse all day until reload. A cheap retry-on-focus would recover it.

### Test coverage

The pure selector is tested for stability, in-range output across 60 days, and loud failure on malformed dates and bad totals. Integration tests run against the real JSON: >31,000 verses, non-empty text, known book names, memoized reference identity. The component test renders in jsdom, verifies nothing appears before the fallback timer, then asserts the rendered reference matches `flat[pickDailyIndex(todayKey(now))]` exactly, and re-renders across two mounts to confirm the same verse — which exercises the reload-determinism acceptance criterion at the component level. A novel guard test scans the new source files for long string literals and known verse samples, mechanically enforcing the no-duplicated-text requirement.

Not covered: cache-hit behavior in isolation (the component test's second mount goes through the cache but doesn't assert the fetch was skipped), cache-corruption handling, the cross-midnight case, and any assertion that the 4 MB chunk stays off the initial page load in a built bundle. The adjacent-day distinctness test is weak enough (≥1 distinct pair per week) that a pathological collision-heavy hash would pass.

### Unrelated change in the working tree

The uncommitted `existingTopics.ts` diff rewording Kiswahili explanations and appending verses to hymn lyrics is prayer-content work, not part of this feature. It doesn't affect the footer feature, but bundling it into the same change set muddies review and revert boundaries — commit it on its own.

</details>

<details>
<summary>Files changed</summary>

- `src/components/layout/AppShell.tsx` — mounts `DailyVerse` in a new footer verse line above the wordmark row.
- `src/components/layout/DailyVerse.tsx` — new component: deferred chunk fetch, sessionStorage cache, reference + ellipsized text render, fail-open error state.
- `src/data/bible.ts` — adds `FlatVerse` type and memoized `getAllVersesFlat` over the existing JSON loader.
- `src/styles.css` — compacts footer padding/wordmark/mobile, adds verse-line and reference/text styles.
- `src/utils/dailyVerse.ts` — pure FNV-1a date seed, validated index picker, local-time day key.
- `src/test/dailyVerse.test.ts`, `src/test/dailyVerse.component.test.tsx` — selector, integration, component, and no-duplication tests.

Full diff: `git show f1f43d3` (feature commit) plus uncommitted `git diff` on `src/data/prayers/existingTopics.ts`.

</details>
