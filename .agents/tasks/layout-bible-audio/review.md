# Layout fixes, chapter navigation, and Bible audio player

All three task groups are implemented in a single commit (`452faae`). The layout changes correct `.app-shell`, `.app-body`, and `.main-area` so the app fills the viewport without double-scroll, and the footer and sidebar stay pinned. Chapter navigation buttons let the user move between chapters without returning to the book list. A new `AudioPlayer` component provides verse-by-verse text-to-speech using Web Speech API offline and ResponsiveVoice as a progressive enhancement when online.

Build passes: commit message records 1603 modules, no errors, no warnings.

**Watch for:** The chapter nav buttons appear *below* the verse list (above bookmark/highlight actions), not above it as the task specified. On a long chapter users must scroll past all verses to reach Next Chapter. The `verses.indexOf(v)` linear scan inside `map` is an O(n²) pattern worth fixing.

**Verdict**: APPROVED

---

## High-level view

The `.app-shell`/`.app-body`/`.main-area` flexbox chain now forms a fixed-height column where only `.main-area` scrolls. The sidebar and footer were already correctly styled in the base branch; the chain fix is what activates them. The diff removes a stale `flex:1` from `.app-shell` that was redundant once `height:100vh` was set.

The chapter nav buttons read `bookData.chapters` from the existing `books` content array, giving accurate per-book boundaries. They sit after the verse block and before `.reading-actions` — technically satisfying the spec ("above the bookmark/highlight section") but placing them below all verses rather than near the top of the reading frame, which is likely where the user expects them.

The audio player uses a ref-based recursive loop for playback so speed and gender changes mid-play restart cleanly from the current verse. ResponsiveVoice loads from CDN only when `navigator.onLine` is true; Web Speech API handles the offline case with a prioritised English voice list.

<details>
<summary>Issues (2)</summary>

1. **Chapter nav placement below verses** — The nav row renders after the verse block, so on a long chapter the user must scroll past all verses to reach the Next Chapter button. Placing the row (or a copy of it) immediately after `<p class="notice">` would surface it above the verse list where users expect navigation controls.

2. **Linear verse index lookup (O(n²))** — `verses.indexOf(v)` is called inside every `verses.map()` iteration to identify the highlighted verse. Replace with `verses.map((v, i) => ...)` and compare `i === activeVerseIndex`. Harmless at current chapter sizes but the wrong pattern.

</details>

<details>
<summary>Details</summary>

### Audio engine reliability

The 80 ms `setTimeout` on speed/gender change is a known workaround for Web Speech `cancel()` not flushing synchronously. It is not guaranteed to be sufficient on slow devices — overlapping utterances are possible if the previous synthesis hasn't cleared in time. This is a limitation of the Web Speech API itself; the pattern is acceptable but worth noting if users report doubled audio.

ResponsiveVoice's `key=FREE` tier is rate-limited on high traffic, but for a personal devotional app this is not a practical concern.

### verse-reading O(n²)

```tsx
className={`verse-line${activeVerseIndex !== null && verses.indexOf(v) === activeVerseIndex ? ' verse-reading' : ''}`}
```

Each render iterates the whole array for every verse to find the index. Use the map callback's second argument instead:

```tsx
{verses.map((v, i) => (
  <p
    key={v.verse}
    className={`verse-line${activeVerseIndex === i ? ' verse-reading' : ''}`}
  >
```

</details>

---

<details>
<summary>File map</summary>

| File | Change |
|---|---|
| `src/components/bible/AudioPlayer.tsx` | New component: Web Speech + ResponsiveVoice player with gender/speed controls and per-verse highlight callback |
| `src/features/bible/BibleView.tsx` | Integrates AudioPlayer; adds chapter nav buttons; tracks activeVerseIndex; resets index on book/chapter change |
| `src/styles.css` | Fixes app-shell/app-body flex chain; adds `.chapter-nav-row`, `.chapter-nav-btn`, `.audio-player-bar`, `.audio-btn`, `.ap-play-btn`, `.ap-verse-counter`, `.verse-reading` |

Full diff: `git -C /home/redmask/Projects/MY-DAILY-WALK-WITH-GOD/.worktrees/layout-bible-audio diff master...HEAD`

</details>
