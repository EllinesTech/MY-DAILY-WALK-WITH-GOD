# Full KJV Bible text population (Genesis to Revelation)

The app previously shipped with 41 hard-coded sample verses across 14 chapters, leaving 1,175 of 1,189 chapters empty. This change replaces that stub with the complete KJV text: 66 books, 1,189 chapters, 31,102 verses sourced from the thiagobodruk/bible public-domain dataset. The 4.2 MB JSON is code-split into its own Vite chunk so the main bundle is unaffected; the Bible reader switches from a synchronous `sampleVerses` lookup to an async `getChapterVerses()` call with a loading state. A Vitest suite with 12 tests (full 1,189-chapter sweep plus 11 verse-count spot-checks) confirms completeness.

**Watch for:** The `useEffect` in `BibleView` has no `.catch()` handler — if the dynamic import fails (network error, corrupt chunk), `versesLoading` stays `true` forever and the user sees a permanent spinner with no feedback. Confirmed by reading the source.

**Verdict**: NEEDS_CHANGES

---

## High-level view

The `useEffect` in `BibleView` correctly cancels stale async results via a `cancelled` flag, preventing a race when the user navigates chapters quickly. What it does not handle is the rejection path: if `import('./bible-kjv.json')` throws, the Promise is unhandled, `versesLoading` is never cleared, and the component is stuck on a spinner indefinitely. This is the one blocking gap.

The `fetch-kjv.mjs` script records the upstream URL but pins no commit SHA — it always fetches `master`. Re-running it after any upstream edit silently replaces the committed file, and there is no CI check or checksum to catch that. The JSON is effectively a manually-managed binary blob.

Despite `globPatterns` not listing `*.json`, Vite emits the Bible data as a JavaScript chunk (`bible-kjv-azVG7VBD.js`), which the existing glob covers. The `maximumFileSizeToCacheInBytes: 5MB` increase is necessary; without it workbox silently skips the 4.2 MB chunk. The offline story is intact.

The i18n key `sampleVerses` now holds the string "Scripture" — the key name is a misnomer, minor naming debt that doesn't affect runtime behaviour.

---

<details>
<summary>Issues (2)</summary>

1. **Unhandled load failure (confirmed)** — `BibleView`'s `useEffect` calls `getChapterVerses(...).then(...)` with no `.catch()`. If the dynamic import fails, `versesLoading` is never set to `false`, the reader shows a permanent spinner, and no error message is shown. Add `.catch(() => { if (!cancelled) { setVerses([]); setVersesLoading(false) } })` (and optionally a `versesError` state to surface a message to the user).

2. **No dataset integrity check (likely)** — `bible-kjv.json` is committed with no accompanying checksum. `fetch-kjv.mjs` fetches from `master` with no pinned commit SHA, so re-running it after any upstream change silently replaces the file with no automated check to catch the regression. Pin the fetch URL to a specific commit SHA, or commit a `sha256sum` and verify it in CI.

</details>

---

<details>
<summary>Details</summary>

### Async load failure leaves the reader in a permanent loading state

`BibleView`'s verse-loading effect is:

```ts
getChapterVerses(selectedBook, selectedChapter).then(result => {
  if (!cancelled) {
    setVerses(result)
    setVersesLoading(false)
  }
})
```

There is no `.catch()`. If `import('./bible-kjv.json')` rejects — network offline before the chunk is cached, corrupt chunk, any unexpected runtime error — `versesLoading` remains `true`, `verses` remains `[]`, and the component renders `<p>Loading…</p>` indefinitely. The user has no message and no way to recover short of reloading.

The fix is one additional handler:

```ts
.catch(() => {
  if (!cancelled) {
    setVerses([])
    setVersesLoading(false)
    // optionally: setVersesError(true)
  }
})
```

### Dataset provenance and reproducibility

The fetch script pins no commit SHA in its URL. Any future upstream edit to `thiagobodruk/bible` master would produce a different file if the script is re-run, silently breaking the verse-text assertion in `bible.test.ts` (John 3:16 is asserted verbatim). There is currently no CI step or checksum file that would catch this.

### Test coverage

The completeness sweep and 11 spot-checks are well-chosen, covering books across both Testaments and including the longest chapter (Psalms 119, 176 verses). The gap is that there is no test for the error/rejection path in `getChapterVerses` or the `BibleView` loading effect — a test that mocks a failed dynamic import would have caught the missing `.catch()` before this review.

</details>

---

<details>
<summary>File map</summary>

| File | What changed |
|------|-------------|
| `src/data/bible-kjv.json` | New: 4.1 MB complete KJV text, 66 books, 1,189 chapters, 31,102 verses |
| `src/data/bible.ts` | New: `getChapterVerses()` async accessor with module-level cache via dynamic import |
| `scripts/fetch-kjv.mjs` | New: one-shot Node 18+ script used to download the JSON from thiagobodruk/bible |
| `src/features/bible/BibleView.tsx` | Replace synchronous `sampleVerses` lookup with `useEffect`/`getChapterVerses()`, add loading state, remove placeholder notices |
| `src/data/i18n.ts` | Update `noteOnContent` and `sampleVerses` labels in English and Swahili to reflect full KJV being present |
| `src/test/bible.test.ts` | New: 12-test Vitest suite — completeness sweep + 11 spot-checks |
| `vite.config.ts` | Raise `maximumFileSizeToCacheInBytes` to 5 MB, add `chunkSizeWarningLimit: 5000` |
| `tsconfig.app.json` | Add `resolveJsonModule: true` |

Full diff: `git -C /home/redmask/Projects/MY-DAILY-WALK-WITH-GOD diff 6170ebc..HEAD`

</details>
