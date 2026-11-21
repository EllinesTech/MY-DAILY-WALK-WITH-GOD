# MY DAILY WALK WITH GOD — Full Audit Report

**Audit type:** Read-only (no code changes, no commits, no server restarts)
**Audited path:** `/home/redmask/Projects/MY-DAILY-WALK-WITH-GOD`
**Branch:** `master`  **HEAD:** `eb535fe` (`style: compact sidebar-bottom section height`)
**Stack:** React 18 + TypeScript 5.7 + Vite 6 + vite-plugin-pwa + Vitest 5

---

## 0. Executive summary

The project is a **working, installable PWA** that builds and type-checks cleanly and passes all its tests (6 files / 33 tests). The most substantial, genuinely-complete features are the **Prayer Centre** (20 topics, all marked COMPLETE, bilingual EN/SW with rich detail views) and the **Bible reader** (the **full KJV is bundled** — 66 books, 1,189 chapters, 31,102 verses — with chapter navigation, bookmarks, notes, highlight and TTS read-aloud).

The biggest gaps are **content and breadth**, not breakage:
- **Daily devotion is a single static entry** — no 365-day programme.
- **Hymns, Reading plans, and Bible Academy are stubs** (placeholder cards/tags, no real content).
- **Search is an unwired placeholder**; **AI companion is entirely absent**.
- **Storage is plain `localStorage`** — no IndexedDB, no versioned migrations, no encryption.
- The **design system (Batch C) was built but never adopted** — 7 of 8 UI components are dead code; feature views use raw className markup.
- A **legacy duplicate prayer data model** (`SITUATIONS` / `SituationDetail.tsx`) survives only because a test still imports it.
- The **docs are stale** (dated Nov 2025; code commits are Nov 2026) and contradict the code in several places — most notably they still claim the full Bible is "not bundled" and tests "do not yet exist", both of which are now false.

No build, TypeScript, or test failures were found. **No linter is configured at all** (no eslint, no `lint` script). A second `vite` dev server is running concurrently in this same checkout (terminal `pts/3`), which is evidence of parallel agent/session activity and a collision risk.

### Status labels used
`COMPLETE` (implemented and working) · `PARTIAL` (usable but incomplete) · `STUB` (interface/scaffold only) · `MISSING` (not present) · `BROKEN` (errors)

---

## 1. Git state

- **Branch (current):** `master`
- **HEAD commit:** `eb535fe82a23d7be31fb6e69e4c7a0a38bc28c0b` — `style: compact sidebar-bottom section height` (Elijah Mwangi, Sat Nov 21 2026)
- **Other branches:** `feature/layout-bible-audio` (local, unmerged)
- **Remote:** none configured — this is a **local-only repository; nothing has ever been pushed** (`git branch -a` shows no `remotes/origin/*`).
- **Stash:** empty.
- **Working-tree status:** no real uncommitted source changes. `git status --short` initially flagged 3 files as ` M` (`src/components/layout/AppShell.tsx`, `src/components/layout/Sidebar.tsx`, `src/styles.css`), but `git diff` was empty and `git update-index --refresh` cleared the flags — these were **stat-only (mtime) differences, content identical**. The only untracked items are tooling/metadata, not feature code: `src/test/_reviewcheck.ts` (a throwaway review helper, not run by the suite), and `.agents/` + `.kiro/` workflow metadata.
- **No "two-worktree" collision:** `.worktrees/` is empty. However, a `vite` dev server is running in this same checkout from terminal `pts/3` (PID 61257, started 13:34) — i.e. **another session/agent is active in the primary workspace**, which is the practical collision risk (see §9).

### Last ~15 commits (oldest → newest, summarised)
| Commit | Summary of what it did |
|--------|------------------------|
| `45fc8fe` | move footer inside `.main-area` so it stops overlapping the sidebar |
| `55c5e20` | Bible audio read-aloud (TTS): voice selection, verse highlight, speed control |
| `f0f6652` | silence chunk-size warning, update i18n strings, add bible integrity tests |
| `eef7b1d` | handle `getChapterVerses` rejection in `BibleView` to prevent infinite spinner |
| `f8367c3` | **Batch D part 1** — introduce `PrayerTopic` type, migrate 20 existing packs |
| `12b5015` | docs: inventory of stubs in existingTopics (20/20 topics partial) |
| `aa8beaf` | **Batch D part 2** — complete topics 1–5 |
| `5b6e300` | unblock build gates for batch D part 2 (dailyVerse test Node APIs + unused import) |
| `35b1c47` | Batch D part 2 — complete topics 6–10 |
| `6f50a56` | Batch D part 2 — complete topics 11–15 |
| `3cc43c4` | Batch D part 2 — complete topics 16–20 |
| `f1f43d3` | feat(footer): compact footer with date-seeded daily verse |
| `d3d2981` | fix(prayers): address batch D part 2 review findings |
| `3e7adbe` | fix: make main footer sticky, readable, and unclipped inside main-area |
| `eb535fe` | style: compact sidebar-bottom section height (HEAD) |

