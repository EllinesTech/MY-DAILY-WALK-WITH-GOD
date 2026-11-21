# Full Code Audit — MY DAILY WALK WITH GOD

Date: 2026-11-20 · Branch: `master` @ `eef7b1d` · Read-only audit (no code changed)

## Summary

The app is a React 18 + Vite 6 + TypeScript PWA devotional: Bible reader (full KJV, 66 books / 1,189 chapters / 31,102 verses — verified complete), daily devotion, prayer centre, journal, bookmarks, hymns, settings (EN/SW i18n, dark mode, font size), audio read-aloud (TTS) in the Bible reader, and an in-progress daily-verse footer. Core reading and note-taking flows work. The build is currently **broken** (`tsc -b` exit 2, 4 errors, all in the new daily-verse test files), and `npm test` fails on the 2 new DailyVerse component tests (timeouts). Reading Plans, Bible Academy, and the Hymns library remain intentional stubs. A large, half-finished prayer-library refactor sits uncommitted in the working tree (PrayerDetail/PrayerView rewrite with 20 new topics, all marked PARTIAL with "[… pending]" Kiswahili/extended-prayer fields).

---

## (a) DONE and working

**Bible reader with full KJV text — complete.**
- `src/data/bible-kjv.json`: 66 books, 1,189 chapters, 31,102 verses (canonical KJV total). Loaded via dynamic `import()` (`src/data/bible.ts:29`), code-split to a ~4.2 MB chunk, cached in a module memo. Workbox precache raised to 5 MB (`vite.config.ts`) so the chunk is service-worker-cached.
- `getChapterVerses(book, chapter)` (`src/data/bible.ts:44`) + `getAllVersesFlat()` (uncommitted addition, `src/data/bible.ts:57+`).
- Verified: `src/test/bible.test.ts` covers all 1,189 chapters return ≥1 verse, plus 10 verse-count spot-checks (Genesis 1 = 31, Psalms 119 = 176, Matthew 5 = 48, …) — all pass. Independent node check confirmed 66/1189/31102.
- `BibleView.tsx` (`src/features/bible/BibleView.tsx`): book search, testament grouping, chapter grid, chapter note (per `daily-walk-notes-{book}-{ch}`), bookmark, highlight, prev/next chapter nav. `getChapterVerses` rejection is handled (commit `eef7b1d`), so no infinite spinner.
- `AudioPlayer.tsx` (TTS): voice loading with `voiceschanged` + polling + 3s timeout, ref-based voice/gender/speed (no stale closures), verse highlight via `onVerseChange`. Appears solid (recently double-fixed in `047fda9`, `55c5e20`).

**Working features generally:**
- Home (dynamic local date, quick nav), Devotion (static single entry), Journal (localStorage CRUD + search, `JournalView.tsx`), Bookmarks (localStorage, deep-link into Bible via lifted state in `App.tsx:45-47`), Settings (language, dark, font size, persisted via hooks), i18n EN/SW key parity (88/88 keys, no missing keys either side).
- App shell layout: sidebar fixed, main-area scroll, footer inside `.main-area` (commits `45fc8fe`, `c522521`).
- PWA manifest + autoUpdate SW configured.

## (b) PARTIALLY done

1. **Daily-verse footer (IN PROGRESS — concurrent workflow; not a defect).**
   - `src/utils/dailyVerse.ts` (new, untracked): date-seeded FNV-1a pick. Unit tests pass (11/11 standalone).
   - `src/components/layout/DailyVerse.tsx` (new, untracked): idle-deferred load of `getAllVersesFlat()`, sessionStorage cache, null-render on error. Production logic looks sound.
   - `src/components/layout/AppShell.tsx` (modified, uncommitted): renders `<DailyVerse />` in a `.footer-verse-line`.
   - `src/styles.css` (modified, uncommitted): `.footer-verse*` styles, smaller footer.
   - `src/data/bible.ts`, `src/types/index.ts` modified (FlatVerse etc.) — uncommitted.
   - **Broken parts:** `tsc -b` fails on the two new test files (details in (d)); the 2 component tests time out.

2. **Prayer centre refactor (uncommitted working tree).**
   - `PrayerView.tsx` rewritten to use `allPrayerTopics` (20 topics) + new `PrayerDetail.tsx` (314 lines: scripture, EN/SW toggle, hymn, blessing, guidance, extended prayer, bookmark, share, print).
   - Data: `src/data/prayers/existingTopics.ts` — 20 topics, **every one `completenessStatus: 'PARTIAL'`**; all Kiswahili explanations and extended prayers are `[... pending]` placeholders.
   - Leftover: old `SituationDetail.tsx` and `src/data/situations.ts` (20 packs) are now dead code (see (d)); `situation-card` CSS still used by new topic grid.
   - Prayer texts are English-only in the view; the EN/SW toggle renders `[Kiswahili explanation pending]` guard-hidden but `prayerKiswahili` presence varies.

3. **Bible data hygiene:** verse text still duplicated outside `bible-kjv.json` — `src/content.ts` `sampleVerses` (14 chapters, now unused), `src/data/situations.ts`, `src/data/prayers/existingTopics.ts` embed KJV verse texts.

## (c) NOT done / stubs

