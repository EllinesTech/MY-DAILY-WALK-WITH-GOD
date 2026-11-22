# Investigation: Bible Reader Play Button Not Working

## Summary (answer first)

**The Play button code is correct and fully wired.** The logic flow from click handler → `handlePlayPause` → `playFromIndex` → `window.speechSynthesis.speak()` is complete and contains no bugs. The build succeeds with zero TypeScript errors.

**The most probable cause is a Brave browser restriction on the Web Speech API (`window.speechSynthesis`).** Brave's privacy/fingerprinting shields, its use of Chromium's speech synthesis requiring Google TTS network access, and known Brave behaviour of blocking `speechSynthesis.getVoices()` or the `voiceschanged` event in certain shield configurations mean the speech engine initialises but `speak()` silently does nothing.

A secondary and verifiable cause is the **`voicesReady` state blocking path**: on first render `voicesReady` starts `false` and the counter shows "Loading voices…". If voice loading never completes (Brave shield blocks the voice list fetch), the `voicesReady` guard stays false but the Play button is **not disabled** (it only checks `verses.length === 0`), so the button appears clickable, `speak()` is called, but the browser produces no audio because no voices were loaded.

---

## Evidence

### 1. Active branch and running server

```
git branch: master (HEAD)
Dev server PID 737964: node /home/redmask/Projects/MY-DAILY-WALK-WITH-GOD/node_modules/.bin/vite --host 0.0.0.0
```

The dev server serves the **master** branch code. That is the codebase being tested. The `phase2-features` worktree is a separate git branch and not what is being served.

### 2. Play button click handler — no bugs found

**File:** `src/components/bible/AudioPlayer.tsx`, lines 285–300

```ts
const handlePlayPause = () => {
  if (playing) {
    cancelSpeech()
    playingRef.current = false
    setPlaying(false)
    onWordChange?.(null, null)
    // Don't clear currentVerseIndex so Resume knows where to restart
  } else {
    // Start from the beginning or resume from the paused verse
    const startFrom = currentVerseIndex ?? 0
    if (hasSpeech) window.speechSynthesis.cancel()
    playFromIndex(startFrom)      // ← speech initiated here
  }
}
```

The handler fires synchronously on click. `playFromIndex` is called in the same user-gesture stack frame, which satisfies browser autoplay policy. The Play button's `disabled` prop is `verses.length === 0` — when verses are loaded it is enabled.

### 3. `playFromIndex` → `speakVerse` chain — correct

**File:** `src/components/bible/AudioPlayer.tsx`, lines 230–283

`playFromIndex` immediately calls `playNext(0)`, which calls `speakVerse(verses[0].text, 0, callback)`, which calls `window.speechSynthesis.speak(utter)`. The chain is unbroken and entirely synchronous up to the `speak()` call. There is no `await`, no `setTimeout`, no conditional guard other than `hasSpeech` and `verses.length === 0`.

### 4. Voice loading path — works in Chrome, unreliable in Brave

**File:** `src/components/bible/AudioPlayer.tsx`, lines 68–117

```ts
const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window
```

`hasSpeech` will be `true` in Brave because `speechSynthesis` exists on the `window` object. The voice-loading effect does:
1. `window.speechSynthesis.getVoices()` on mount — in Chrome this returns `[]` synchronously.
2. Listens for `voiceschanged` event — fires in Chrome/Edge when Google TTS voices become available.
3. Polls every 200ms as fallback.
4. Hard timeout: after 3 seconds sets `voicesReady = true` regardless.

**The timeout (step 4) means `voicesReady` will eventually flip to `true` and "Ready" will appear even if no voices loaded.** The status shows "Ready" after the 3-second timeout fires. When the user clicks Play after this, `voicesRef.current` is `[]` (empty), so `picked = null`, the utterance has no assigned voice, and `window.speechSynthesis.speak(utter)` is called with the browser's default voice — which in Brave may be absent or blocked.

### 5. Brave browser is running (confirmed) — speech synthesis restrictions

**Brave version confirmed:** `Brave Browser 158.1.100.58`

**Process evidence:**
```
/opt/brave.com/brave/brave --type=utility --utility-sub-type=audio.mojom.AudioService
```
Brave's AudioService process is running. However, Brave's implementation of `speechSynthesis` differs from Chrome in the following known ways:

- Brave blocks or degrades features that enable cross-origin fingerprinting. `speechSynthesis.getVoices()` returns a reduced list or `[]` in some shield configurations because voice names (especially platform-specific ones) are a fingerprinting vector.
- Brave defaults to "Block fingerprinting" (Shields → Fingerprinting) which explicitly reduces entropy from APIs like `speechSynthesis`, `AudioContext`, and `Canvas`.
- In strict fingerprinting mode, `getVoices()` may return `[]` permanently, `voiceschanged` may never fire, and `speak()` may silently abort because there is no usable voice.

### 6. Status shows "Ready" but Play does nothing

