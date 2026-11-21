# Bible Reader Rebuild — Code Review (Pass 2)

**Commits reviewed:**
- `1de845b` — `feat: rebuild Bible reader with three-panel layout and verse features`
- `8e5bb3d` — `fix: highlight and scroll to matched verse on search result click (B-1)`

**Files changed:** `src/features/bible/BibleView.tsx`, `src/styles.css`  
**Build/test evidence (from commit messages):**
- Commit `1de845b`: `npm run build` — 0 errors; `npm test -- --run` — 64/64 passed
- Commit `8e5bb3d`: `npm run build` — 0 errors; `npm test -- --run` — 64/64 passed

---

## Prior Blocker Resolution

### B-1 — Search result click does not highlight the matched verse ✅ RESOLVED

The fix in `8e5bb3d` adds `pendingVerseRef = useRef<number | null>(null)` (BibleView.tsx:108), sets `pendingVerseRef.current = r.verse - 1` in the search result `onClick` before calling `navigateTo`, and reads and clears it in the verse-loading `useEffect` after `setVerses(result)` to call `setActiveVerseIndex`. The error path also clears the ref. This correctly reuses the existing `activeVerseIndex` → `.br-verse-reading` → `scrollIntoView` pathway. The fix is correctly implemented and the blocker is resolved.

---

## Requirement Coverage

| Requirement | Status |
|---|---|
| Three-panel layout (left sidebar, center reader, toolbar) | ✅ `.br-layout` flex, `.br-books-panel`, `.br-reader-panel` |
| 66 books, OT/NT grouped, search box, active highlight | ✅ groups by `b.testament`, `br-book-item--active` |
| Center reader: heading, inline superscript verse numbers | ✅ `<h1 className="br-chapter-heading">`, `<sup className="br-verse-num">` |
| Prev/next nav showing chapter/total (e.g. `3 / 50`) | ✅ `{selectedChapter} / {totalChapters}` |
| Version dropdown: KJV active, WEB/ASV/NIV disabled + "coming soon" | ✅ `VERSIONS` array, `br-coming-soon` label |
| Verse highlight toggle via click, `highlights-{book}-{chapter}-{verse}` | ✅ `toggleHighlightStorage`, key format verified |
| Copy verse via right-click context menu | ✅ `onContextMenu` → `handleVerseContextMenu` |
| Long-press context menu | ✅ `contextmenu` event fires on long-press in Android Chrome and iOS Safari (≥13); no native touch handler needed |
| Verse bookmark icon on hover | ✅ `.br-verse-bm` hidden by default, `.br-verse:hover .br-verse-bm` shows it |
| Chapter notes below verse list | ✅ `.br-notes` after verse list and nav |
| Bible search using `getAllVersesFlat()` | ✅ imported and called in debounced effect |
| Debounced 300 ms | ✅ `setTimeout(..., 300)` |
| Max 50 results | ✅ `.slice(0, 50)` |
| Clicking search result navigates | ✅ `navigateTo(r.book, r.chapter)` |
| Clicking search result highlights matched verse | ✅ `pendingVerseRef.current = r.verse - 1` before `navigateTo` |
| Reading progress `bible-last-read`, restored on mount | ✅ `loadLastRead()` → `defaultBook`/`defaultChapter` |
| Font size +/–, 4 sizes, `bible-font-size` persisted | ✅ `FONT_SIZES`, `localStorage.setItem('bible-font-size', size)` |
| Responsive < 768 px: left panel collapses to slide-in drawer | ✅ `@media (max-width: 767px)` rules, hamburger, scrim |
| No new npm packages | ✅ package.json unchanged |
| Existing props preserved: `t`, `bookmarks`, `setBookmarks`, `initialBook`, `initialChapter` | ✅ same interface, all passed from App.tsx |
| AudioPlayer kept | ✅ rendered when `verses.length > 0` |

---

## Blockers

None.

---

## Notes (non-blocking, informational)

- `loadLastRead()` is called on every render (line 93 of BibleView.tsx), not inside a lazy initializer. The return value only seeds `useState`, which ignores it after mount. No correctness impact — just redundant localStorage reads per re-render.
- The `defaultChapter` ternary (line 95) has two identical branches making it dead code. Harmless.
- Highlight scan at chapter load iterates `v = 1..200`. Psalms 119 (176 verses, the longest KJV chapter) is within this bound.
- Context menu uses `position: fixed` with `clientX`/`clientY` coordinates. On scroll the menu stays anchored to viewport coordinates, which is standard context-menu behavior.
