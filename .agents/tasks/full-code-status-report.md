# Full Code Status Report — MY DAILY WALK WITH GOD

Read-only audit · Branch `master` @ HEAD `eb535fe` · No code changed

> This report supersedes the earlier `.agents/tasks/full-code-audit.md` (which was
> written at `eef7b1d` and reported a broken build and failing tests). The build and
> tests have since been fixed; the prayer library has been completed and committed.
> This report reflects the **current** state at `eb535fe`.

---

## 1. Summary answer

The app is a React 18 + Vite 6 + TypeScript PWA devotional. **The build is green and
the test suite passes (33/33)** at the current HEAD. The two big pieces of in-flight
work that the earlier audit flagged as unfinished — the **full KJV Bible reader**, the
**daily-verse footer/sidebar feature**, and the **20-topic prayer library (Batch D)** —
are all **committed and working**. The prayer library is structurally complete
(20/20 topics marked `COMPLETE`, all fields populated, all English hymns pre-1928
public domain, all Scripture KJV).

What remains is **not broken code, it is unfinished scope and a few quality defects**:

1. **One open code-review verdict, `NEEDS_CHANGES`**, against the prayer library for
   wrong/meaningless **Kiswahili words in 5 hymn lyrics** (travel, repentance,
   healing-sickness, financial-difficulties, work-business). Verified still present at
   HEAD — **this is the single most important open item** (see §7).
2. **Several small bugs** (theme not persisted, `<html lang>` not updated on language
   switch, an unguarded `JSON.parse` on the prayer save path, hardcoded-English strings
   in the Bible reader and audio player, debug `console.log`s in the audio player).
3. **Large unimplemented roadmap scope** — reading plans, Bible Academy, hymn
   library, 365-day devotion, prayer history, search, export/PDF, encryption, sync,
   packaging — all still stubs or not started (intentional, per the roadmap).
4. **Dead code** from the prayer refactor that was never cleaned up, and **i18n gaps**
   where several pages are English-only even when Kiswahili is selected.

Section map: §2 build/test · §3 done · §4 partial · §5 not-done/stubs · §6 errors & bugs ·
§7 open review · §8 dead code · §9 i18n gaps · §10 test-coverage gaps · §11 recommendations.

---

## 2. Build, test, and repo state (verified now)

- **Type check:** `npx tsc -p tsconfig.app.json --noEmit` → **exit 0** (zero type errors).
  `tsconfig.app.json` is `strict`, `noUnusedLocals`, `noUnusedParameters`, `jsx: react-jsx`,
  `lib: ES2022+DOM`. (`tsconfig.json` references app + node configs; both have `noEmit: true`.)
- **Tests:** `npx vitest run` → **6 files, 33 tests, all pass** (2.3 s).
  Files: `bible.test.ts`, `dailyVerse.test.ts`, `dailyVerse.component.test.tsx`, `date.test.ts`,
  `lang.test.ts`, `situations.test.ts`.
- **Lint:** no ESLint config exists — nothing to run.
- **Git:** `master` @ `eb535fe`, **clean tracked tree**. Only untracked items: the
  `.agents/` and `.kiro/` workflow dirs and one source file `src/test/_reviewcheck.ts`
  (an unportable review scratch script — see §8). A second branch `feature/layout-bible-audio`
  exists; `.worktrees/` is empty.
- **Build artifacts:** `dist/` exists and is gitignored. (I did not run `vite build`, which
  writes `dist/`; the `tsc --noEmit` check is the meaningful gate and it passes.)

---

## 3. DONE and working (by feature)

