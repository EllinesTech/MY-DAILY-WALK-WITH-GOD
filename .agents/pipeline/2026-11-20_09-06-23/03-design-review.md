# Design Review: Compact Nav Footer with Daily Verse (Revision 1)

Reviewed fresh against `01-requirements.md` and verified against the actual source. This revision closes all six prior findings (nested `<p>`, AC6 enforcement, chunk deferral, RangeError disposition, CSS property list, mobile gap) — re-checked each against the new text and all are **Closed**. The findings below are new issues found during source verification.

## Findings

1. **MEDIUM — Component test 6 will fail as written (Testability, item 6).**
   The component defers `getAllVersesFlat()` behind `requestIdleCallback` with a `setTimeout(start, 2000)` fallback. jsdom 31 does **not** implement `requestIdleCallback`, so in tests the verse resolves only after a real 2000 ms timer. Testing Library's `waitFor`/`findBy*` default timeout is 1000 ms, so "render `<DailyVerse now={fixedDate} />`, await the verse text" times out before the fallback even fires. The design nowhere specifies fake timers or a raised timeout.
   **Fix:** specify the timer strategy explicitly, e.g.:
   ```ts
   vi.useFakeTimers()
   render(<DailyVerse now={fixedDate} />)
   await act(async () => { await vi.advanceTimersByTimeAsync(2100) })
   const el = await screen.findByText(/./, {}, { timeout: 3000 })  // safety net
   ```
   or, with real timers, `await screen.findByText(..., {}, { timeout: 4000 })`. Note the 4 MB JSON dynamic import in jsdom also adds real load time to the first render of the suite, so a generous timeout is needed either way.

2. **MEDIUM — sessionStorage payload is unspecified (DailyVerse, Resolution paragraph).**
   The design says a sessionStorage hit "short-circuits the chunk fetch entirely" and to "setItem the pick", but never says what is stored. If the implementer stores only the index or the reference, a cache hit cannot render verse text without fetching the chunk, contradicting the short-circuit. If they store the full verse, the read path needs shape validation.
   **Fix:** specify: `sessionStorage.setItem('daily-verse:' + key, JSON.stringify(verse))` where `verse` is the full `FlatVerse`; on read, `JSON.parse` and validate that the result has non-empty string `book`/`text` and numeric `chapter`/`verse`, falling through to the fetch on anything malformed.

3. **MEDIUM — AC6 as written is unachievable; design's test scopes it silently (Testability, item 7; AC6).**
   Verse text **already exists outside `bible-kjv.json`** in application source: `src/content.ts` (`sampleVerses`, including "In the beginning God…" and "For God so loved…"), `src/data/situations.ts` (John 3:16 at ~line 756), and `src/data/prayers/existingTopics.ts` (~line 1185). A repo-wide grep check per AC6's literal text ("No verse text exists outside `src/data/bible-kjv.json` in application source") fails today, before any new work. The design's test 7 scans only the two new files, which is the right scope, but neither the design nor the requirements state that scope.
   **Fix:** state in the design (and flag to the requirements owner) that the AC6 check is scoped to files touched by this change; the test's docstring should read "no verse text introduced outside bible-kjv.json". Do not attempt a repo-wide assertion — it cannot pass against pre-existing source.

4. **MEDIUM — Unverified deferral rationale: the service worker precaches the 4 MB chunk anyway (DailyVerse, deferred load; Edge cases).**
   `vite.config.ts` sets workbox `globPatterns: ['**/*.{js,css,html,ico,png,svg}']` with `maximumFileSizeToCacheInBytes: 5 * 1024 * 1024`. Vite bundles the dynamic JSON import into a JS asset of ~4 MB+, under the 5 MB cap, so the SW downloads the verse chunk during **install** on first visit regardless of the component's idle deferral. Consequences the design gets wrong or omits:
   - "must not compete with initial app JS/CSS" is only true for main-thread parse/execute, not network transfer.
   - The error-handling row "chunk fetch fails (offline, blocked)" is near-unreachable once the SW has installed and precached; it can only occur on a first-ever visit while offline.
   **Fix:** verify the built chunk name/size at implementation time and either (a) reword the rationale to "defers main-thread parse; the SW precache still transfers the bytes at install" and keep the offline-failure row scoped to "SW not yet installed", or (b) exclude the verse chunk from precache (e.g. `navigateFallbackDenylist`-style exclusion / runtime caching) if the transfer cost actually matters. Pick one and state it.