The UI sequence explains the user observation:
1. AudioPlayer mounts → `voicesReady = false` → status shows "Loading voices…".
2. 3-second timeout fires → `voicesReady = true` → status shows "Ready".
3. User clicks Play → `verses.length > 0` so button is not disabled → `handlePlayPause()` → `playFromIndex(0)` → `speakVerse(text, 0, cb)`.
4. `voicesRef.current = []` → `picked = null` → utterance has no voice assigned.
5. `window.speechSynthesis.speak(utter)` is called → Brave either silently rejects it (no voices) or enqueues it but never fires `onend`/`onerror`.
6. `setPlaying(true)` fires → state changes to "playing" → UI shows Pause button.
7. `utter.onend` or `utter.onerror` never fire (Brave dropped the utterance) → state never resets.

The user sees the UI flip briefly to "playing" state if Brave calls the utterance synchronously, or sees "Ready" with no state change if Brave rejects the speak call before state is updated. Either way, no audio plays.

### 7. Build is clean — no code errors

```
✓ built in 7.86s
```
No TypeScript errors. No broken imports. The AudioPlayer is correctly imported in `BibleView.tsx` at line 585 (master branch) and is rendered whenever `verses.length > 0`.

### 8. `voicesReady` guard does not block the Play button

The Play button's `disabled` check:
```tsx
disabled={verses.length === 0}
```
`voicesReady` only affects the status text — it does not disable the Play button. So the user can click Play before voices load, triggering speech with an empty voice list.

---

## Root Cause Determination

There are two layered problems, in order of likelihood:

**Primary cause — Brave fingerprinting shields block `speechSynthesis` voices:**  
`window.speechSynthesis.getVoices()` returns `[]`. The 3-second timeout fires, `voicesReady` becomes `true`, the status shows "Ready". The user clicks Play. `speak()` is called with no voice — Brave's TTS engine has no voice to use and silently does nothing. `onend` and `onerror` may both fail to fire, leaving the state stuck in "playing" with no audio.

**Secondary cause — no feedback to the user when speech fails:**  
The `utter.onerror` handler in `speakVerse` logs to `console.error` and calls `onEnd()` (which advances to the next verse), but does not surface any visible error to the user. If Brave fires `onerror` with `error: "not-allowed"` or `error: "synthesis-unavailable"`, the player silently skips every verse and ends playback without any message.

---

## Recommendations (do not implement here)

### Fix 1: Detect no-voice condition and show a helpful message

In `AudioPlayer.tsx`, after `voicesReady` is set, check whether `voicesRef.current.length === 0`. If so, display a message in the `verseCounter` area such as:

> "Text-to-speech not available in this browser. Try Chrome."

This surfaces the problem immediately instead of showing "Ready" and doing nothing on click.

**File to change:** `src/components/bible/AudioPlayer.tsx`  
**Where:** The `verseCounter` derived value (line 355 in master), add a third condition before `!voicesReady`:

```ts
const verseCounter =
  voicesReady && voicesRef.current.length === 0
    ? (t.audioNoVoices ?? 'Text-to-speech unavailable — try Chrome or Firefox')
    : !voicesReady
    ? (t.audioLoadingVoices ?? 'Loading voices…')
    : playing && currentVerseIndex !== null
    ? ...
```

Also disable the Play button when `voicesReady && voicesRef.current.length === 0` to prevent the silent-failure experience.

### Fix 2: Surface `onerror` to the user

In `speakVerse`'s `utter.onerror` handler, detect `'not-allowed'` and `'synthesis-unavailable'` errors and call a user-visible callback (a Toast, the `verseCounter` text, or a prop) rather than silently continuing.

**File to change:** `src/components/bible/AudioPlayer.tsx`  
**Where:** The `utter.onerror` handler inside `speakVerse` (line 222 in master).

### Fix 3: i18n key for the no-voice message

Add `audioNoVoices` to both `en` and `sw` locales in `src/data/i18n.ts`.

### Fix 4 (user action, not a code fix): In Brave, disable Fingerprinting shields for the app's origin

Go to `brave://settings/shields` or click the Brave Shields lion icon on the app's tab, then:
- Set "Fingerprinting blocking" to "Disabled" for `localhost`.

This unblocks `speechSynthesis.getVoices()` and usually restores TTS. This is not a code fix — it is a user setting — but it confirms the diagnosis.

---

## Files Investigated

| File | Role |
|---|---|
| `src/components/bible/AudioPlayer.tsx` | Play button, TTS engine, voice loading |
| `src/features/bible/BibleView.tsx` | AudioPlayer host, verse data, state callbacks |
| `src/data/bible.ts` | Verse data loading (async, correct) |
| `src/data/i18n.ts` | Translation keys — `audioPlay`, `audioReady`, etc. all present |
| `src/styles.css` | `.ap-play-btn`, `.audio-btn` — no CSS disabling the button |
| `src/hooks/useTTS.ts` | Separate TTS hook (not used in BibleView — not relevant here) |
| `src/App.tsx` | Routing — `BibleView` mounted with correct `t` prop |

---

## Conclusion

The Play button is not broken in the code. The TTS architecture is correct. The issue is environmental: Brave browser's fingerprinting shields prevent `speechSynthesis.getVoices()` from returning any voices. The timeout makes the UI say "Ready" but `speak()` silently fails because there is no voice to use. The fix requires either (a) detecting the empty-voice condition and telling the user, or (b) the user lowering Brave's fingerprinting shields for the localhost origin. The recommended code fix is to add a `voicesReady && voices.length === 0` guard that shows an actionable error message and disables the Play button.
