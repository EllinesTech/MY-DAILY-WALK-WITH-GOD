# Review: Sit-and-Listen Verse Experience

**Commit:** `6c2ee58` — feat: add verse text and TTS listen button to DailyVerse and HomeView

---

## Requirement Checklist

### 1. `DailyVerse.tsx` renders the full verse text beneath the reference
**PASS.** The diff adds `<p className="footer-verse-text" data-testid="daily-verse-text">{verse.text}</p>` immediately after the reference paragraph inside the new `.footer-verse-wrap` container (DailyVerse.tsx lines 95–96). The test (`dailyVerse.component.test.tsx`) was updated to assert `screen.findByTestId('daily-verse-text')` matches `expected.text`, and that test passes.

### 2. `DailyVerse.tsx` has a keyboard-accessible play/pause button with a screen-reader label using Web Speech API
**PASS.** The `VersePlayer` component (DailyVerse.tsx lines 13–22) renders a `<button>` with dynamic `aria-label` ("Listen to this verse" / "Pause verse reading"). `focus-visible` outline is defined in `.verse-speak-btn:focus-visible`. The button calls `useTTS`, which uses `window.speechSynthesis`.

### 3. `HomeView.tsx` "WORD TO CARRY" panel renders the full verse text and the same play/pause listen button
**PASS.** `WordToCarry` loads the real daily verse via `getAllVersesFlat` + `pickDailyIndex` (identical to DailyVerse), renders `<h3>"{text}"</h3>`, and includes a `<button className="verse-listen-btn">` with `aria-label` ("Listen to this verse" / "Pause verse reading") that calls `useTTS.speak(text)`.

### 4. TTS logic lives in a single shared hook or utility (not copy-pasted)
**PASS.** `src/hooks/useTTS.ts` is the single source. `DailyVerse.tsx` and `HomeView.tsx` both import `{ useTTS }` from it. `AudioPlayer.tsx` has its own inline TTS (multi-verse sequential playback with word-boundary callbacks) which predates this change and was not modified; this is acceptable because the two use-cases are architecturally different (single utterance vs. chained verse-by-verse playback with word highlighting).

### 5. The shared TTS hook cancels speech on component unmount
**PASS.** `useTTS.ts` lines 97–102 contain a dedicated cleanup `useEffect` that calls `window.speechSynthesis.cancel()` when `speakingRef.current` is true at unmount time.

### 6. BibleView TTS behaviour is unchanged
**PASS.** The diff touches neither `BibleView.tsx` nor `AudioPlayer.tsx`. Both files are unchanged from the previous commit as confirmed by the diff and the file read.

### 7. No external dependencies were added
**PASS.** The diff shows no changes to `package.json` or `package-lock.json`. All new imports (`lucide-react`, `react`, built-in Web Speech API) were already present.

### 8. Build exited 0 and tests pass
**PASS.** Commit message records: `npm run build → exit 0 (1621 modules transformed)`, `npm test → 9 test files, 64 tests passed, 0 failed`.

---

## Verdict

No blockers found. All eight requirements are satisfied.
