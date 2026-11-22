# Silent Play button failure when TTS voices unavailable (Brave shield)

`AudioPlayer` would show "Ready" after the 3-second voice-loading timeout even when `getVoices()` returned an empty list — Brave's fingerprinting shield blocks the API entirely. Clicking Play produced no audio and no feedback. The fix adds a `noVoices` derived flag after the timeout, routes it through the `verseCounter` display chain to show a human-readable error message, and adds `noVoices` to the Play button's `disabled` condition. Both English and Swahili i18n keys are added. The normal loading path — voices arrive before timeout — is structurally unchanged.

**Watch for:** `noVoices` reads `voicesRef.current.length` at render time. `voicesRef` is a ref, not state, so its `.length` doesn't trigger re-renders — but `noVoices` is derived from `voicesReady` (state), so the render triggered by `setVoicesReady(true)` captures the ref's value at that moment. Correct, but non-obvious.

**Verdict**: APPROVED

---

## High-level view

`noVoices` is computed as `voicesReady && voicesRef.current.length === 0`. `voicesReady` becomes `true` either when voices load or when the 3-second timeout fires. The correctness hinges on an implicit contract: the timeout path calls `setVoicesReady(true)` without writing to `voicesRef.current`, leaving it at `[]`, which is what makes `noVoices` true. The success path calls `settle(v)`, which does write to the ref. If the timeout were ever refactored to call `settle([])`, `noVoices` would still evaluate correctly, so the contract is robust to that specific change — but it's worth knowing the contract exists.

The i18n additions cover both locales with hardcoded component fallbacks, so the UI is never blank if a locale key is missing.

---

<details>
<summary>Issues (0)</summary>

No blocking concerns. No issues to list.

</details>

---

<details>
<summary>Files changed</summary>

- `src/components/bible/AudioPlayer.tsx` — added `noVoices` derived flag; added `noVoices` branch to `verseCounter` ternary; added `|| noVoices` to Play button `disabled` prop
- `src/data/i18n.ts` — added `audioNoVoices` key to `en` and `sw` locales

Full diff: `git diff 6196638..c11964e`

</details>