The `dailyVerse` feature referenced in the brief is **already committed** (`f1f43d3` and the build-gate fix `5b6e300`), not in-flight uncommitted work.

---

## 2. Build / test / type / lint / dev-server status (verbatim results)

| Check | Command | Result |
|-------|---------|--------|
| Production build | `npm run build` (`tsc -b && vite build`) | **PASS** — exit 0. 1609 modules transformed; `dist/` written; PWA precache 16 entries (11079.47 KiB); `dist/assets/bible-kjv-*.js` = 4,216 kB chunk; `dist/sw.js` + `workbox-*.js` generated. No errors. |
| Type check | `npx tsc --noEmit` | **PASS** — exit 0, no output. |
| Unit tests | `npm test` (`vitest run`) | **PASS** — exit 0. **6 test files, 33 tests, all passing.** Only non-failing `act(...)` warnings in `src/test/dailyVerse.component.test.tsx` (see below). |
| Lint | — | **NOT CONFIGURED.** No `.eslintrc`/`eslint.config.*`, eslint is not in `package.json` deps, and there is **no `lint` script**. Linting cannot be run. |
| Dev server | `npm run dev` (`vite --host 0.0.0.0`) | **BOOTS** — HTTP 200, Vite ready in ~180 ms. (Note: port 5173 was already in use by a separate session's server; a new instance fell back to 5174.) |

### Test breakdown (verbatim, `npm test`)
```
Test Files  6 passed (6)
     Tests  33 passed (33)
✓ src/test/situations.test.ts (2 tests)
✓ src/test/lang.test.ts (3 tests)
✓ src/test/date.test.ts (3 tests)
✓ src/test/bible.test.ts (12 tests)
✓ src/test/dailyVerse.component.test.tsx (2 tests)
✓ src/test/dailyVerse.test.ts (11 tests)
```
The `bible.test.ts` suite verifies the full KJV: *all 1,189 chapters return ≥1 verse*, Genesis 1 = 31 verses, John 3:16 text is exact, Revelation 22 = 21 verses, plus 8 spot-check chapters — confirming the Bible data is complete and correct.

### Non-failing warnings (verbatim, `src/test/dailyVerse.component.test.tsx`)
```
Warning: An update to DailyVerse inside a test was not wrapped in act(...).
    at DailyVerse (.../src/components/layout/DailyVerse.tsx:7:23)
```
These are test-hygiene warnings only; all tests still pass.

---

## 3. Full source tree inventory (line counts)

Excluding binary assets (`*.png`) and the large JSON. Files in `src/`:

| File | Lines | Note |
|------|------:|------|
| `data/bible-kjv.json` | (1 line) | full KJV, 4,216,125 bytes — single-line minified JSON (so `wc -l` = 0); 66 books / 1189 ch / 31,102 verses |
| `data/prayers/existingTopics.ts` | 1344 | 20 PrayerTopic objects, all COMPLETE |
| `styles.css` | 1444 | main stylesheet; `@import`s `styles/tokens.css` + Google Fonts |
| `data/situations.ts` | 829 | **legacy duplicate** — 20 `Situation` objects; only used by a test |
| `components/bible/AudioPlayer.tsx` | 363 | Bible TTS read-aloud (play/pause/stop, voice gender, speed, verse highlight) |
| `features/prayers/PrayerDetail.tsx` | 314 | rich topic detail (scripture, EN/SW prayer, hymn, blessing, guidance, share/print/bookmark) |
| `App.tsx` | 172 | top-level state router + lifted bookmarks/journal state |
| `features/settings/SettingsView.tsx` | 123 | theme/lang/font/export/import/privacy/editions/help |
| `test/dailyVerse.test.ts` | 112 | pickDailyIndex/todayKey/getAllVersesFlat + "no verse text in source" guard |
| `features/home/HomeView.tsx` | 91 | dashboard |
| `components/layout/Sidebar.tsx` | 91 | nav groups + sidebar-bottom `DailyVerse` |
| `data/i18n.ts` | 208 | en + sw string tables (~80 keys each), `as const satisfies` |
| `styles/tokens.css` | 84 | design tokens (colors, type, spacing, radii, shadows, light theme, reduced-motion) |
| `content.ts` | 183 | sections, single devotion, 3 sample hymns, 9 prayer chips, 66 books, dead `sampleVerses` |
| `features/bible/BibleView.tsx` | 232 | book/chapter/reading frame, search filter, bookmarks, notes, highlight, audio |
| `features/prayers/PrayerView.tsx` | 64 | topics grid + free-form prayer editor |
| `components/layout/DailyVerse.tsx` | 79 | date-seeded footer verse (deferred load + sessionStorage cache) |
| `components/layout/Header.tsx` | 54 | topbar, breadcrumb, offline badge, theme toggle |
| `components/ui/Dialog.tsx` | 80 | accessible modal (unused) |
| `components/ui/Button.tsx` | 78 | token-based button (unused) |
| `components/ui/Input.tsx` | 52 | labelled input (unused) |
| `features/bookmarks/BookmarksView.tsx` | 64 | list/open/delete + associated notes |
| `features/prayers/SituationDetail.tsx` | 76 | **legacy** detail for old `Situation` type (unused) |
| `data/bible.ts` | 75 | `getChapterVerses`/`getAllVersesFlat` via dynamic import of the JSON chunk |
| `features/journal/JournalView.tsx` | 81 | write/save/search/delete entries |
| `components/ui/ErrorState.tsx` | 48 | (unused) |
| `components/ui/EmptyState.tsx` | 40 | (unused) |
| `features/devotion/DevotionView.tsx` | 37 | single static devotion |
| `components/ui/LoadingState.tsx` | 36 | (unused) |
| `utils/dailyVerse.ts` | 31 | pure FNV-1a date seed + `pickDailyIndex` + `todayKey` |
| `features/hymns/HymnsView.tsx` | 30 | 3-hymn list (metadata only) |
| `types/prayer.ts` | 27 | `BibleRef`, `Hymn`, `PrayerTopic` |
| `hooks/useLocalStorage.ts` | 23 | generic hook (unused) |
| `features/academy/AcademyView.tsx` | 23 | 6 course stubs |
| `components/ui/Splash.tsx` | 22 | splash (the **only** UI component actually used) |
| `features/plans/PlansView.tsx` | 19 | 3 plan stubs |
| `types/index.ts` | 18 | re-exports + `BookmarkItem`/`JournalEntry` |
| `test/lang.test.ts` | 18 | en/sw key-parity check |
| `test/situations.test.ts` | 17 | (legacy) SITUATIONS = 20 |
| `hooks/useFontSize.ts` | 25 | persisted + `data-fontsize` applied |
| `hooks/useTheme.ts` | 11 | **not persisted** (resets to dark) |
| `hooks/useLanguage.ts` | 15 | persisted to `daily-walk-lang` |
| `storage/index.ts` | 25 | `localStorage` load/save bookmarks & journal (no IndexedDB) |
| `features/search/SearchView.tsx` | 10 | placeholder ("coming soon") |
| `utils/date.ts` | 9 | `formatDateLocale`, `todayUTC` |
| `main.tsx` | 8 | `createRoot` + `StrictMode` |
| `content/index.ts` | 2 | re-export of `../content` |
| `data/prayers/index.ts` | 4 | `allPrayerTopics = [...existingTopics]` (exactly 20) |
| `vite-env.d.ts` | 6 | `*.png` module decl |
| `test/setup.ts` | 1 | `@testing-library/jest-dom` |
| `test/_reviewcheck.ts` | 48 | **untracked** review helper (absolute-path import; not run by vitest) |

**Directories that do NOT exist** (relevant to the batch plan): `src/services/`, `src/i18n/` (i18n is a single file `data/i18n.ts`), `src/features/ai-companion/`, `src/features/audio/`, `src/content-packs/`.

---

## 4. Feature-by-feature status

### Home / dashboard — `src/features/home/HomeView.tsx` — **PARTIAL**
- Real dashboard: welcome row with **dynamic** date (`formatDateLocale(todayUTC(), lang)` — the old "hardcoded 14 NOVEMBER 2026" issue is **fixed**), today's devotion hero card, 4 quick-access cards (Bible/Prayer/Hymns/Journal) that navigate, "Word to carry" Proverbs 3:5 panel with save toggle, journey progress panel.
- Gaps: progress is **hardcoded `01 / 365`** (not driven by reading data); the `saved[]` save toggle is **in-memory only** (resets on reload). No annual-programme button.

### Prayer Centre — `src/features/prayers/` — **COMPLETE** (with caveats)
- The `PrayerTopic` interface **is used** (`types/prayer.ts`, `data/prayers/index.ts`, `PrayerView.tsx`, `PrayerDetail.tsx`).
- **All 20 topics are `completenessStatus: 'COMPLETE'`** (verified: `grep` finds 20 `id:` entries and 20 `completenessStatus: 'COMPLETE'`, none PARTIAL/DRAFT). **No topics beyond the 20** (`allPrayerTopics = [...existingTopics]`).
- Topics: Thanksgiving, Worship, Healing & Sickness, Protection, Deliverance, Spiritual Warfare, Family, Marriage, Children, Financial Difficulties, Work & Business, Grief & Loss, Fear & Anxiety, Forgiveness, Repentance, Guidance & Wisdom, Travel & Journey, Peace, Salvation, Addiction & Recovery.
- `PrayerDetail.tsx` renders scripture, EN/SW explanation, EN/SW prayer (with EN⇄SW toggle), hymn (EN/SW), blessing, practical guidance, short prayer, expandable extended prayer, reflection question, tags, a COMPLETE/PARTIAL/DRAFT status badge, bookmark (localStorage), share (Web Share/clipboard), print.
- Caveats: the free-form prayer editor (`PrayerView.tsx`) saves to `daily-walk-prayers` localStorage but there is **no prayer-history/answered-prayer UI**. **Legacy duplicate code** survives: `data/situations.ts` (829 lines, a *different* `Situation`/`BibleRef`/`Hymn` shape — `Hymn.firstVerse` vs the new `Hymn.lyrics`) and `features/prayers/SituationDetail.tsx` are kept alive **only** by `test/situations.test.ts`; they are **not rendered** anywhere (`PrayerView` uses `PrayerDetail`, not `SituationDetail`).

### Bible reading — `src/features/bible/BibleView.tsx` + `data/bible.ts` — **COMPLETE (reading); PARTIAL (extras)**
- **Full KJV present:** `data/bible-kjv.json` = 66 books, 1,189 chapters, 31,102 verses (public-domain KJV, source `thiagobodruk/bible`). Loaded via dynamic `import()` so Vite code-splits the 4.2 MB chunk. `getChapterVerses` returns real full-chapter text for every chapter (verified by the 12-test suite).
- Working: book search/filter, Old/New Testament grouping, chapter grid (correct counts from `content.ts` `books`), reading frame with all verses, prev/next chapter nav, chapter bookmark, per-chapter notes (`daily-walk-notes-{book}-{chapter}`), highlight toggle, TTS audio read-aloud (`components/bible/AudioPlayer.tsx` — play/pause/stop, female/male voice, 4 speeds, current-verse highlight).
- **Honest availability state:** when a chapter has no verses it shows "No verses found for this chapter." (the infinite-spinner bug was fixed in `eef7b1d`).
- Not done: **full-text verse search** (only a book-name filter exists), **copy/share a verse**, **verse-level bookmarks** (bookmark stores `verse: 1` hardcoded — effectively chapter-level), **translation switcher**, **Kiswahili Bible**, **cross-references**, **reading-progress tracker**. `content.ts`'s `sampleVerses` (14 hard-coded passages) is now **dead code** — `BibleView` uses `getChapterVerses`, not `sampleVerses`.

### Daily devotion — `src/features/devotion/DevotionView.tsx` — **STUB**
- A **single static devotion** object in `content.ts` (Proverbs 3:5–6, fixed title/reflection/question/prayer, "Foundation Edition · 2026"). The same entry shows every day.
- **No 365-day annual programme**, no pack/loader, no prev/next-day navigation, no Kiswahili devotion content, no dynamic selection by date. (Contrast: the daily *verse* in the sidebar IS date-seeded; the daily *devotion* is not.)

### Hymns — `src/features/hymns/HymnsView.tsx` — **STUB**
- Catalogue = **3 hymns** (`content.ts` `sampleHymns`): Amazing Grace, Holy Holy Holy, When I Survey the Wondrous Cross. Each is **metadata only** — `{ title, author, note }` — **no lyrics**. Rendered as a flat list with a heart save-toggle (in-memory) and a notice: *"Audio and complete hymn texts will be added only where public-domain status or permission is verified."*
- No categories, no search, no full-verse display, no audio, no Kiswahili hymns section. (The richer per-situation hymns live inside the Prayer Centre, not the Hymns section.) Public-domain attribution is asserted via the `note` string ("A public-domain hymn about…") but there is no structured licensing register.

### Journal — `src/features/journal/JournalView.tsx` — **PARTIAL**
- **localStorage**-based CRUD works: write entry (appends, most-recent-first to `daily-walk-journal-entries` via `App` state + `saveJournalEntries`), search/filter past entries, delete entry, dynamic date header.
- Not done: entry tagging/mood, PDF/text export (only the global JSON export exists), encryption, sync. Minor: the textarea draft is separately persisted under `daily-walk-journal` (distinct from the saved-entries key).

### Bookmarks — `src/features/bookmarks/BookmarksView.tsx` — **PARTIAL**
- Chapter-level bookmarks work: list with book+chapter, open-in-Bible navigation (`setNavigateToBible` + `setActive('bible')`), delete, associated chapter note display, dates.
- Gaps: **verse-level is fake** (`BibleView.addBookmark` hardcodes `verse: 1`); devotion/hymn saves are **in-memory only** (the `saved[]` array in `App.tsx`), not persisted.

### Academy — `src/features/academy/AcademyView.tsx` — **STUB**
- 6 course cards (Who is Jesus?, Understanding salvation, How to pray, Learning to read the Bible, The Holy Spirit, Living out your faith) each tagged **"COURSE OUTLINE PLANNED"**. No lessons, no quizzes, no memory verses, no progress, no certificates.

### Settings — `src/features/settings/SettingsView.tsx` — **COMPLETE** (with caveats)
- Real: dark/light toggle, English/Kiswahili language toggle (persisted), font-size Small/Medium/Large (persisted + applied via `data-fontsize`), **JSON export** (iterates `daily-walk-*` keys) and **import** (validates keys, confirms before overwrite), privacy/annual-editions/help notes.
- Caveats: **theme is not persisted** (`hooks/useTheme.ts` keeps dark in `useState` only, no localStorage → reverts to dark on reload); **`<html lang>` is not updated** when switching to Kiswahili (stays `en`); import uses native `confirm()`/`alert()` (no custom modal despite `Dialog` existing).

### Search — `src/features/search/SearchView.tsx` — **STUB / MISSING (unwired)**
- `SearchView` is a 10-line placeholder: *"SearchView — placeholder for future search functionality"* / *"Search functionality coming soon."* It is **not imported by `App.tsx`**, **not in `sections`**, and **not in the nav** — there is no `search` section id. **No global search exists** anywhere. (The Bible view has only a local book-name filter.)

### AI companion — **MISSING**
- No `src/features/ai-companion/` directory, no component, no service, no mock. Entirely absent.

### Audio — `src/components/bible/AudioPlayer.tsx` — **PARTIAL**
- No `src/features/audio/` directory. The only audio is **Bible TTS read-aloud** (`AudioPlayer.tsx`, 363 lines, wired into `BibleView`) using the browser `speechSynthesis` API: play/pause/stop, female/male voice selection, 4 speeds, current-verse highlight, robust voice-loading (event + poll + 3 s timeout). No hymn audio, no offline audio packs, no audio data models beyond TTS.

### Plans — `src/features/plans/PlansView.tsx` — **STUB**
- 3 plan cards ("Start with Jesus" 7-day, "21 days of prayer", "Read the Bible in a year") each tagged **"COMING IN CONTENT PACK"**. No content, no progress, no logic.

### i18n — `src/data/i18n.ts` — **COMPLETE (en + sw)**
- Two locales, **en** and **sw** (Kiswahili), ~80 keys each, defined with `as const satisfies Record<Lang, Record<string, string>>` (compile-enforced key parity). `test/lang.test.ts` confirms matching keys. **No other languages.** This is a single file, not a `src/i18n/` directory. Outstanding: the `Lang` type is `'en' | 'sw'`; switching language does not update `<html lang>`.

### Storage layer — `src/storage/index.ts` — **PARTIAL**
- **Plain `localStorage`** only: `loadBookmarks`/`saveBookmarks`/`loadJournalEntries`/`saveJournalEntries` (keys `daily-walk-bookmarks`, `daily-walk-journal-entries`). **No IndexedDB, no versioned migrations, no encryption** (grep for `indexedDB`/`idb`/`openDB`/`createObjectStore` = none). `hooks/useLocalStorage.ts` exists but is **unused** (App manages state inline).

### Hooks — `src/hooks/` — **PARTIAL**
- Present: `useLanguage` (persisted), `useFontSize` (persisted + applied), `useTheme` (**not persisted**), `useLocalStorage` (**unused**).
- **Missing** (called for in the test checklist `07`): `useSettings`, `useJournal`, `useBookmarks` — `App.tsx` manages bookmarks/journal with inline `useState` + the storage helpers instead.

### UI components — `src/components/ui/` — **COMPLETE but UNUSED (dead)**
- `Button`, `Card`, `Dialog`, `EmptyState`, `ErrorState`, `Input`, `LoadingState` are well-built: token-driven styles, focus management, ARIA (`role="alert"`, `role="status"`, `aria-modal`, `aria-live`, Escape-to-close). **But only `Splash` is imported anywhere** (`App.tsx`). The other 7 have **zero** importers outside their own files (verified by grep). Feature views use raw `<button className="primary-button">` / className markup instead — the design system was built (Batch C) but never adopted.

### Layout — `src/components/layout/` — **COMPLETE**
- `AppShell` (sidebar + scrim + main-area + sticky footer), `Header` (topbar/breadcrumb/offline badge/theme toggle), `Sidebar` (4 nav groups, active dot, profile chip), `DailyVerse` (date-seeded verse in `sidebar-bottom`, deferred load + `sessionStorage` cache). All wired and rendering. (The daily verse renders in the **sidebar bottom**, not the literal `<footer>` — the footer holds wordmark/tagline/credit.)

### Design tokens — `src/styles/tokens.css` — **COMPLETE**
- Colour, typography, spacing, radii, shadows, transitions, a `[data-theme='light']` override, and `prefers-reduced-motion`. **Imported** (`styles.css` line 1: `@import './styles/tokens.css';`). The feature CSS uses the tokens.

### Services — **MISSING**
- No `src/services/` directory. Bible access lives in `data/bible.ts`; there is no separate bible-translation provider, no search service, no i18n service, no AI mock service, no offline/content-pack registry.

### Types — `src/types/` — **PARTIAL**
- Defined: `BookmarkItem`, `JournalEntry` (`types/index.ts`); `BibleRef`, `Hymn`, `PrayerTopic` (`types/prayer.ts`); re-exports `Situation`, `Lang`, `SectionId`. Note a **shape conflict**: `situations.ts` defines its own `BibleRef`/`Hymn` (e.g. `Hymn.firstVerse`, `BibleRef.reference`) that differ from `types/prayer.ts` (`Hymn.lyrics`, `BibleRef.book/chapter/verse`) — two parallel models for the same concept.

---

## 5. Data files

| File | State |
|------|-------|
| `src/data/bible-kjv.json` | **COMPLETE** — full KJV, 66 books / 1189 ch / 31,102 verses; 4.2 MB; dynamic-imported as a separate chunk |
| `src/data/prayers/existingTopics.ts` | **COMPLETE** — 20 `PrayerTopic` objects, all `COMPLETE`; bilingual content, scripture refs, hymns, guidance |
| `src/data/prayers/index.ts` | re-exports `existingTopics`; `allPrayerTopics = [...existingTopics]` (exactly 20) |
| `src/data/situations.ts` | **LEGACY DUPLICATE** — 20 `Situation` objects with a different shape; only used by `test/situations.test.ts`; not rendered |
| `src/data/i18n.ts` | **COMPLETE** — en + sw, ~80 keys each, type-checked parity |
| `src/data/bible.ts` | **COMPLETE** — `getChapterVerses`, `getAllVersesFlat` (module-memoised) |
| `src/content.ts` | Mixed: `sections` (10, no search), `devotion` (single static), `sampleHymns` (3, **no lyrics**), `prayerTopics` (9 chips), `books` (66, canonical), `sampleVerses` (**dead code**) |
| `src/content/index.ts` | re-export of `../content` |
| `src/content/` (dir) | only `index.ts`; **no content packs** |

---

## 6. PWA / service worker

- **Configured** via `vite-plugin-pwa` in `vite.config.ts`: `registerType: 'autoUpdate'`, Workbox `generateSW`, `globPatterns: ['**/*.{js,css,html,ico,png,svg}']`, `maximumFileSizeToCacheInBytes: 5 MB` (so the 4.2 MB Bible chunk is cached).
- **Manifest** (generated `dist/manifest.webmanifest`): `name: 'MY DAILY WALK WITH GOD'`, `short_name: 'Daily Walk'`, `description`, `theme_color: '#11131a'`, `background_color: '#11131a'`, `display: 'standalone'`, `start_url: '/'`, icons `pwa-192.svg` + `pwa-512.svg` (SVG, `purpose: 'any'`).
- `index.html` has `<meta name="theme-color" content="#11131a" />` and `<html lang="en">`.
- Build produces `dist/sw.js` + `workbox-*.js`; precaches 16 entries (~10.8 MB).
- Notes / minor: icons are **SVG only** (no PNG maskable icons); no background-sync or push-notification configuration.

---

## 7. Docs — stated status vs actual code

**Docs present in `docs/`:** `01-REPOSITORY-AUDIT.md`, `02-FEATURE-INVENTORY.md`, `03-TECHNICAL-ARCHITECTURE.md`, `04-UI-UX-DESIGN-SYSTEM.md`, `05-IMPLEMENTATION-ROADMAP.md`, `06-IMPLEMENTATION-STATUS-TRACKER.md`, `07-TESTING-AND-RELEASE-CHECKLIST.md`, `CONTENT_LICENSING.md`, `PROJECT_SCOPE.md`. Plus root `README.md`.

**Docs the brief specifically asked about — all MISSING repo-wide:**
- `CHANGELOG.md` — **missing**
- `ARCHITECTURE_DECISIONS.md` — **missing**
- `CONTENT_AND_LICENSING_REGISTER.md` — **missing** (only `CONTENT_LICENSING.md` exists, and it is a 5-point checklist, not a content register)
- `TEST_RESULTS.md` — **missing**
- `IMPLEMENTATION_STATUS.md` — **missing as named** (closest is `06-IMPLEMENTATION-STATUS-TRACKER.md`)

**The docs are systematically STALE** (dated "November 2025"; code commits are November 2026). Key contradictions with the actual code:

| Doc claim | Reality |
|-----------|--------|
| `02-FEATURE-INVENTORY`: "Full Bible text (all 66 books) 🔲 Not bundled — awaiting licensed content pack" | **False** — full KJV (31,102 verses) is bundled and tested |
| `02` / `07` / `README`: Home page date "hardcoded 14 NOVEMBER 2026" | **False** — now dynamic via `formatDateLocale(todayUTC())` |
| `06-STATUS-TRACKER`: Phase 0 = 0/8, Phase 1 = 0/8, Phase 2 = 0/10; total 1/82 (~1%) | **False** — Phase 0 (git/dates/reduced-motion/tests/.gitignore) and Phase 1 (modularisation/hooks/types/utils) are essentially done; Phase 2 (Bible full text, chapter nav, tests) is largely done |
| `07`: "Tests do not yet exist" | **False** — 6 files / 33 tests exist and pass |
| `07` Known limitations: "Full Bible text not bundled", "No git history" | **False / outdated** — Bible is bundled; git history exists (15+ commits) |
| `README`: "Bible book index starter (not yet a complete Bible text)", "Scripture text is intentionally not bundled yet" | **False** — full KJV bundled |
| `02`: Bible reader "Sample KJV verses (14 key passages) ✅" | Outdated — `sampleVerses` is now **dead code**; the reader uses full chapter text |

Accurate/still-true doc notes: theme is **not persisted across reloads** (02/07 correctly note "session only"); `<html lang>` is **not updated on language switch** (02 ⚠️); `saved[]` is **in-memory only** (07 limitation); fonts load from Google CDN (07 limitation); `verse: 1` hardcoded makes bookmarks chapter-level (02 ⚠️).

---

## 8. Errors, incomplete items, and not-done work (consolidated)

### Build errors
**None.** `npm run build` exits 0.

### Test failures
**None.** 33/33 pass. (Non-failing `act(...)` warnings only, in `src/test/dailyVerse.component.test.tsx`.)

### TypeScript errors
**None.** `npx tsc --noEmit` exits 0.

### Lint errors
**No linter is configured** — eslint is not installed, there is no config file, and `package.json` has **no `lint` script**. Linting cannot be run; this is itself an open item.

### Stub / placeholder / TODO / dead-code locations (file:line + quote)
- `src/features/search/SearchView.tsx:1` — `// SearchView — placeholder for future search functionality`
- `src/features/search/SearchView.tsx:7` — `<p className="subtext">Search functionality coming soon.</p>`  (also **not wired into navigation**)
- `src/features/plans/PlansView.tsx` — 3 cards tagged `COMING IN CONTENT PACK` (i18n key `comingInContentPack`)
- `src/features/academy/AcademyView.tsx` — 6 cards tagged `COURSE OUTLINE PLANNED` (i18n key `courseOutlinePlanned`)
- `src/features/devotion/DevotionView.tsx` / `src/content.ts` — single static `devotion` object; no 365-day programme
- `src/content.ts` `sampleHymns` — 3 hymns with `{ title, author, note }` only, **no lyrics**
- `src/content.ts` `sampleVerses` (≈ lines 95–183) — **dead code**; `BibleView` uses `getChapterVerses` instead
- `src/data/situations.ts` (829 lines) + `src/features/prayers/SituationDetail.tsx` (76 lines) — **legacy duplicate** of the prayer system; only `test/situations.test.ts` keeps them alive; not rendered
- `src/components/ui/{Button,Card,Dialog,EmptyState,ErrorState,Input,LoadingState}.tsx` — built but **unused** (zero importers; only `Splash` is used)
- `src/hooks/useLocalStorage.ts` — built but **unused**
- `src/test/_reviewcheck.ts` — **untracked** review helper; imports `existingTopics` via an **absolute path** (`/home/redmask/.../existingTopics.ts`); not part of the vitest suite
- The grep for `TODO|FIXME|stub|HACK|XXX|coming soon|placeholder` across `src/` found no other code-level markers (only the SearchView placeholder and the legitimate i18n `*Placeholder`/`comingInContentPack`/`courseOutlinePlanned` strings and the `_reviewcheck.ts` regex).

### Planned but not implemented (MISSING)
- **AI companion** — no directory, component, service, or mock
- **Global / full-text search** — `SearchView` is an unwired placeholder
- **365-day daily devotion pack** + loader + calendar + prev/next day + Kiswahili devotion
- **Hymn catalogue expansion** (100+), full lyrics, categories, search, audio, Kiswahili hymns section
- **Reading plans** content + progress + notifications
- **Bible Academy** lessons, quizzes, memory verses, progress, certificates
- **IndexedDB storage / versioned migrations / encryption**
- **Optional encrypted cloud sync**
- **Translation switcher** and **Kiswahili Bible**
- **Copy / share a verse**, **verse-level bookmarks**, **cross-references**, **reading-progress tracker**
- **Services layer** (`src/services/`): bible-translation provider, search, i18n, AI, offline/content-pack registry
- **Push notifications / background sync**
- **Dynamic `<html lang>` on language switch**
- **Additional languages** (French, Arabic/RTL) and high-contrast mode
- **Tauri desktop / Capacitor mobile packaging**
- **`useSettings` / `useJournal` / `useBookmarks` hooks** (called for in `07` test checklist)

### Partial / stubbed features (recap)
- **Devotion** — STUB (single static entry)
- **Hymns** — STUB (3 metadata-only entries, no lyrics)
- **Plans** — STUB · **Academy** — STUB · **Search** — STUB/unwired
- **Home** — PARTIAL (hardcoded `01/365` progress; in-memory saves)
- **Bookmarks** — PARTIAL (chapter-level only; devotion/hymn saves not persisted)
- **Journal** — PARTIAL (no tagging/PDF export/encryption)
- **Storage** — PARTIAL (localStorage only; no IndexedDB/migrations)
- **Audio** — PARTIAL (Bible TTS only; no hymn/offline audio)
- **Settings** — COMPLETE but theme not persisted; `<html lang>` not updated

### Other issues / observations
- **Parallel agent/session activity in the primary workspace:** a `vite` dev server is running from terminal `pts/3` (PID 61257) in this same checkout while this audit ran, and `.agents/` contains pipeline dirs from **two** run dates (`2026-11-14_18-26-12` and `2026-11-20_09-06-23`). `.worktrees/` is empty, so this is not an isolated worktree — concurrent edits to the same checkout are possible. (The audit made no changes.)
- **No git remote** — the repo is local-only; commits have never been pushed. There is an unmerged local branch `feature/layout-bible-audio`.
- **`useTheme` does not persist** (`src/hooks/useTheme.ts:6-9` keeps `dark` in `useState` with no localStorage write) — theme reverts to dark on every reload.
- **`<html lang="en">` is static** (`index.html:2`) — switching to Kiswahili updates React state but not the document language attribute.
- **Fonts are CDN-loaded** (`styles.css:2` imports DM Sans + Playfair Display from `fonts.googleapis.com`) — a known offline limitation.
- **False-positive "modified" files** — `git status` flagged `AppShell.tsx`/`Sidebar.tsx`/`styles.css` as modified, but the diff was empty (stat-only; cleared by `update-index --refresh`). No real uncommitted source work.
- **`verse: 1` hardcoded** in `BibleView.addBookmark` (`src/features/bible/BibleView.tsx`) — bookmarks are chapter-level despite the `verse` field.
- **Two parallel type models** for scripture/hymns (`situations.ts` vs `types/prayer.ts`) with conflicting field names (`firstVerse` vs `lyrics`, `reference` vs `book/chapter/verse`).

---

## 9. Recommendations (implement nothing — for the next step)

1. **Refresh the docs** (`02`, `06`, `07`, `README`) to reflect the bundled full KJV, the existing test suite, the completed Batch A–D work, and the dailyVerse feature — or move them under a clearly-dated "historical" header.
2. **Add the missing named docs** the project expects: `CHANGELOG.md`, `ARCHITECTURE_DECISIONS.md`, a real `CONTENT_AND_LICENSING_REGISTER.md` (the KJV source `thiagobodruk/bible`, public domain, should be recorded), and `TEST_RESULTS.md`.
3. **Configure linting** (eslint + a `lint` script) — the `07` checklist already assumes one exists.
4. **Adopt or delete the design system**: wire `Button`/`Card`/`Dialog`/`Input`/`*State` into the feature views (replacing raw className markup), or remove the dead components; same for `useLocalStorage` and the legacy `situations.ts` + `SituationDetail.tsx`.
5. **Persist theme** and **update `<html lang>`** in `useTheme`/`useLanguage`.
6. Decide the next **content pack** to build: the 365-day devotion pack is the highest-value gap (the reader and prayer centre are already complete).
