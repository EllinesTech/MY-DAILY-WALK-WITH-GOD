# Bible Audio Read-Aloud — Fix Report

## What was broken and why

### 1. "Loading voices…" never resolved (`AudioPlayer.tsx`)

The original code used only the `voiceschanged` event to load voices. In Firefox and Safari, `getVoices()` populates synchronously on first call but `voiceschanged` never fires — so the initial `load()` call returned an empty array (the browser wasn't ready yet at component mount), and the event never re-fired to retry. The status bar condition `voices.length === 0 ? 'Loading voices…' : verseCounter` therefore stayed stuck on "Loading voices…" permanently.

There was also no timeout fallback for environments where voices genuinely never load (sandboxed contexts, some mobile browsers).

### 2. Active verse did not scroll into view (`BibleView.tsx`)

The `activeVerseIndex` state was wired to add the `.verse-reading` CSS class to the correct `<p>` element, but there was no `useEffect` watching `activeVerseIndex` to call `scrollIntoView`. The verse would highlight but scroll position would not follow.

### 3. `.verse-reading` highlight was subtle (`styles.css`)

The existing `.verse-reading` rule used `rgba(201, 168, 76, 0.07)` — nearly invisible against the dark panel background. The highlight needed to be more visible (bright yellow-gold per spec).

---

## Changes made

### `src/components/bible/AudioPlayer.tsx`

- Removed the `voices` useState (it was only used for the now-removed `voices.length === 0` guard in the JSX; voice data is kept in `voicesRef` for callbacks).
- Added `voicesReady` boolean state (default `false`), set to `true` once voices have been loaded or the timeout fires.
- Rewrote the voice-loading `useEffect` with three layers of robustness:
  1. **Immediate call** — `getVoices()` on mount (works in Firefox/Safari where voices are synchronous).
  2. **`voiceschanged` event** — the standard Chrome/Edge path.
  3. **`setInterval` polling every 200ms** — fallback for browsers where the event never fires but voices become available asynchronously.
  4. **3-second `setTimeout` hard cutoff** — if no voices have loaded after 3 s, `voicesReady` is set `true` anyway so the UI shows "Ready" rather than spinning indefinitely.
- A `settled` flag prevents any of the three paths from running more than once.
- Updated `verseCounter` logic to use `!voicesReady` as the guard instead of `voices.length === 0`.
- Updated the JSX span to render `{verseCounter}` directly (the loading check is now inside `verseCounter`).

### `src/features/bible/BibleView.tsx`

- Added a `useEffect` that fires whenever `activeVerseIndex` changes. When it is non-null, it calls `document.querySelector('.verse-reading')?.scrollIntoView({ behavior: 'smooth', block: 'center' })` so the currently-reading verse always centers in the viewport during playback.

### `src/styles.css`

- Updated `.verse-reading` from a nearly-invisible `rgba(201, 168, 76, 0.07)` background to `rgba(255, 215, 0, 0.3)` with a `gold` border-left, making the active verse clearly visible during read-aloud.

---

## Build result

```
✓ built in 2.57s
Exit code: 0
```

No TypeScript errors. The chunk-size warning for `bible-kjv-azVG7VBD.js` (4.2 MB) is pre-existing and unrelated to this change.

---

## Git commit

```
55c5e20  fix: implement Bible audio read-aloud (TTS) with voice selection, verse highlight, and speed control
```
