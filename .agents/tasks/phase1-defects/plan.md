# Phase 1 Defects — Implementation Plan

**Worktree:** `/home/redmask/Projects/MY-DAILY-WALK-WITH-GOD/.worktrees/phase1-defects`  
**Build:** `npm run build` → `tsc -b && vite build`  
**Tests:** `npm test` → `npx vitest run` (6 files, 33 tests, all currently pass)  
**Type-check only:** `npx tsc -p tsconfig.app.json --noEmit`

---

## Cross-cutting concerns

- **Defects 1 & 2** (theme persistence + OS fallback) are a single two-part fix to `useTheme.ts`.
- **Defect 3** (HTML lang) is a one-line addition to `useLanguage.ts`; it must ship before or with defect 6 so that BibleView i18n is exercised with the correct lang attribute.
- **Defect 5** (remove blocking dialogs) touches BibleView, PrayerView, PrayerDetail, and SettingsView — the same files touched by defect 6 — so both are batched into one commit to avoid merge conflicts.
- **Defect 8** (standardize date handling) adds a new helper function and updates callers; the existing `date.test.ts` must be extended before the callers are changed so the tests serve as a regression net.
- **Defect 9** (unify BibleRef types) involves `src/data/situations.ts`, which is dead code in the UI. The correct fix is to remove the conflicting local `BibleRef` declaration from `situations.ts` and have it use the canonical type from `src/types/prayer.ts` — this resolves the type conflict without breaking the build or the `situations.test.ts` that still runs against it.
- **Defects 10 & 4** are linked: defect 10 (persist quick-saved verses) and defect 4 (guard JSON.parse) both touch `PrayerView.tsx` and `src/storage/index.ts`. Implement them together and add the storage helpers before modifying the view.

---

## Implementation Plan

- [ ] 1. **Fix theme persistence and OS fallback (`useTheme.ts`)**

  Rewrite `useTheme.ts` to mirror the pattern from `useFontSize.ts`: read the saved preference from `localStorage('daily-walk-theme')` on first render, apply the theme to `document.documentElement` via a `data-theme` attribute, and write back on every change. On first load with no stored value, check `window.matchMedia('(prefers-color-scheme: dark)').matches` as the default. Once the user explicitly calls `setDark`, write `localStorage` and honour that value on all future reloads, ignoring the OS preference from then on.

  Also add a `useEffect` that applies `document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')` on mount and whenever `dark` changes — mirroring `useFontSize`'s `applyFontSize` / `useEffect` pairing. The existing `AppShell.tsx` uses `className={dark ? 'app-shell dark' : 'app-shell light'}` — this class-based approach must continue working. The `data-theme` attribute is an extra parallel application for forward-compatibility; do not remove the className logic.

  **Files:**
  - `src/hooks/useTheme.ts` — full rewrite

  **New tests to add** (`src/test/theme.test.ts`):
  - Confirm that when `localStorage` has no value, the hook initialises to `matchMedia` result.
  - Confirm that after `setDark(false)`, `localStorage.getItem('daily-walk-theme')` equals `'light'`.
  - Confirm that on a fresh call with `localStorage` pre-set to `'light'`, `dark` initialises to `false`.

  **Verify:** `npm test` — all 33 existing tests plus the 3 new theme tests pass. `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

- [ ] 2. **Update `<html lang>` on every language switch (`useLanguage.ts`)**

  Add one line to the `setLang` setter: `document.documentElement.lang = l`. Also add a `useEffect(() => { document.documentElement.lang = lang }, [lang])` for the initial mount (covering the case where `lang` was persisted as `'sw'` from a previous session and the page loads with the default `lang="en"` in `index.html`). The read of `localStorage` in the `useState` initialiser already fires before the first render, so the effect on mount will immediately set the correct lang.

  **Files:**
  - `src/hooks/useLanguage.ts` — add `document.documentElement.lang = l` in `setLang` and add `useEffect` for initial sync

  **New tests to add** (append to `src/test/lang.test.ts`):
  - Mock `document.documentElement.lang` via jsdom, call `setLang('sw')`, confirm `document.documentElement.lang === 'sw'`.
  - Call `setLang('en')`, confirm `document.documentElement.lang === 'en'`.

  **Verify:** `npm test` — the two new lang-attribute tests pass alongside all existing lang tests.

---

- [ ] 3. **Guard prayer localStorage JSON.parse (`PrayerView.tsx` + storage layer)**

  Move the prayer persistence into `src/storage/index.ts`, following the existing pattern for `loadBookmarks` and `loadJournalEntries`: add `loadPrayers(): SavedPrayer[]` (with `try/catch → []`) and `savePrayers(prayers: SavedPrayer[]): void`. Define `SavedPrayer` as `{ text: string; date: string }` in `src/types/index.ts`.

  In `PrayerView.tsx:57`, replace the inline `JSON.parse` block with a call to `loadPrayers()` and `savePrayers(...)`. Remove the `alert(t.prayerSaved)` from the same handler (this alert is covered under defect 5 — the guard fix and the toast replacement are done in the same edit to avoid reopening the file). Instead set a local `savedMsg` state that shows an inline confirmation (see defect 5 item for the toast pattern).

  **Files:**
  - `src/storage/index.ts` — add `SavedPrayer` import, `loadPrayers`, `savePrayers`
  - `src/types/index.ts` — add `SavedPrayer` interface
  - `src/features/prayers/PrayerView.tsx` — replace inline JSON.parse with `loadPrayers()`/`savePrayers()`

  **New tests to add** (append to or create `src/test/storage.test.ts`):
  - `loadPrayers()` with valid JSON returns the array.
  - `loadPrayers()` with corrupted JSON (e.g. `'not-json'`) returns `[]` without throwing.
  - `loadPrayers()` with `null` (key absent) returns `[]`.
  - `savePrayers` roundtrips: save an array, call `loadPrayers`, get back the same array.

  **Verify:** `npm test` — 4 new storage tests pass. Build: `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