- **SearchView** (`src/features/search/SearchView.tsx`): "Search functionality coming soon" — and not routed anywhere in `App.tsx` (no `search` SectionId). Dead code.
- **PlansView** (`src/features/plans/PlansView.tsx:13-17`): 3 plan cards, all tagged `{t.comingInContentPack}` — no plan engine.
- **AcademyView** (`src/features/academy/AcademyView.tsx:11-17`): 6 course stubs tagged `{t.courseOutlinePlanned}` — no lessons/quizzes.
- **HymnsView**: only 3 metadata-only hymns (`sampleHymns` in `content.ts`), no lyrics, no audio.
- **Devotion**: one static entry (`content.ts:21`); no 365-entry rotation.
- **`saved[]` state in `App.tsx:22`** (hymn/devotion/home saves): in-memory only, lost on reload (documented in `docs/07-…checklist`).
- **Home progress panel**: hardcoded "01 / 365", "Day one of your 2026 walk" (`HomeView.tsx:86-91`).
- Not implemented at all (per `docs/02-FEATURE-INVENTORY.md`, spot-verified): verse search, cross-references, reading progress, translation switcher, copy/share verse, prayer history view, notifications, export (PDF), cloud sync, encryption.

## (d) ERRORS and bugs (file/line specifics)

**Blocking — build fails:**
1. `tsc -b` exit 2 (so `npm run build`'s `tsc -b && vite build` never runs vite; `dist/` is stale from 09:24, before the daily-verse work):
   - `src/test/dailyVerse.component.test.tsx:3` — TS6133: unused `import React` (jsx: react-jsx needs no React import).
   - `src/test/dailyVerse.test.ts:2-4` — TS2307 ×3: `node:fs`, `node:url`, `node:path` not in `lib`/types. `tsconfig.app.json` lib is DOM-only ES2022; needs `"types": ["node"]` (via `@types/node`) or the file-reading test must move out of `src`/app tsconfig scope.

**Failing tests:**
2. `npm test`: 33 tests, 31 pass, 2 fail — both in `src/test/dailyVerse.component.test.tsx` (60s timeouts). Cause: with `vi.useFakeTimers()`, `advanceTimersByTimeAsync(2500)` starts `resolveVerse`, but the real async dynamic `import('./bible-kjv.json')` hasn't resolved by then, and `screen.findByText` polls on faked intervals that never advance → hangs to the 60s timeout. The component itself is fine (unit tests of the pickers and `getAllVersesFlat` pass). Fix: mock `getAllVersesFlat` in the component test, or await the import with real timers.

**Bugs / runtime risks:**
3. `PrayerView.tsx:55` (uncommitted): `JSON.parse(localStorage.getItem('daily-walk-prayers') ?? '[]')` with no try/catch — one corrupted entry makes "Save prayer" throw on every click. Same pattern as the guarded `loadBookmarks` in `storage/index.ts` (which does it correctly).
4. Mixed time-zone "today": Home/Devotion show a UTC date (`src/utils/date.ts` todayUTC + `timeZone: 'UTC'`), while the new DailyVerse and chapter-note keys use local time. For users west of UTC in the evening, header and footer can disagree on the day.
5. `BibleView.tsx:126,130,142` — "Previous Chapter" / "Next Chapter" / "Loading…" / "No verses found for this chapter." are hardcoded English (not in i18n) even though the rest of the view is translated.
6. `AudioPlayer.tsx` — verbose `console.log` on every voice settle and every verse spoken (production noise); `BibleView.addBookmark` and prayer save use `alert()` (works, but blocks).
7. Inconsistent `BibleRef` shapes: `src/data/situations.ts:1-5` (`reference: string`) vs `src/types/prayer.ts:2` (`book/chapter/verse`). `types/index.ts` re-exports the prayer variant, so any code importing `BibleRef` from `types` gets a different type than situations' own export. Also situations' refs say "Psalm" while `content.ts`/JSON use "Psalms".
8. Dead code (will also trip `noUnusedLocals` eventually): `src/features/search/SearchView.tsx`, `src/features/prayers/SituationDetail.tsx`, `src/content.ts sampleVerses` (unused export), `src/data/situations.ts` after the prayer refactor lands.

## (e) Build / test / lint results

- `npm run build` → **FAILS** at `tsc -b` (4 errors above); vite build never runs. `dist/` is a stale Nov-20 09:24 build.
- `npm test` → 6 files, 33 tests: **31 pass, 2 fail** (both DailyVerse component timeouts). Passing: bible (full 1,189-chapter integrity), date, lang, situations, dailyVerse unit.
- Lint: no ESLint config present — nothing to run.

## (f) Recommendations (ranked by severity)

1. **Critical — fix the build.** Remove unused React import in `dailyVerse.component.test.tsx`; add `@types/node` (or `types: ["node"]`) to the app tsconfig or exclude node-dependent tests from `tsc -b` scope (a separate `tsconfig.test.json` is cleanest).
2. **Critical — fix or rewrite the 2 DailyVerse component tests** (mock `getAllVersesFlat`), so the suite is green before committing the footer feature.
3. **High — commit or revert the working-tree state.** Five modified files plus the whole daily-verse and prayer-library work is uncommitted; a `git checkout` mistake would lose it. Commit daily-verse first (it's nearer done), then the prayer library.
4. **High — guard `JSON.parse` in `PrayerView` save path** (mirror `storage/index.ts`'s try/catch).
5. **Medium — unify "today"**: use local date everywhere (`todayKey()` from `utils/dailyVerse` or a local-date util), or accept and document UTC.
6. **Medium — finish or remove the prayer refactor duplicates:** delete `SituationDetail.tsx`, `situations.ts`, `SearchView.tsx`, `sampleVerses`; reconcile the two `BibleRef` shapes; note `Psalm` vs `Psalms`.
7. **Medium — i18n the hardcoded BibleView strings** (chapter nav, Loading, no-verses).
8. **Low — strip `console.log` from AudioPlayer; replace `alert()`s with in-page toasts; make `saved[]` persist;** then decide which stubs (plans/academy/hymns/devotion-365) to actually build next.
