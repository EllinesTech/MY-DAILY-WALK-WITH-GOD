# Audio / TTS Investigation Report
## MY-DAILY-WALK-WITH-GOD

---

## Summary (answer-first)

**The BibleView already has a fully-wired, real TTS player** (`AudioPlayer.tsx`) that uses the
Web Speech API (`window.speechSynthesis`). It reads every verse in the current chapter aloud,
word-by-word highlight included. It is not a stub — it is functional code.

**However, the user cannot currently "sit and listen to verses" easily** because:

1. The **DailyVerse** component (sidebar footer) shows only a **reference** (`Book Chapter:Verse`),
   not the verse text — so there is no way to hear it without navigating to BibleView first.
2. The **HomeView** "WORD TO CARRY" panel renders a hard-coded verse string `"Trust in the Lord
   with all your heart."` with no audio button at all.
3. **HymnsView** is a pure placeholder — title/author list only, no audio, no lyrics.
4. There is no "Listen to today's verse" shortcut anywhere on the home screen or in the sidebar.

---

## Evidence

### 1 — HymnsView.tsx
**File:** `src/features/hymns/HymnsView.tsx`  
**What it does:** Renders a static list of hymn cards (title, author, one-line note) from
`sampleHymns` in `content.ts`. Each card has a Heart "save" button only.  
**Lines 1–32:** The entire component. The final `<p className="notice">` on line 31 reads:
> "Audio and complete hymn texts will be added only where public-domain status or permission is verified."

**Verdict:** Placeholder only. No audio, no lyrics, no TTS.

---

### 2 — DailyVerse.tsx
**File:** `src/components/layout/DailyVerse.tsx`  
**Where it renders:** `src/components/layout/Sidebar.tsx`, line 81 — in the sidebar footer.  
**What it renders (lines 72–79):**
```tsx
<p className="footer-verse">
  <span className="footer-verse-icon" aria-hidden="true">✦</span>
  <span className="footer-verse-label">Today's Verse · </span>
  <span className="footer-verse-ref" data-testid="daily-verse-ref">
    {verse.book} {verse.chapter}:{verse.verse}
  </span>
</p>
```
It renders **reference only** (`Genesis 1:1`-style string). The `verse.text` field exists on the
`FlatVerse` object (see §8 below) but is **never rendered here**.  
**No audio button, no TTS, no verse text visible.**

---

### 3 — AudioPlayer.tsx
**File:** `src/components/bible/AudioPlayer.tsx`  
**Technology:** Web Speech API — `window.speechSynthesis` and `SpeechSynthesisUtterance`.  
**NOT a placeholder.** Full implementation:

| Feature | Status |
|---|---|
| Play / Pause / Stop buttons | ✅ Implemented (lines 240–276) |
| Voice gender selection (Female / Male) | ✅ Implemented; preferred voice list tried in priority order (lines 24–42) |
| Speed control (0.75×, 1×, 1.25×, 1.5×) | ✅ Implemented |
| Word-by-word highlight via `onboundary` | ✅ Implemented (lines 155–175); Firefox fallback included |
| Verse-level highlight during playback | ✅ Via `onVerseChange` callback to BibleView |
| Sequential chapter playback | ✅ `playFromIndex` recursive closure (lines 196–220) |
| Voice loading (Chrome async, Firefox sync, 3s timeout) | ✅ Implemented (lines 72–115) |
| SSR / no-speech guard (`hasSpeech`) | ✅ Line 55 |

**Props accepted:**
```ts
interface AudioPlayerProps {
  verses: Array<{ verse: number; text: string }>
  bookTitle: string
  onVerseChange?: (verseIndex: number | null) => void
  onWordChange?: (verseIndex: number | null, wordIndex: number | null) => void
  t: Record<string, string>
}
```
The player is **only instantiated inside BibleView** (`src/features/bible/BibleView.tsx`, line 282),
rendered when `verses.length > 0`.

---

### 4 — dailyVerse.ts utility
**File:** `src/utils/dailyVerse.ts`  
**What it exports:** Three pure functions — no verse data at all:
- `dateSeed(dateStr: string): number` — FNV-1a hash of a `YYYY-MM-DD` string
- `pickDailyIndex(dateStr: string, total: number): number` — deterministic index from seed
- `todayKey(now?: Date): string` — returns local-time `YYYY-MM-DD`