**Bible reader — full KJV, complete.** `src/data/bible-kjv.json` holds **66 books /
1,189 chapters / 31,102 verses** (verified independently with node). Loaded via dynamic
`import()` in `src/data/bible.ts:23` (module-memo `cachedData`), code-split into a ~4.2 MB
chunk; Workbox precache raised to 5 MB (`vite.config.ts`). `getChapterVerses(book, ch)`
(`bible.ts:36`) and `getAllVersesFlat()` (`bible.ts:55`, with memo `cachedFlat`) both present.
`BibleView.tsx`: book search, OT/NT grouping, chapter grid, per-chapter notes
(`daily-walk-notes-{book}-{ch}`), bookmark, highlight, prev/next chapter nav, rejection
handled (no infinite spinner). `AudioPlayer.tsx` (TTS): voice loading with `voiceschanged` +
polling + 3 s timeout, ref-based voice/gender/speed (no stale closures), verse highlight via
`onVerseChange`. Test coverage: `bible.test.ts` checks all 1,189 chapters return ≥1 verse +
10 verse-count spot-checks + John 3:16 text + Rev 22 = 21 verses.

**Daily-verse feature — done and committed** (pipeline `2026-11-20`, commit `f1f43d3`).
`src/utils/dailyVerse.ts` (FNV-1a `dateSeed`, validating `pickDailyIndex`, local `todayKey`).
`src/components/layout/DailyVerse.tsx`: `requestIdleCallback` (fallback `setTimeout 2000`),
`sessionStorage` cache (`daily-verse:<key>`), null-render on error. **Note:** it now renders
inside the **Sidebar** bottom (`Sidebar.tsx` `.sidebar-bottom .verse-mini`), not the footer —
later commits (`6e4720e`, `3e7adbe`, `eb535fe`) moved it and restructured the footer. The AppShell
footer is now the wordmark/tagline/Ellines-Tech credit only. CSS classes `.footer-verse*` and
`.sidebar-bottom`/`.verse-mini` all exist in `styles.css`. Tests: `dailyVerse.test.ts`
(unit + integration + AC6 source-scan) and `dailyVerse.component.test.tsx` (2 component tests,
fake timers) — **the earlier timeout failures are fixed** (uses
`vi.useFakeTimers({ shouldAdvanceTime: true })`).

**Prayer centre — structurally complete (20/20).** `src/data/prayers/existingTopics.ts`
(1,344 lines): **20 topics, all `completenessStatus: 'COMPLETE'`, 0 PARTIAL, 0 DRAFT**
(verified by grep count). Every field populated: bilingual explanations, EN/SW prayers,
EN/SW hymns with full lyrics (8–14 lines), blessings, practical guidance, short + extended
prayers, reflection questions, rights metadata. `PrayerView.tsx` renders the topic grid via
`allPrayerTopics`; `PrayerDetail.tsx` renders scripture, EN/SW toggle, hymn, blessing, guidance,
expandable extended prayer, reflection question, tags, bookmark (localStorage), share
(`navigator.share`/clipboard), print. All 20 English hymns pre-1928 public domain; all 40
Scripture refs KJV. (The earlier audit's "all PARTIAL / `[... pending]`" claim is **stale** —
Batch D part 2 commits `aa8beaf`…`3cc43c4` + fix `d3d2981` completed them.)

**App shell & layout:** `App.tsx` is now ~150 lines (the Phase-1 refactor from the 897-line
monolith is done). Extracted: `AppShell`, `Header`, `Sidebar`, `DailyVerse`, ten feature views
under `src/features/`, UI primitives under `src/components/ui/`, hooks under `src/hooks/`,
`src/types/`, `src/utils/`, `src/storage/`. Footer lives inside `.main-area` (commits `45fc8fe`,
`c522521`, `3e7adbe`) — no overlap. PWA manifest + autoUpdate SW configured.

**Other working features:** Home (dynamic local date via `todayUTC`, quick nav — but see i18n
gaps), Devotion (one static entry), Journal (localStorage CRUD + search, `daily-walk-journal`
draft key + `daily-walk-journal-entries`), Bookmarks (localStorage, deep-link into Bible via
lifted state in `App.tsx`), Settings (language, dark, font size via hooks; export/import all
`daily-walk-*` keys). i18n EN/SW **key parity holds: 88 keys each, zero missing either way**
(verified programmatically; `lang.test.ts` asserts it).

---

## 4. PARTIALLY done / in-progress

- **Prayer library content (Kiswahili quality).** Structurally complete, but the Batch D
  part-2 review left `NEEDS_CHANGES` for word-level Kiswahili errors in 5 hymns — **still open**
  (see §7). This is content/translation quality, not a code defect.