5. **NIT — `cancelled` flag is never consulted (DailyVerse, effect snippet).**
   `cancel()` sets `cancelled = true`, but the design never shows `resolveVerse` checking it before `setState`. Also the else branch calls `window.setTimeout` unguarded while the ternary condition itself guards on `typeof window !== 'undefined'`.
   **Fix:** in `resolveVerse`, check `if (cancelled) return` after each `await` before setting state; simplify by using `setTimeout` as the only fallback (no `typeof window` needed in the else branch since the design asserts no SSR).

6. **NIT — Effect deps `[]` while reading `now` (DailyVerse).**
   The deferred-load effect closes over `now` but declares no deps, so a re-render with a different `now` never re-resolves. Fine for the test-injection purpose, but state that `now` is read once at mount, or compute `key = todayKey(now)` outside the effect so the single-read intent is explicit and a linter won't flag it.

7. **NIT — Test 7's 80-character literal bound is a weak proxy (Testability, item 7).**
   A verse split into two concatenated short string literals would pass both the length check and the two-substring scan. The substring list is doing the real work. **Fix:** add a few more distinctive verse substrings to the scan (e.g. `"the heavens declare"`, `"though I walk through"`) and drop the arbitrary 80-char rule, or keep it but label it a heuristic.

## Verified Assumptions

- `src/data/bible-kjv.json` contains exactly 66 books, 31,102 verses, and zero empty chapters (executed against the JSON directly).
- JSON `book.name` values match `src/content.ts` `books[].name` exactly, including `Song of Solomon`, `1 Samuel`, `2 Chronicles` — no mapping needed for the flat list.
- `src/data/bible.ts` uses a module-level `cachedData` memo over a dynamic `import('./bible-kjv.json')`, and `getChapterVerses(bookName, chapterNumber)` returns `{ verse: number; text: string }[]` — the `FlatVerse` walk design is feasible against this shape.
- `src/test/bible.test.ts` contains the "all 1,189 chapters return at least one verse" test the design cites.
- `AppShell.tsx` footer markup is exactly as the design describes (wordmark, separators, tagline, credit link, one `.footer-row`).
- `src/styles.css` footer block sits at ~654–700 with `padding: 6px 20px`, `gap: 10px`, `justify-content: center`, `border-top: 1px solid var(--line)`; wordmark `height: 18px`; the mobile query at ~926 sets `.footer { gap: var(--space-2); padding: 5px 12px; }` with `--space-2: 0.5rem`. All compaction deltas and the mobile-conflict fix are accurate.
- Vitest runs jsdom with `@testing-library/react` + jest-dom (`src/test/setup.ts`), `test: vitest run`, include pattern covers `src/test/dailyVerse.test.ts`; `fs.readFileSync` is available in the vitest node context for test 7.
- No existing `DailyVerse` / `daily-verse` identifiers anywhere in `src/` — names are free.
- `todayKey` local-time zero-padded formatting is consistent with FR3 and testable via `new Date(2026, 10, 5)`.

## Unverified / Wrong Assumptions

- **jsdom implements `requestIdleCallback` — it does not.** The component test plan implicitly assumes the verse can be awaited shortly after render; with the 2 s fallback timer it cannot without the fix in Finding 1.
- **"Chunk fetch fails (offline, blocked)" as a realistic error row — wrong.** The workbox precache (5 MB cap, `**/*.js` glob) covers the ~4 MB verse chunk, so offline loads succeed after SW install. The failure mode only exists pre-install.
- **"Deferral keeps the 4 MB chunk from competing with initial app JS" — overstated.** The SW install downloads the chunk at first visit regardless; deferral affects only when the main thread parses it.
- **AC6 ("no verse text outside bible-kjv.json in application source") — already false.** `src/content.ts`, `src/data/situations.ts`, and `src/data/prayers/existingTopics.ts` each embed KJV verse text (Finding 3).

## Verdict

4 MEDIUM, 3 NIT → **CHANGES_REQUESTED**
