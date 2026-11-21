# Investigation Report: Sidebar DailyVerse & BibleView TTS

## Summary

**Two distinct problems exist:**

1. **Sidebar (`DailyVerse.tsx`)** renders a `<VersePlayer>` listen/pause button at lines 15–28 and 94. The user wants the sidebar to show only the reference and verse text — no listen button. This is a straightforward removal.

2. **BibleView TTS (`AudioPlayer.tsx`)** is a **fully implemented, non-stub component** wired with real `speechSynthesis` code. It is correctly imported and rendered in `BibleView.tsx`. The build is clean with zero errors. The TTS is **not broken at the code level** — but it may appear broken if the user's browser requires a user gesture (a direct click) to start speech, or if the browser's voice list loads asynchronously and the first click fires before voices are ready. There is also a risk that `verses.length === 0` at the moment the player renders, which disables the Play button.

---

## Evidence

### 1. DailyVerse.tsx — has a listen button that must be removed

**File:** `src/components/layout/DailyVerse.tsx`

- Lines 11–28: `VersePlayer` component, defined as a local function. It calls `useTTS` and renders a `<button>` with Play/Pause icons and a "Listen" label.
- Line 94: `<VersePlayer text={verse.text} />` is rendered as the last child of the `footer-verse-wrap` div, directly below the verse text.
- Lines 1–5: imports `Pause`, `Play` from lucide-react and `useTTS` from `../../hooks/useTTS`.

**What to remove:**
- The `VersePlayer` function (lines 11–28)
- Its usage at line 94 (`<VersePlayer text={verse.text} />`)
- The now-unused imports: `Pause`, `Play` from lucide-react; `useTTS` from `../../hooks/useTTS`

After removal, `DailyVerse` renders only:
- `footer-verse` paragraph: `✦ Today's Verse · <book> <ch>:<v>`
- `footer-verse-text` paragraph: the verse text

### 2. BibleView.tsx — AudioPlayer is imported and rendered correctly

**File:** `src/features/bible/BibleView.tsx`

- Line 18: `import { AudioPlayer } from '../../components/bible/AudioPlayer'`
- Lines 581–587:
  ```tsx
  {verses.length > 0 && (
    <AudioPlayer
      verses={verses}
      bookTitle={`${selectedBook} Chapter ${selectedChapter}`}
      onVerseChange={setActiveVerseIndex}
      onWordChange={(vi, wi) => { setActiveVerseIndex(vi); setActiveWordIndex(wi) }}
      t={t}
    />
  )}
  ```
- The `verses` array comes from `getChapterVersesByVersion(selectedBook, selectedChapter, selectedVersion)` loaded in a `useEffect` (lines ~192–208). The player is **conditionally rendered only after verses load**, so it is never shown with an empty array.
- `BibleView` does **not** import or use `useTTS` — it delegates entirely to `AudioPlayer`.

The grep confirms: BibleView only references `AudioPlayer` at lines 18 and 581. No direct `speechSynthesis`, `useTTS`, or `speak` calls.

### 3. AudioPlayer.tsx — real, working component

**File:** `src/components/bible/AudioPlayer.tsx`

This is a complete implementation. Key facts:

| Aspect | Detail |
|---|---|
| `speechSynthesis` guard | Line 53: `const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window` |
| Voice loading | Lines 73–131: polls `getVoices()` every 200ms, listens to `voiceschanged`, times out after 3s |
| Play/Pause button | Lines 338–344: `handlePlayPause` toggles between `playFromIndex` and `cancelSpeech` |
| Sequential verse playback | `playFromIndex` (lines 219–259): recursive `playNext` closure that calls `speakVerse` and advances on `onend` |
| Word highlighting | `onboundary` event (lines 180–196) fires per word; falls back gracefully if browser doesn't support it |
| Speed controls | 0.75×, 1×, 1.25×, 1.5× (lines 294–305) |
| Voice gender | Female/Male preference lists (lines 24–38); `pickVoice` tries named voices then falls back |
| Stop button | `handleStop` (lines 283–292): cancels speech, resets state |

Props accepted: `verses`, `bookTitle`, `onVerseChange`, `onWordChange`, `t` — all supplied correctly by BibleView.

### 4. useTTS.ts — a separate, simpler hook used only by DailyVerse

**File:** `src/hooks/useTTS.ts`

Returns `{ speaking, speak, stop }`. Used **only** in `DailyVerse.tsx` via `VersePlayer`. It is **not used anywhere in BibleView or AudioPlayer**. AudioPlayer contains its own inline `speechSynthesis` logic (not extracted into `useTTS`).