- **i18n (EN/SW).** The string catalogue is complete and parity-checked, but coverage is uneven:
  Sidebar/Header/Settings/Bible/Journal/Bookmarks/PrayerView are translated; Home, Devotion,
  Hymns, Plans, Academy are largely English-only; PrayerDetail and BibleView have missing keys
  (see §9). So the Kiswahili toggle only fully translates part of the app.
- **Bible reader i18n.** Book list, chapter grid, notes UI are translated, but chapter nav and
  status strings are hardcoded English (see §6).
- **`saved[]` quick-save (Home/Devotion/Hymns/Bible verse).** Works in-session but is in-memory
  only (`App.tsx:22` `useState<string[]>([])`) — lost on reload. Not persisted to bookmarks.

---

## 5. NOT done / stubs / not-implemented (intentional, per roadmap `docs/05/06`)

These are **deliberate stubs**, not bugs:

- **Search** (`src/features/search/SearchView.tsx`): "Search functionality coming soon." Not
  imported or routed anywhere in `App.tsx` (no `search` in `SectionId`). Roadmap Phase 2.7.
- **Reading plans** (`PlansView.tsx`): 3 plan cards, all tagged `{t.comingInContentPack}`. No plan
  engine. Roadmap Phase 6.1–6.4.
- **Bible Academy** (`AcademyView.tsx`): 6 course stubs tagged `{t.courseOutlinePlanned}`. No
  lessons/quizzes. Roadmap Phase 6.5–6.6.
- **Hymns** (`HymnsView.tsx`): only 3 metadata-only hymns (`sampleHymns` in `content.ts`) — no
  lyrics, no audio. Roadmap Phase 5.1–5.6.
- **Devotion** (`DevotionView.tsx` / `content.ts:21`): one static entry. No 365-entry pack, no
  date rotation, no prev/next day. Roadmap Phase 3.
- **Home progress** (`HomeView.tsx`): hardcoded "01 / 365" and "Day one of your 2026 walk" — not
  derived from real reading data. Roadmap Phase 7.5.
- **Prayer history / answered-prayer tracking / intercession list / family mode / fasting /
  reminders** — none built. Prayers are saved to `localStorage['daily-walk-prayers']` but
  **there is no UI to view saved prayers**. Roadmap Phase 4.
- **Not implemented at all** (per roadmap, spot-verified): verse-level copy, full-text search,
  cross-references, reading-progress persistence, translation switcher, prayer-history view,
  notifications, journal tagging, journal/PDF export, encrypted storage, cloud sync, AI
  companion, Tauri desktop / Capacitor mobile packaging, French/Arabic locales, WCAG audit,
  self-hosted fonts, high-contrast mode.

---

## 6. ERRORS and bugs (file:line specifics)

**P1 — theme not persisted.** `src/hooks/useTheme.ts`: `useState(true)` hardcoded, `setDark`
only calls `setDarkState`. **No localStorage read or write.** Dark mode always starts `true`
on every reload and never remembers the user's choice. (Contrast `useFontSize.ts` and
`useLanguage.ts`, which both persist correctly.) Also ignores `prefers-color-scheme`.

**P1 — `<html lang>` never updated.** `src/hooks/useLanguage.ts` persists `daily-walk-lang`
but never sets `document.documentElement.lang`. `index.html` has a fixed `lang="en"`. Roadmap
Phase 0.4 ("Update `<html lang>` on language switch") is **not done** — a screen-reader/
SEO correctness gap.

**P2 — unguarded `JSON.parse` on prayer save.** `src/features/prayers/PrayerView.tsx:57`:
`JSON.parse(localStorage.getItem('daily-walk-prayers') ?? '[]')` with **no try/catch**. One
corrupted entry makes "Save prayer" throw on every click. The correct pattern already exists
in `src/storage/index.ts` (`loadBookmarks`/`loadJournalEntries` use try/catch → `[]`). Prayers
are saved to a key (`daily-walk-prayers`) that no other code reads, and there is **no UI to
view saved prayers**.