The utility **returns no verse text or reference**. The actual verse object comes from
`getAllVersesFlat()` (data layer), which the `DailyVerse` component calls directly. The utility
only provides the index-selection math.

---

### 5 — BibleView.tsx read-aloud capability
**File:** `src/features/bible/BibleView.tsx`  
**Status:** Fully wired. The `AudioPlayer` is rendered at line 282:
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
When the user opens the Bible view to any chapter and that chapter's verses load, the audio
player bar appears and they can press Play to hear the entire chapter read aloud with
word-by-word highlighting.

---

### 6 — Global TTS / audio grep results

```
grep -r 'speechSynthesis|SpeechSynthesis|new Audio|\.speak|tts|TTS' src/ --include='*.ts' --include='*.tsx' -l
```
Three files returned:
- `src/content.ts` — the match is the string `"Isaac Watts"` (the `ts` in `Watts` matches). No real TTS code.
- `src/data/hymns.ts` — same false positive (`Watts` again). No real TTS code.
- `src/components/bible/AudioPlayer.tsx` — the real TTS implementation.

**Conclusion:** TTS exists in exactly one place: `AudioPlayer.tsx`. No other component uses
speech synthesis or the HTML5 `Audio` constructor.

---

### 7 — Routing / navigation system
**File:** `src/App.tsx`  
**Method:** Custom state-based routing — no React Router, no URL changes.  
`const [active, setActive] = useState<SectionId>('home')` (line 32) tracks the current view.  
`renderView()` (lines 72–115) is a switch statement that returns the appropriate component.  
Navigation happens by calling `setActive(id: SectionId)`, either from sidebar nav buttons or
from within views (e.g., HomeView's "Begin today's devotion" button).  
`SectionId` values: `'home' | 'devotion' | 'bible' | 'plans' | 'hymns' | 'prayers' | 'journal' | 'bookmarks' | 'academy' | 'settings'`.

---

### 8 — FlatVerse data shape
**File:** `src/data/bible.ts`, lines 22–29  
```ts
export interface FlatVerse {
  book: string      // e.g. "Genesis"
  chapter: number   // e.g. 1
  verse: number     // e.g. 1
  text: string      // full verse text, e.g. "In the beginning God created..."
}
```
`VerseEntry` (used inside AudioPlayer and BibleView verses array):
```ts
export interface VerseEntry {
  verse: number
  text: string
}
```
No `translation` field on either type. The version/translation is tracked separately as
`BibleVersion` state in BibleView and passed to `getChapterVersesByVersion()`.

---

## Conclusions

### What works today
- A user who navigates to **Holy Bible** (any book/chapter) can press the **Play** button and
  hear the chapter read aloud with voice, speed, and word-highlight controls.

### What is missing for "sit and listen to verses"

| Gap | Impact |
|---|---|
| DailyVerse shows reference only, not text | User sees `Daniel 3:5` in sidebar but cannot hear or read it without extra navigation |
| No TTS button on DailyVerse | The most natural "listen to today's verse" entry point does not exist |
| HomeView "WORD TO CARRY" panel has no audio | Hard-coded verse shown, no speak button |
| No "listen" shortcut on the home screen | User must know to go to Bible → chapter to hear anything |
| HymnsView has no audio or lyrics | Placeholder only; stated explicitly in the UI |

### Recommended fixes (do not implement here — plan only)

1. **DailyVerse component** — render `verse.text` below the reference, and add a small TTS
   speak button that creates a `SpeechSynthesisUtterance` with the verse text and calls
   `window.speechSynthesis.speak()`. This is the highest-value fix: the sidebar is always
   visible and the daily verse is the user's first touchpoint.

2. **HomeView "WORD TO CARRY" panel** — either replace the hard-coded verse with the real daily
   verse from the data layer (using `getAllVersesFlat` + `pickDailyIndex`), or add a speak
   button to the existing hard-coded text. Connecting it to real data is preferred.

3. **A standalone `VersePlayer` utility hook or component** — a small reusable
   `speakText(text: string, rate?: number)` function extracted from AudioPlayer so DailyVerse
   and HomeView can invoke TTS without duplicating the voice-selection logic.

4. **HymnsView** — out of scope for the "listen to verses" request; leave the existing notice.

The core TTS infrastructure (AudioPlayer) is solid and does not need to be rewritten — it only
needs to be made accessible from outside BibleView.