- [ ] 4. **Remove blocking dialogs — replace `alert()`/`confirm()` with non-blocking UI**

  Implement a minimal `Toast` component: a fixed-position `<div>` that appears for 3 s then fades. Add it to `AppShell.tsx` as a portal target, or implement it as a self-contained hook `useToast(): { toast: (msg: string) => void, ToastNode: ReactNode }`. The simplest approach (fewest new files, consistent with the codebase's direct-DOM pattern) is a small `src/components/ui/Toast.tsx` component that accepts `{ message: string | null }` and auto-dismisses via a `useEffect` timeout, controlled by a `toastMsg` state in each view or lifted to `AppShell`.

  **Chosen approach:** Add `toastMessage` state and `showToast(msg)` helper inside each affected view (not lifted to App) — this keeps the state local and avoids threading a prop through App. Each view imports `Toast` and renders `<Toast message={toastMessage} />`.

  For the `confirm()` in `SettingsView` (import data overwrite warning): replace with an inline confirmation row that renders only when a file has been selected: show the file name, a "Confirm restore" button and a "Cancel" button. This is non-blocking and clearer than a modal.

  **Files to change:**

  - `src/components/ui/Toast.tsx` — **create** (`{ message: string | null; onDismiss: () => void }` props, auto-dismiss after 3 s via `useEffect`)
  - `src/features/bible/BibleView.tsx` — replace `alert(\`Bookmarked…\`)` on line 73 with `showToast(t.bookmarkSaved ?? \`Bookmarked …\`)`. Add `bookmarkSaved` key to i18n (see defect 6).
  - `src/features/prayers/PrayerView.tsx` — the `alert(t.prayerSaved)` is already removed in item 3 above (the save-confirmation inline message). No further change needed here for defect 5.
  - `src/features/prayers/PrayerDetail.tsx` line 110 — replace `alert(t.copiedToClipboard ?? 'Copied to clipboard!')` with `showToast(t.copiedToClipboard ?? 'Copied to clipboard!')`.
  - `src/features/settings/SettingsView.tsx` lines 42–48 — replace all three `alert()` and the one `confirm()` with: (a) an `importState` local state (`'idle' | 'pending' | 'done' | 'error'`) plus a pending-file ref, (b) an inline confirmation UI, (c) toast messages for success/error/no-data-found cases.

  **Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0. No `alert(` or `confirm(` remain in `src/` (manual scan). `npm test` — all tests still pass.

---

- [ ] 5. **Localize Bible reader messages (i18n)**

  Add the missing i18n keys to both `en` and `sw` objects in `src/data/i18n.ts`, then replace the hardcoded strings in `BibleView.tsx` and `AudioPlayer.tsx`.

  **New keys to add** (both `en` and `sw` must be updated simultaneously to preserve the parity invariant checked by `lang.test.ts`):

  | Key | English value | Kiswahili value |
  |-----|---------------|-----------------|
  | `previousChapter` | `'Previous Chapter'` | `'Sura Iliyopita'` |
  | `nextChapter` | `'Next Chapter'` | `'Sura Inayofuata'` |
  | `loadingVerses` | `'Loading…'` | `'Inapakia…'` |
  | `noVersesFound` | `'No verses found for this chapter.'` | `'Hakuna mistari iliyopatikana kwa sura hii.'` |
  | `bookmarkSaved` | `'Chapter bookmarked.'` | `'Sura imewekwa alama.'` |
  | `addBookmark` | `'Bookmark'` | `'Weka alama'` |
  | `removeBookmark` | `'Remove bookmark'` | `'Ondoa alama'` |
  | `copiedToClipboard` | `'Copied to clipboard!'` | `'Imenakiliwa!'` |
  | `share` | `'Share'` | `'Shiriki'` |
  | `print` | `'Print'` | `'Chapa'` |
  | `shortPrayer` | `'Short Prayer'` | `'Sala Fupi'` |
  | `extendedPrayer` | `'Extended Prayer'` | `'Sala Iliyopanuliwa'` |
  | `reflectionQuestion` | `'Reflection'` | `'Tafakari'` |
  | `audioPlay` | `'Play'` | `'Cheza'` |
  | `audioPause` | `'Pause'` | `'Simama'` |
  | `audioStop` | `'Stop'` | `'Acha'` |
  | `audioFemale` | `'♀ Female'` | `'♀ Mwanamke'` |
  | `audioMale` | `'♂ Male'` | `'♂ Mwanaume'` |
  | `audioLoadingVoices` | `'Loading voices…'` | `'Inapakia sauti…'` |
  | `audioVerseOf` | `'Verse {n} of {total}'` | `'Mstari {n} kati ya {total}'` |
  | `audioPausedVerse` | `'Paused — Verse {n}'` | `'Imesimama — Mstari {n}'` |
  | `audioReady` | `'Ready'` | `'Tayari'` |

  Note: `audioVerseOf` and `audioPausedVerse` use `{n}`/`{total}` placeholders; replace them in `AudioPlayer.tsx` via a simple inline `replace('{n}', …).replace('{total}', …)` — no i18n library is needed.

  `AudioPlayer.tsx` does not currently receive `t`; it needs a `t: Record<string, string>` prop added to `AudioPlayerProps`. Update `BibleView.tsx` to pass `t` through to `<AudioPlayer>`.

  **Files:**
  - `src/data/i18n.ts` — add 22 new keys to both `en` and `sw` sections
  - `src/features/bible/BibleView.tsx` — replace `'Previous Chapter'`, `'Next Chapter'`, `'Loading…'`, `'No verses found for this chapter.'` with `t.previousChapter`, `t.nextChapter`, `t.loadingVerses`, `t.noVersesFound`; also pass `t` to `<AudioPlayer>`
  - `src/components/bible/AudioPlayer.tsx` — accept `t` prop; replace all hardcoded English strings with `t.*` lookups; replace `verseCounter` string literals with interpolations using `t.audioVerseOf`, `t.audioPausedVerse`, `t.audioLoadingVoices`, `t.audioReady`

  **Verify:** `npm test` — the existing `lang.test.ts` "matching keys" test passes (this test checks that `en` and `sw` have the same keys, so it will fail until both sides are updated, then pass once both are added). `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

- [ ] 6. **Remove production console noise from `AudioPlayer.tsx`**

  Delete the 7 `console.log` lines from `AudioPlayer.tsx` (lines 91, 163, 176, 209, 224, 230, 253). Keep the 4 `console.warn` / `console.error` calls (lines 117, 151, 180, 201, 205) — these report genuine errors (voice timeout, missing speechSynthesis, utterance error, empty verses array) that are useful in production debugging.

  **Files:**
  - `src/components/bible/AudioPlayer.tsx` — remove the 7 `console.log` calls

  **Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0. `npm test` — all tests still pass. Manual check: `grep 'console\.log' src/components/bible/AudioPlayer.tsx` returns nothing.

---

- [ ] 7. **Standardize date handling — one locale-aware helper everywhere**

  The root cause: `date.ts` uses UTC for all date operations (`todayUTC()`, `formatDateLocale` with `timeZone: 'UTC'`), while `dailyVerse.ts` uses local time (`todayKey()`). For users west of UTC in the evening, these produce different calendar dates.

  **Decision:** standardize on **local time** throughout, using `todayKey()` from `dailyVerse.ts` as the authoritative "today" string, and add a new `todayLocal(): Date` helper and an updated `formatDateLocale` that omits the `timeZone: 'UTC'` override so the browser formats in the user's local timezone.

  Specifically:
  1. Add `todayLocal(): Date` to `src/utils/date.ts` — returns `new Date(year, month, date)` using local `getFullYear/getMonth/getDate`, parallel to `todayUTC()` but local.
  2. Remove `timeZone: 'UTC'` from `formatDateLocale` in `src/utils/date.ts` so it formats in the browser's local timezone.
  3. Update `HomeView.tsx`: replace `todayUTC()` with `todayLocal()` (import from `src/utils/date`).
  4. `DevotionView.tsx`, `JournalView.tsx`, `BookmarksView.tsx`: check whether they call `todayUTC()` directly — if so, update to `todayLocal()`. (Audit shows only `HomeView` calls `todayUTC()` directly in the UI; journal/bookmarks use `new Date().toISOString()` for entry timestamps, which is correct UTC for storage. No change needed there.)
  5. Keep `todayUTC()` in `date.ts` — do not remove it; it may be useful for UTC-normalised comparisons. Add a JSDoc comment: `/** @deprecated prefer todayLocal() for display; use only when UTC day is explicitly needed */`.

  **New tests to add** (extend `src/test/date.test.ts`):
  - `todayLocal()` returns a Date whose `getHours()` / `getMinutes()` / `getSeconds()` are all 0 (midnight boundary) — this confirms no time component leaks.
  - `formatDateLocale` with a date constructed via local components (not UTC) produces the expected string without timezone shift — test with a date like `new Date(2024, 1, 29)` (Feb 29, 2024 — a leap year) to verify leap-year correctness: should format as `'29 February 2024'` in `en`.
  - `formatDateLocale` for Feb 29 in `sw` does not throw.

  **Files:**
  - `src/utils/date.ts` — add `todayLocal()`, remove `timeZone: 'UTC'` from `formatDateLocale`, add deprecation JSDoc to `todayUTC()`
  - `src/features/home/HomeView.tsx` — replace `todayUTC()` import and call with `todayLocal()`
  - `src/test/date.test.ts` — add 3 new test cases

  **Verify:** `npm test` — the 3 new date tests pass alongside the existing 3. `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

- [ ] 8. **Unify BibleRef types — remove the conflicting definition in `situations.ts`**

  `src/data/situations.ts` defines its own local `BibleRef { reference: string; text: string; translation: 'KJV' }`, which conflicts with the canonical `BibleRef { book, chapter, verse, text, translation }` exported from `src/types/prayer.ts` and re-exported by `src/types/index.ts`.

  `situations.ts` is dead code in the UI (confirmed: not imported in `App.tsx` or any view). The `Situation` type from it is re-exported by `src/types/index.ts` only as a type convenience. The only consumer is `src/test/situations.test.ts`.

  **Fix:** Remove the local `BibleRef` definition from `src/data/situations.ts` and import `BibleRef` from `../../types/prayer`. The `Situation.bibleRefs` field uses the situations-specific shape (`reference: string`), which is incompatible with the canonical `BibleRef`. Since `situations.ts` is dead UI code, the cleanest fix is to rename the field to `bibleRefStrings: Array<{ reference: string; text: string; translation: 'KJV' }>` in `situations.ts` and keep the local anonymous type inline (not exported as `BibleRef`). This breaks no consumer because the only consumer is `situations.test.ts`, which accesses `.bibleRefs` — update the test to use `.bibleRefStrings`.

  Remove the `Hymn` re-declaration from `situations.ts` as well (it duplicates `Hymn` from `src/types/prayer.ts` with a different shape). Use an inline anonymous type for the situations-specific hymn fields (`firstVerse` instead of `lyrics`).

  Also fix the `Psalm` vs `Psalms` discrepancy: `situations.ts` uses `"Psalm"` in reference strings; the canonical book name in `bible-kjv.json` and `content.ts` is `"Psalms"`. Since these are `reference: string` fields (free text, not a lookup key), this is a data fix not a type fix — update the string values in `situations.ts` from `"Psalm"` to `"Psalms"` wherever they appear.

  **Files:**
  - `src/data/situations.ts` — remove exported `BibleRef` and `Hymn`; rename `bibleRefs` to `bibleRefStrings`; fix `"Psalm"` → `"Psalms"` in reference strings
  - `src/test/situations.test.ts` — update field access from `.bibleRefs` to `.bibleRefStrings`
  - `src/types/index.ts` — remove `export type { Situation } from '../data/situations'` if the `Situation` type is no longer needed outside the test; or keep the re-export if it costs nothing (it passes type-check). Keep the re-export — removing it is a separate cleanup.

  **Verify:** `npx tsc -p tsconfig.app.json --noEmit` exits 0 with no `BibleRef` conflict. `npm test` — all tests pass, including `situations.test.ts`.

---

- [ ] 9. **Persist quick-saved verses — wire `saved[]` to localStorage**

  `App.tsx:22` has `useState<string[]>([])` for quick-save toggles (hymns, devotion, home "WORD TO CARRY" verse). These are lost on reload. Wire them to localStorage key `'daily-walk-quick-saves'`.

  Add `loadQuickSaves(): string[]` and `saveQuickSaves(items: string[]): void` to `src/storage/index.ts`, following the guarded `try/catch → []` pattern. Initialize `saved` state with `useState<string[]>(loadQuickSaves)` in `App.tsx`. In `toggleSaved`, call `saveQuickSaves(next)` after computing the new array.

  **Files:**
  - `src/storage/index.ts` — add `loadQuickSaves`, `saveQuickSaves`
  - `src/App.tsx` — change `useState<string[]>([])` to `useState<string[]>(loadQuickSaves)`, update `toggleSaved` to call `saveQuickSaves(next)`

  **New tests to add** (append to `src/test/storage.test.ts` created in item 3):
  - `loadQuickSaves()` with no key returns `[]`.
  - `loadQuickSaves()` with corrupted JSON returns `[]`.
  - Roundtrip: `saveQuickSaves(['Proverbs 3:5'])` → `loadQuickSaves()` returns `['Proverbs 3:5']`.

  **Verify:** `npm test` — 3 new storage tests pass. `npx tsc -p tsconfig.app.json --noEmit` exits 0.

---

- [ ] 10. **Fix verified Kiswahili hymn translation errors in `existingTopics.ts`**

  Fix the five topics with confirmed translation errors, as identified in the `NEEDS_CHANGES` review and the full-code-status report. For each, the English source lyric is authoritative; find the correct Kiswahili equivalent. Apply fixes only where the error is verifiable against the English source. Where natural Kiswahili is ambiguous or uncertain, leave a `// REVIEW: native speaker needed` comment and do NOT fabricate.

  **Topic: `travel` (line 1114 of `existingTopics.ts`)**

  English: *"Feed me till I want no more"* → Kiswahili error: `"Nilishe hadi sitamwagi zaidi"` (`mwaga` = pour/spill — wrong verb).  
  Fix: `"Nilishe hadi sitahitaji zaidi"` (`haji` = need/want — correct meaning).

  English: *"Open now the crystal fountain"* → Kiswahili error: `"Fungua sasa chemchemi ya mwanga"` (`mwanga` = light).  
  The English "crystal fountain" means a clear/transparent spring. Standard Kiswahili for crystal is `kioo` (mirror/glass) or `cristali` (direct loan). Fix: `"Fungua sasa chemchemi ya kioo"`.

  Apply both fixes; the second occurrence of `"Nilishe hadi sitamwagi zaidi"` on the same line (the repeat) must also be fixed.

  **Topic: `repentance` (line 980 of `existingTopics.ts`)**

  English: *"Tune my heart to sing Thy grace"* → Kiswahili error: `"Uhirishe moyo wangu kuimba neema Yako"` (`hirisha` = hire/employ — wrong).  
  Fix: `"Uratibu moyo wangu kuimba neema Yako"` (`ratibu` = tune/arrange — correct).

  English: *"Here I raise mine Ebenezer"* → Kiswahili: `"Hapa nainua jabali langu la shukrani"` (`jabali` = rock/crag — a possible interpretation but overly literal and unnatural for the proper noun "Ebenezer"). The word "Ebenezer" means "stone of help" in Hebrew (1 Sam 7:12). `jabali` is defensible as a rough translation but loses the proper-noun meaning.  
  **Decision:** flag this line with `// REVIEW: 'Ebenezer' is a proper noun (stone of help); 'jabali' (crag) loses the theological meaning — native-speaker review recommended` and leave the existing text intact, since a forced substitution risks introducing a worse error. This is the "unverifiable — flag for native review" case.

  **Topic: `healing-sickness` (line 176 of `existingTopics.ts`)**

  English: *"What a privilege to carry / Everything to God in prayer!"* → Kiswahili error: `"Nina upendeleo wa kwenda kwa Mungu kwa sala"` (`upendeleo` = bias/favouritism — wrong).  
  Correct Kiswahili for "privilege/honour": `fahari` or `heshima`. Fix: `"Nina fahari ya kwenda kwa Mungu kwa sala"`.

  English: *"Take it to the Lord in prayer"* → Kiswahili: `"Nitweke kila dhiki miguuni Mwako"` (non-standard verb form).  
  Standard Kiswahili: `Nitupe` (from `-tupa`, to lay/cast) or `Nilaze` (from `-laza`, to lay down). Fix: `"Nitupe kila dhiki miguuni Mwako"` (`tupa` = cast/throw — natural for "take/lay it at His feet").

  **Topic: `financial-difficulties` (line 645 of `existingTopics.ts`)**

  Error 1: `"karibini"` → Fix: `"karibuni"` (correct plural imperative — "draw near, all of you").  
  Error 2: `"Nijiungeni nami"` → Fix: `"Njiungeni nami"` (correct imperative, dropping the extra `i`).  
  Error 3: `"Ninyi mlio sikia"` → Fix: `"Ninyi mliosikia"` (correct relative clause, one word, past form of `sikia`).

  **Topic: `work-business` (line 712 of `existingTopics.ts`)**

  English: *"Consecrated, Lord, to Thee"* → Kiswahili: `"Chukua maisha yangu, yatengwe"` ("Take my life, let it be set apart" — the word `yatengwe` means "let them be separated/set apart" which is a valid translation of "consecrated"). This is a dangling interpretation rather than a clear error. The existing line is not nonsensical; it reflects a reasonable rendering.  
  **Decision:** flag with `// REVIEW: 'yatengwe' (set apart) renders 'consecrated' — verify natural flow with native speaker` and leave the text intact. Do not introduce a potentially worse substitution.

  **Files:**
  - `src/data/prayers/existingTopics.ts` — apply the 7 verified word-level fixes; add `// REVIEW:` comments on the 2 lines flagged for native-speaker review

  **Verify:** `npm test` — all tests pass (no test currently validates hymn text, but the build must stay green). `npx tsc -p tsconfig.app.json --noEmit` exits 0. After applying fixes, do a final read of each modified lyric aloud to check flow — the commit message must note which lines were changed and which were flagged for native review.

---

## Digest

### Files touched and blocks changed

| File | Block | Covered by test | Notes |
|------|-------|-----------------|-------|
| `src/hooks/useTheme.ts` | Entire file (rewrite) | `src/test/theme.test.ts` (new) | Currently ~8 lines; replace with ~20-line version mirroring `useFontSize.ts` |
| `src/hooks/useLanguage.ts` | `setLang` function + new `useEffect` | `src/test/lang.test.ts` (extended) | Add 2 lines to setter, 3-line effect |
| `src/storage/index.ts` | End of file — add `loadPrayers`, `savePrayers`, `loadQuickSaves`, `saveQuickSaves` | `src/test/storage.test.ts` (new) | Follow `loadBookmarks`/`loadJournalEntries` pattern exactly |
| `src/types/index.ts` | Add `SavedPrayer` interface | `src/test/storage.test.ts` | No existing tests for types; TypeScript check is the gate |
| `src/features/prayers/PrayerView.tsx` | `onClick` handler at line 57 | `src/test/storage.test.ts` (guards) | Replace inline `JSON.parse` + `alert` with `loadPrayers`/`savePrayers` + inline confirmation |
| `src/features/prayers/PrayerDetail.tsx` | `handleShare` at line 110 | Build only | Replace `alert` with `showToast` |
| `src/features/settings/SettingsView.tsx` | `importData` at lines 42–48 | Build only | Replace `alert`/`confirm` with inline confirm row + toast |
| `src/features/bible/BibleView.tsx` | `addBookmark` at line 73; nav buttons at lines 126/130/142; loading/no-verses at ~line 160 | Build + lang test (key parity) | Replace hardcoded strings; add `t` passthrough to `<AudioPlayer>` |
| `src/components/bible/AudioPlayer.tsx` | `settle` log line 91; `speakVerse` logs 163/176; `playFromIndex` logs 209/224/230; `handlePlayPause` log 253; `verseCounter` literals; all button labels | Build + lang test | Remove 7 console.logs; add `t` prop; replace string literals |
| `src/components/ui/Toast.tsx` | New file | Build only | ~25 lines; `{ message, onDismiss }` props, 3 s auto-dismiss |
| `src/data/i18n.ts` | `en` section (add 22 keys after last key); `sw` section (add 22 keys) | `src/test/lang.test.ts` "matching keys" | Parity test will catch any key added to only one side |
| `src/utils/date.ts` | `formatDateLocale` (remove `timeZone: 'UTC'`); add `todayLocal()` | `src/test/date.test.ts` (extended) | Keep `todayUTC()` with deprecation JSDoc |
| `src/features/home/HomeView.tsx` | Import line + `todayLabel` computation (replace `todayUTC` with `todayLocal`) | `src/test/date.test.ts` | One-line change |
| `src/data/situations.ts` | Remove exported `BibleRef` and `Hymn`; rename `bibleRefs` → `bibleRefStrings`; fix `"Psalm"` → `"Psalms"` | `src/test/situations.test.ts` | Dead UI code; test must be updated for renamed field |
| `src/test/situations.test.ts` | Field access `.bibleRefs` → `.bibleRefStrings` | Itself | Update to match renamed field |
| `src/App.tsx` | `saved` state init + `toggleSaved` function | `src/test/storage.test.ts` (guards) | Two-line change |
| `src/data/prayers/existingTopics.ts` | 7 word-level fixes in 5 hymn lyrics + 2 `// REVIEW:` comments | Build only | Lines: 1120 (×2), 1114; 986, 988; 182, 196; 645 (×3); 718 |
| `src/test/theme.test.ts` | New file | Itself | 3 test cases for persistence, OS fallback, explicit override |
| `src/test/storage.test.ts` | New file | Itself | 7 test cases: 4 for `loadPrayers`/`savePrayers`, 3 for `loadQuickSaves`/`saveQuickSaves` |
| `src/test/date.test.ts` | Append 3 new test cases | Itself | `todayLocal()` midnight, leap-year Feb 29 en/sw |
| `src/test/lang.test.ts` | Append 2 new test cases | Itself | `document.documentElement.lang` after `setLang` |

### Build and test commands verified during exploration

- **Type check:** `npx tsc -p tsconfig.app.json --noEmit` — exits 0 at HEAD
- **Tests:** `npm test` → `npx vitest run` — 6 files, 33 tests, all pass at HEAD
- **Full build:** `npm run build` → `tsc -b && vite build`
- **Test config:** `vitest.config.ts` — `environment: 'jsdom'`, `setupFiles: ['./src/test/setup.ts']`, includes `src/**/*.{test,spec}.{ts,tsx}`
- **Test setup:** `src/test/setup.ts` — imports `@testing-library/jest-dom` only

### Order of commits (dependency order)

1. Items 3 + 9 together (storage layer additions first, then view wiring) — avoids reopening `PrayerView.tsx` twice.
2. Items 1 + 2 (theme + lang hooks) — independent of each other but both are hook-level; commit together.
3. Item 7 (date helpers) — extend test file first, then change `date.ts`, then update `HomeView.tsx`.
4. Items 4 + 5 (remove blocking dialogs + i18n) — both touch `BibleView.tsx` and `AudioPlayer.tsx`; do together to avoid a third pass on those files.
5. Item 6 (remove console.log) — simple; commit as a cleanup.
6. Item 8 (unify BibleRef) — purely structural/type fix; commit alone.
7. Item 10 (Kiswahili hymn fixes) — content-only commit; commit last with a clear commit message listing every changed line.