### 5. Build output — clean

```
✓ 1621 modules transformed.
✓ built in 8.47s
```

No TypeScript errors, no warnings related to TTS, AudioPlayer, or useTTS.

### 6. Data flow trace — verse text to speech engine

```
BibleView
  └─ getChapterVersesByVersion(book, chapter, version)   [async, useEffect]
       └─ verses: VerseEntry[]  { verse: number; text: string }[]
  └─ renders <AudioPlayer verses={verses} ...>

AudioPlayer.handlePlayPause (user clicks Play)
  └─ playFromIndex(0)
       └─ playNext(index)
            └─ speakVerse(verses[index].text, index, callback)
                 └─ new SpeechSynthesisUtterance(text)
                 └─ utter.rate = speedRef.current
                 └─ utter.voice = pickVoice(voicesRef.current, genderRef.current)
                 └─ window.speechSynthesis.speak(utter)
```

The verse text reaches the speech engine through this chain. The text is set at the point `speakVerse` is called; there is no place where it could be dropped or empty when `verses.length > 0`.

---

## Why TTS May Appear Broken in Practice

Even though the code is correct, two browser-level issues can make TTS feel broken:

### A. `voicesReady` state display — the status shows "Loading voices…"
The `verseCounter` span (lines 320–332) shows `t.audioLoadingVoices ?? 'Loading voices…'` until `voicesReady` becomes `true`. If the user clicks Play before that settles (within the first ~200–600ms), the button is not disabled — but `voicesRef.current` will be empty, so `utter.voice` stays `null` and the browser uses its default voice. This is actually handled gracefully.

### B. Chrome's speechSynthesis bug — utterances stall after ~15 seconds
Chrome has a known bug where `speechSynthesis.speak()` stalls on long texts unless you cancel and restart. Chapters with many verses will silently stop mid-way. The current code does not include the standard Chrome workaround (periodic `window.speechSynthesis.pause()` / `resume()` calls or a keepalive timer).

### C. Possible missing i18n keys in `t` prop
`AudioPlayer` uses `t.audioPlay`, `t.audioPause`, `t.audioStop`, `t.audioFemale`, `t.audioMale`, `t.audioReady`, `t.audioLoadingVoices`, `t.audioVerseOf`, `t.audioPausedVerse`. If the `I18N` object in `src/data/i18n.ts` does not define these keys, the fallback strings (`?? 'Play'`, `?? 'Pause'`, etc.) kick in — the UI still works, but buttons will show English regardless of language.

---

## Conclusions & Recommended Fixes

### Fix 1 — Remove listen button from sidebar (required by user)

**File:** `src/components/layout/DailyVerse.tsx`

1. Delete lines 1–2 (the `Pause`, `Play` import from lucide-react).
2. Delete lines 5 (the `useTTS` import).
3. Delete the entire `VersePlayer` function (lines 11–28).
4. Delete line 94 (`<VersePlayer text={verse.text} />`).

The `footer-verse-wrap` div then contains only the reference paragraph and text paragraph.

### Fix 2 — Add Chrome TTS keepalive (fixes silent stall mid-chapter)

**File:** `src/components/bible/AudioPlayer.tsx`

Inside `playFromIndex`, before calling `window.speechSynthesis.speak(utter)` in `speakVerse`, add a `setInterval` that calls `window.speechSynthesis.pause()` then `window.speechSynthesis.resume()` every 10 seconds while `playingRef.current` is true. Clear it on `cancelSpeech` and when `playNext` exits. This is the standard fix for the Chrome 15-second stall bug.

### Fix 3 (optional) — Add i18n keys for AudioPlayer

**File:** `src/data/i18n.ts`

Verify (and add if missing) keys: `audioPlay`, `audioPause`, `audioStop`, `audioFemale`, `audioMale`, `audioReady`, `audioLoadingVoices`, `audioVerseOf`, `audioPausedVerse` for each language in the `I18N` map.

---

## Files touched by these fixes

| File | Change |
|---|---|
| `src/components/layout/DailyVerse.tsx` | Remove `VersePlayer` function + its render call + unused imports |
| `src/components/bible/AudioPlayer.tsx` | Add Chrome TTS keepalive interval |
| `src/data/i18n.ts` | Verify/add AudioPlayer i18n keys (optional) |

No changes to `BibleView.tsx`, `useTTS.ts`, `Sidebar.tsx`, or `App.tsx` are needed.