**P2 — hardcoded English in the Bible reader.** `src/features/bible/BibleView.tsx`:
"Previous Chapter", "Next Chapter", "Loading…", "No verses found for this chapter." are
hardcoded English (not in i18n) even though the rest of the view uses `t.*`. The bookmark
confirmation `alert(\`Bookmarked ${selectedBook} chapter ${selectedChapter}.\`)` (line 73) is
also hardcoded English and uses a blocking `alert()`.

**P2 — debug `console.log` noise in production.** `src/components/bible/AudioPlayer.tsx` logs
on every voice settle and every verse spoken: lines 91, 163, 176, 209, 224, 230, 253
(`console.log`). (`console.warn`/`console.error` on lines 117/151/180/201/205 are legitimate
error handling.) AudioPlayer also hardcodes English labels ("Play", "Pause", "Stop",
"♀ Female", "♂ Male", "Loading voices…", "Verse X of Y", "Paused — Verse X", "Ready") and
accepts but ignores its `bookTitle` prop (`_bookTitle`).

**P2 — blocking `alert()`/`confirm()` in Settings import.** `src/features/settings/SettingsView.tsx:42,46,48`
use `alert(...)` and line 44 `confirm(...)` — blocks the UI. Roadmap Phase 7.4 wants custom modals.

**P3 — mixed "today" time zone.** `src/utils/date.ts` `todayUTC()` + `formatDateLocale(...timeZone:'UTC')`
(used by Home/Devotion/Journal/Bookmarks headers) is **UTC**, while `src/utils/dailyVerse.ts`
`todayKey()` is **local time** (used by the daily verse). For users west of UTC in the evening,
the header date and the daily-verse date can disagree on the day. (Note: the earlier audit's
claim that "chapter-note keys use local time" was inaccurate — chapter notes are keyed by
`book-chapter`, not date.)

**P3 — two `BibleRef` shapes.** `src/types/prayer.ts:2` defines `BibleRef { book, chapter, verse, text, translation }`;
`src/data/situations.ts:1` defines a *different* `BibleRef { reference, text, translation }`.
`src/types/index.ts` re-exports the prayer variant. They are not interchangeable; the situations
variant also uses "Psalm" while `content.ts`/the JSON use "Psalms". Only matters if code mixes
the two — currently they don't (situations is dead in the UI, see §8).

**P3 — `saved[]` not persisted.** `src/App.tsx:22` `useState<string[]>([])`. Hymn/devotion/home
"save" toggles are lost on reload. Bookmarks (the persisted kind) use a separate, working path.

---

## 7. Open code-review verdict (Batch D part 2 — NEEDS_CHANGES)

`.agents/tasks/batch-d-part2/review.md` (pass 2, at HEAD) confirms all four *first-pass*
findings (truncated shortPrayer, stub-depth Kiswahili hymns for topics 1–10, two wording
slips, dirty worktree) were fixed in `d3d2981`/`f1f43d3`. **One blocking finding remains open**,
verified still present in `existingTopics.ts` at HEAD:

- **Wrong/meaningless Kiswahili words in 5 hymn lyrics** (a native reader hits gibberish lines):
  - **travel** (`existingTopics.ts:1120`): "Nilishe hadi sitamwagi zaidi" (×2, for "Feed me till
    I want no more" — `mwaga` = pour/spill, doesn't mean "want"); "chemchemi ya mwanga" for
    "crystal fountain" (should be `chemchemi ya kioo`).
  - **repentance** (`:986`): "Uhirishe moyo wangu" (`hirisha` = hire/rent out) for "Tune my heart";
    "Hapa nainua jabali langu" (`jabali` = crag) for "Here I raise my Ebenezer".
  - **healing-sickness** (`:182`): "Nina upendeleo wa kwenda kwa Mungu kwa sala" (`upendeleo` =
    bias) for "What a privilege"; "Nitweke kila dhiki miguuni Mwako" (non-standard verb; should be
    `Nitupa`).
  - **financial-difficulties** (`:651`): "karibini" (should be `karibuni`), "Nijiungeni nami"
    (should be `Njiungeni nami`), "Ninyi mlio sikia" (should be `mlisikia`).
  - **work-business** (`:718`): "Chukua maisha yangu, yatengwe" dangles for "Consecrated, Lord, to Thee".
- **Non-blocking (owner sign-off wanted):** the Kiswahili hymns are © 2025 Ellines Tech originals,
  not pre-1928 texts — the "pre-1928 only" rule is met on the English side; the Kiswahili side is
  honestly attributed in `rightsMetadata`. Deviates from a literal reading of the requirement.

**This is the single most important open item.** Fix each line against the English source and
have a native Kiswahili speaker read the 5 affected hymns aloud. No code/build change is needed
for this — it is content in `existingTopics.ts`.

---

## 8. Dead code & cleanup (safe to remove)

Confirmed unused — verified by grep across `src`:

- `src/features/search/SearchView.tsx` — never imported, never routed. Placeholder only.
- `src/features/prayers/SituationDetail.tsx` — never imported; superseded by `PrayerDetail.tsx`.
- `src/data/situations.ts` `SITUATIONS` (20 packs) — used **only by its own test**
  (`src/test/situations.test.ts`), not by any UI. PrayerView uses the new `allPrayerTopics`
  model instead. (The test thus validates dead data.)
- `src/content.ts` `sampleVerses` data export (14 chapters of duplicated KJV) — unused;
  `BibleView` uses `getChapterVerses`. (The `t.sampleVerses` *i18n label* is still used as
  "Scripture"/"Maandiko" — that's a different thing and is used.)
- 7 of 8 `src/components/ui/*` primitives — `Button, Card, Dialog, EmptyState, ErrorState, Input,
  LoadingState` are **never imported**; only `Splash` is used (`App.tsx`).
- `src/hooks/useLocalStorage.ts` — never used (views call `localStorage` directly).
- `src/test/_reviewcheck.ts` — **untracked** review scratch script with a **non-portable
  absolute-path import** (`/home/redmask/.../existingTopics.ts`); would break on any other
  machine/CI. It is type-checked by `tsc` (passes) but not run by vitest (doesn't match
  `*.test.*`/`*.spec.*`). It is the only untracked source file.

Removing these (and the now-irrelevant `situations.test.ts`, or repointing it to the live
`allPrayerTopics`) would shrink the surface and stop the test suite from validating dead data.

---

## 9. i18n gaps (Kiswahili experience)

i18n key parity is perfect (88/88), but several screens are effectively English-only when
Kiswahili is selected:

- **HomeView** (`HomeView.tsx`): receives **no `t` prop**; everything is hardcoded English
  ("Make room for God today.", "TODAY'S DEVOTION", "YOUR DAILY RHYTHM", the quick-card labels,
  "WORD TO CARRY", "Save this verse", "YOUR JOURNEY", "01 / 365", "Day one of your 2026 walk").
  Only the date label is lang-aware.
- **DevotionView** (`DevotionView.tsx`): no `t` prop; "Think about it", "Let us pray", "Reflect",
  "Save this devotion" all hardcoded English. Renders the static `devotion` object.
- **HymnsView** (`HymnsView.tsx`): only `t.hymnsAndWorship` is translated; eyebrow, subtext, hymn
  list, "Save hymn", the notice are English.
- **PlansView / AcademyView**: headings/descriptions English; only the eyebrow + the "coming
  soon" tag come from i18n.
- **PrayerDetail** (`PrayerDetail.tsx`): uses **8 i18n keys that do not exist** in the catalogue
  — `addBookmark`, `removeBookmark`, `copiedToClipboard`, `share`, `print`, `shortPrayer`,
  `extendedPrayer`, `reflectionQuestion` — so each falls back to its hardcoded English default
  (`t.share ?? 'Share'`, etc.). The status badge ("COMPLETE"/"PARTIAL"/"DRAFT") is also English.
- **BibleView**: chapter nav + status strings hardcoded English (see §6).
- **AudioPlayer**: all control labels hardcoded English (see §6).
- **Journal/Bookmarks/Settings**: mostly translated, but a few hardcoded strings remain
  ("My spiritual journal", "Open", "Chapter", past-entry dates always `en-GB`, export/import
  descriptions, the Settings `alert()`/`confirm()` strings).

Net: selecting Kiswahili fully translates navigation, settings, Bible list/notes, prayer list,
journal, bookmarks; it does **not** translate Home, Devotion, Hymns, Plans, Academy, the Bible
reading-frame nav, the audio controls, or several PrayerDetail labels.

---

## 10. Test-coverage gaps

The 33 passing tests cover: KJV integrity (14), dailyVerse logic+component (13), date (3),
lang parity (3), situations (2, dead data). Gaps:

- **The live prayer library has no automated tests.** `existingTopics`/`allPrayerTopics` — the
  largest, most content-heavy module — is validated only by the untracked, non-portable
  `_reviewcheck.ts` (stub markers, length, paragraph counts, duplication, hymn line counts,
  KJV-only, pre-1928 years). None of that runs in `npm test`. A proper `prayers.test.ts` mirroring
  `_reviewcheck.ts`'s checks would protect the content.
- **No component/render tests** for HomeView, BibleView, PrayerView/PrayerDetail, JournalView,
  BookmarksView, SettingsView, HymnsView, AudioPlayer, Sidebar/Header — only `DailyVerse` has one.
- **No hook tests** (`useLanguage`, `useTheme`, `useFontSize`) — so the theme-non-persistence and
  `<html lang>` bugs (§6) aren't caught.
- **`situations.test.ts` tests dead data**; if `situations.ts` is removed (§8) the test should go
  or move to `allPrayerTopics`.

---

## 11. Recommendations (ranked)

**Critical / do first**
1. **Close the Batch D review.** Fix the 5 Kiswahili hymn wording slips in
   `existingTopics.ts` (§7) against the English sources, have a native speaker verify, then
   re-run the review. This is the only open `NEEDS_CHANGES` and needs no code/build change.
2. **Persist theme.** Make `useTheme.ts` read/write `localStorage` (mirror `useFontSize`) and
   respect `prefers-color-scheme` on first load.
3. **Update `<html lang>`** in `useLanguage.ts` (`document.documentElement.lang = l`) so the
   Kiswahili setting is exposed to assistive tech and search.

**High**
4. **Guard the prayer save path** in `PrayerView.tsx:57` with try/catch (mirror `storage/index.ts`).
5. **Finish i18n on the user-facing pages**: add `t` usage to HomeView/DevotionView/HymnsView/
   PlansView/AcademyView, add the 8 missing PrayerDetail keys to `i18n.ts` (EN+SW), and i18n the
   BibleView chapter-nav/status strings. This makes the existing Kiswahili toggle actually work
   end-to-end.
6. **Add a `prayers.test.ts`** that runs the `_reviewcheck.ts` assertions against
   `allPrayerTopics`/`existingTopics` so content regressions are caught by `npm test`.

**Medium**
7. **Remove dead code**: `SearchView.tsx`, `SituationDetail.tsx`, `situations.ts` (+ repoint or
   drop `situations.test.ts`), `content.ts sampleVerses` data, the 7 unused `ui/` primitives,
   `useLocalStorage.ts`, and either delete or git-track+portablize `_reviewcheck.ts`. Reconcile
   the two `BibleRef` shapes once `situations.ts` is gone.
8. **Strip `console.log` from `AudioPlayer.tsx`** (keep the `warn`/`error`); replace `alert()`/
   `confirm()` (BibleView, PrayerView, SettingsView) with in-page toasts/modals.
9. **Decide `saved[]` persistence** — either persist the quick-save toggles to localStorage or
   remove them in favour of the real bookmark flow.

**Low / scope decisions**
10. **Unify "today"** (UTC vs local) or document the choice, so the header and daily verse agree.
11. **Plan the next roadmap phase**: the next-highest-value real features are the 365-day
    devotion pack, prayer history UI (prayers are already saved but invisible), and the hymn
    library — each unblocks a currently-stub screen.

---

*Audit method: read-only. Build/test verified with `tsc -p tsconfig.app.json --noEmit` (exit 0)
and `vitest run` (33/33). KJV counts, i18n parity, prayer-status counts, and the open Kiswahili
slips were verified programmatically. No source files were modified.*
