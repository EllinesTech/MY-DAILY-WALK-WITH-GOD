# Final gap audit — Ellines Bible (master @ 4ac6d55)

Read-only audit. No files under `src/`, `public/`, `dist/` or config were modified. Baseline re-confirmed as given: `tsc -b` exit 0, vitest 130/130 (18 files), `npm run build` OK, `dist/sw.js` + `dist/manifest.webmanifest` present with name "Ellines Bible". Verification commands used during the audit were static reads/greps only (`git -C`, `grep`, `python3` parsing of `src/data/i18n.ts`, devotions and prayers data); no build/test run was needed to establish the findings below.

## Summary

The app is structurally complete: all 11 `SectionId` members render a view and appear in nav; i18n key parity between `en` and `sw` is exact (321/321 keys, verified programmatically); every `t.<key>` and dynamic `t[titleKey|descKey|labelKey]` reference resolves in both languages; all `localStorage` keys route through the canonical `STORAGE_KEYS`/builder layer and are covered by Settings export/import; async Bible loads all have loading/error/retry guards; the built PWA registers its service worker and runtime-caches the lazy Bible chunks. What remains broken falls into four clusters:

1. **One real date bug**: the devotion service the app uses does not clamp day-of-year 366, so on Dec 31 of a leap year the Devotion view shows "No devotion available" and Home falls back to static copy. A clamped duplicate service exists but only tests import it.
2. **Three dead-end "save" features**: saved verses/devotions/hymns (quick-saves) and privately saved prayers are persisted but no view ever lists them, while the UI tells users "Saved to bookmarks ✓".
3. **Kiswahili content is authored but unreachable**: devotion SW fields are 365/365 populated and 0% rendered; hymns have 0/80 SW verses; academy lesson bodies/quizzes are English-only.
4. **A handful of wrong-key UI labels, one data-loss delete bug (bookmarks), and one crash path from a corrupt `daily-walk-lang` value.**

---

## CONFIRMED BROKEN (blocks users)

1. **Leap-year devotion lookup returns nothing.**
   `src/data/devotions/devotionService.ts:5-14` — `getDayOfYear` returns 366 on Dec 31 of a leap year (it does not clamp), so `getTodaysDevotion()` (line 13) and `getDevotionByDay(366)` return `undefined`. Consumers: `src/features/devotion/DevotionView.tsx:4,23,32` renders the "No devotion available" panel; `src/features/home/HomeView.tsx:9,77-80,101-102` falls back to hardcoded title/reference strings. The correctly clamped twin `src/services/devotionService.ts:9-20` is imported only by tests (`src/test/devotion.test.ts:3-7`, `src/test/devotionCoverage.test.ts:3`).
   *Fix:* clamp `Math.min(day, 365)` inside the data-layer service (or delete the duplicate and re-export the `src/services` implementation), then add a leap-year test asserting day 366 resolves to day 365's devotion.

2. **Deleting one bookmark deletes every bookmark in that chapter.**
   `src/features/bookmarks/BookmarksView.tsx:16-18` filters by `book` + `chapter` only, and the delete button (lines 60-63) passes only `bm.book, bm.chapter`. Verse bookmarks carry a `verse` field (`src/features/bible/BibleView.tsx:338-347` adds them), so removing one verse bookmark silently removes all sibling verse bookmarks of the same chapter. Silent data loss.
   *Fix:* match on `book && chapter && verse` (pass `bm.verse` into `deleteBookmark`).

3. **Saved items are persisted but can never be viewed.**
   Quick-saves (`daily-walk-quick-saves`) are written from Home's verse panel (`src/features/home/HomeView.tsx:53-54`), the devotion view (`src/features/devotion/DevotionView.tsx:107-109`), and hymn hearts (`src/features/hymns/HymnsView.tsx:125`, list-row heart ~line 240), and private prayers (`daily-walk-prayers`) are appended in `src/features/prayers/PrayerView.tsx:75-77`. No view reads these lists back: `BookmarksView` renders only bookmarks + chapter notes; `PrayerHistoryView` renders only `daily-walk-prayer-requests`. The UI even claims "Saved to bookmarks ✓" (`HomeView.tsx:54`), which is false — the item goes to quick-saves, not bookmarks.
   *Fix:* add a "Saved" section (natural home: `BookmarksView`) listing quick-saves and saved prayers with remove actions, or relabel the buttons and drop the dead storage.

4. **Devotion save key is locale-dependent and day-colliding.**
   `src/features/devotion/DevotionView.tsx:25` builds `` `Daily devotion · ${todayLabel}` `` from the locale-formatted date. Switching language changes the key (saved state lost/duplicated), and the key ignores `currentDay`: saving any browsed devotion while navigating prev/next always writes today's key, so two devotions saved on the same day overwrite each other.
   *Fix:* key by `devotion.dayNumber` (stable, language-independent).

5. **Bible context menu shows the toast string instead of the action label.**
   `src/features/bible/BibleView.tsx:717` renders `{t.copiedToClipboard ?? 'Copy verse'}` as the menu item's label; since the key exists ("Copied to clipboard!"), users see "Copied to clipboard!" as a button label. The correct key `copyVerse` exists in `src/data/i18n.ts` (en+sw) and is unused.
   *Fix:* use `t.copyVerse ?? 'Copy verse'` at line 717.

6. **Academy quiz buttons render nonsense labels.**
   `src/features/academy/AcademyView.tsx:406` submit button label is `{t.academyCorrect}?` → renders "Correct?" / "Sahihi?"; line 410 renders `${t.academyLesson} →` ("Lesson →") for next-question and `t.academyScore` ("Score") for finish. Keys `academySubmit`/`academyNext`/`academyFinish` do not exist.
   *Fix:* add the three keys to both `en` and `sw` blocks in `src/data/i18n.ts` and use them at AcademyView lines 406/410.

7. **A corrupt `daily-walk-lang` value crashes the entire app.**
   `src/hooks/useLanguage.ts:7` casts the stored value to `Lang` without validating (`localStorage.getItem(...) as Lang`). A garbage or stale value (e.g. `"xx"`) makes `I18N[lang]` `undefined` in `src/App.tsx:44`, and the first `t.<anything>` read throws, blanking the app. The same unvalidated cast exists in `src/hooks/useFontSize.ts:12` (benign: an invalid size only yields an unrecognized `data-fontsize` attribute).
   *Fix:* validate against `['en','sw']` (mirror the `loadSavedVersion` pattern in `src/features/bible/BibleView.tsx:57-60`); optionally validate the font-size value too.

8. **Hardcoded English strings where localized keys already exist.**
   - `src/features/bible/BibleView.tsx:506,523` hardcode "Modern / Popular" / "Classic / Scholarly" dropdown group labels; keys `modernVersions`/`classicVersions` exist in i18n (en+sw) and are unused. Version labels (BibleView lines 32-52) and the attribution line (546) are English-only.
   - `src/components/layout/AppShell.tsx:22` scrim `aria-label="Close navigation"` hardcoded (`t.closeMenu` exists).
   - `src/features/hymns/HymnsView.tsx` renders raw English `h.category` badges (list row ~line 236, detail ~line 96) although localized `hymnCat*` keys exist and are used for the filter pills (line 185); hymn verse labels ("Verse 1") are English-only.
   - `src/features/prayers/PrayerHistoryView.tsx:13-18` category list is English-only and the raw category string is displayed on each card (~line 305).
   *Fix:* swap hardcoded strings for the existing keys; move category values behind localized labels.

9. **Install-banner title copy contradicts the product name.**
   `src/data/i18n.ts:155` (`installBannerTitle: 'Install Daily Walk'`) and `:507` (sw: `'Sakinisha Daily Walk'`) — the app/manifest is "Ellines Bible", and the fallback in `src/components/ui/InstallBanner.tsx:46` even says 'Install Ellines Bible'. SW users are told to install an app with a different name.
   *Fix:* change both i18n values to reference Ellines Bible.

## NOT IMPLEMENTED / HALF-DONE

1. **Devotion Kiswahili content is authored but never rendered.** All 365 entries populate `titleKiswahili`, `reflectionKiswahili`, `practicalApplicationKiswahili`, `prayerKiswahili`, `reflectionQuestionsKiswahili` (365/365 each — counted programmatically; `src/data/devotions/devotionTypes.ts:4-22`). `DevotionView.tsx:55-96` renders only the English fields; `practicalApplication`, `supportingScriptures` and `tags` are also never shown. Prayer topics already solved this pattern with an EN/SW toggle (`src/features/prayers/PrayerDetail.tsx:104-124`).
   *Fix:* render lang-aware fields (reuse the PrayerDetail toggle pattern) and surface `practicalApplication`.

2. **Academy lesson content and quizzes are English-only.** `src/data/academy/courses.ts` stores `content: string[]` and quiz text as raw English; only course/lesson titles are localized via `titleKey`/`descKey` (all resolve in en+sw, per tests). SW users get a Kiswahili shell around English lessons.

3. **Hymns have zero Kiswahili verses.** `src/data/hymns-types.ts:9-20` (`Hymn`) has no SW fields; the 80 generated hymns (`src/data/hymns-generated.ts`, 80 entries counted) are English-only. The i18n keys `hymnLabelSw`/`prayerSw` are consumed only inside `PrayerDetail`, where SW hymn lyrics do exist per topic.

4. **Prayer view keeps a legacy English-only chip path.** `src/features/prayers/PrayerView.tsx:60-64` renders `prayerTopics` chips from `src/content.ts:78-82` (English labels) that insert English strings into the prayer textarea, directly below the localized topic cards from `allPrayerTopics`. Duplicate + untranslated.
   *Fix:* remove the chips or drive them from localized topic data.

5. **Settings has three inert rows.** `src/features/settings/SettingsView.tsx:157-170` — Privacy, Annual editions and Help & guidance rows render only a label, a description and an icon; no action. `annualEditionsDesc` promises archived editions that do not exist. Dead i18n keys from the placeholder era remain in both languages: `comingInContentPack`, `courseOutlinePlanned`.
   *Fix:* either wire actions (About/Help content, licence list) or drop the rows and keys.

6. **Decorative fake button on academy course cards.** `src/features/academy/AcademyView.tsx:102` renders a `primary-button` with `tabIndex={-1} aria-hidden="true"` inside a clickable card — a button that does nothing. Cosmetic-only, but it reads as an unfinished affordance.

7. **"Offline-ready" badge is always displayed.** `src/components/layout/Header.tsx:47` renders the badge unconditionally; it asserts a SW state that is never checked at runtime.
   *Fix:* hide it until `navigator.serviceWorker.ready` resolves (or gate on `beforeinstallprompt`/online state).

8. **Duplicate / dead code that hides real bugs.**
   - `src/services/devotionService.ts` — the clamped service; only tests import it (root cause of CONFIRMED-1). Consolidate to one service.
   - `src/hooks/useTTS.ts` — entire hook unused; `AudioPlayer.tsx` carries its own speech engine.
   - `src/data/situations.ts` — `SITUATIONS` dataset (11 topics with `prayerSw`/`hymnSw`) is never imported by app code; only its type is re-exported (`src/types/index.ts:2`). It duplicates the shipped prayers dataset.
   - `src/content.ts` — `devotion` block and `prayerTopics` are largely superseded (only `books`, `sections`, `SectionId` and Settings' `editionLabel` are live).
   - Dead i18n keys in both languages: `bibleSubtext`, `bookmark`, `bookmarkedAlert`, `comingInContentPack`, `copyVerse`, `courseOutlinePlanned`, `edition`, `eyebrowBible`, `findBook`, `foundationEdition`, `journalDate`, `modernVersions`, `classicVersions`, `noteOnContent`, `sampleVerses`, `saveNotes`, `selectChapter`. (Dynamic `t[key]` usages in Plans/Academy/Hymns were checked and do resolve, so they are not false positives.)

9. **Latent/dead conditional in Bible initial chapter.** `src/features/bible/BibleView.tsx:128` — both ternary branches are identical (`lastRead?.chapter ?? 1`); if a caller ever passes `initialBook` without `initialChapter`, the reader opens last-read's chapter instead of the target's. Harmless today (every caller passes both), but the expression is dead weight.

10. **Hymn "share" only copies.** `src/features/hymns/HymnsView.tsx:66-80` copies lyrics to the clipboard even when `navigator.share` exists, while `PrayerDetail.tsx:81-93` prefers the Web Share API. Unify on the PrayerDetail behavior.

11. **Unwrapped `localStorage.setItem` calls outside the storage layer.** `src/features/bible/BibleView.tsx:371` (chapter note) and `:515`, `:532` (version choice) can throw in private-mode/quota-exhausted browsers; every other write site wraps in try/catch. Wrap these three.

12. **Docs contradict the shipped state.** `README.md` ("Bible book index starter (not yet a complete Bible text)", "Scripture text is intentionally not bundled") and `docs/06-IMPLEMENTATION-STATUS-TRACKER.md` (Nov 2025, all phases 0/8) predate the current app; `.agents/tasks/phase2-features/scaffold-summary.md` references stub filenames that were later renamed (`data/devotions/types.ts` vs actual `devotionTypes.ts`). Update or mark historical.

## LOCALIZATION GAPS (counts + locations)

- **UI strings:** `en` and `sw` each define 321 keys with identical key sets (parsed `src/data/i18n.ts`); parity tests (`src/test/i18n.test.ts`, `lang.test.ts`) enforce this. Every static `t.<key>` reference across `src/features/**` and `src/components/**` resolves in both languages, and the dynamic `t[plan.titleKey|course.titleKey|lesson.titleKey|cat.labelKey]` references all resolve (plans/academy/hymns tests additionally assert key existence in both languages). Remaining hardcoded English UI strings are enumerated in CONFIRMED-8 and HALF-DONE-3/4 plus `BibleView` version labels/attribution.
- **Devotions:** SW fields 365/365 (title, reflection, practical application, prayer, reflection questions) — 100% authored, **0% rendered** (DevotionView ignores them; see HALF-DONE-1).
- **Prayer topics:** 20/20 topics `completenessStatus: 'COMPLETE'`; SW title/explanation/prayer/hymn present on all 20 (counted in `src/data/prayers/existingTopics.ts`); fully rendered with an EN/SW toggle in `PrayerDetail`. Best-covered feature.
- **Hymns:** 0/80 hymns with Kiswahili verses (type carries no SW fields); category badges and "Verse N" labels untranslated.
- **Academy:** 3 courses / 16 lessons with localized titles only; lesson bodies, scripture refs and quiz text are English-only.
- **Bible text:** 11 translations (`src/data/bible.ts:31-60`), all English; no Kiswahili scripture — acceptable by design, but the Home card copy claims "Explore Scripture in simple English" even in SW (`i18n.ts` `readTheBibleDesc`).

## STORAGE audit (clean apart from noted items)

Every literal `localStorage` key outside `src/storage/index.ts` resolves to a `STORAGE_KEYS` member or a canonical builder: `bible-version`, `bible-font-size`, `bible-last-read` (BibleView, SearchView), `hymn-font-size` (HymnsView), `daily-walk-lang`/`theme`/`fontsize`/`journal` draft (hooks, JournalView), `pwa-install-dismissed` (InstallBanner, special-cased in `isAppStorageKey`), `daily-walk-notes-*` via `chapterNoteKey`, `highlights-*` via `highlightStorageKey`, `prayer-bookmark-*` via `prayerBookmarkKey`. Export/import covers canonical keys, prefixes, and the dismissed flag (`src/test/backup.test.ts` asserts payload completeness). Reads outside the layer are defensively parsed (`bible-last-read` in BibleView.tsx:103-114; version/font-size validated against allow-lists) **except** the unvalidated lang/font-size casts (CONFIRMED-7). The only excluded persistence is `DailyVerse`'s deliberate `sessionStorage` cache (`src/components/layout/DailyVerse.tsx:16`), which is correct to exclude.

## RUNTIME hazards (audited)

All six `JSON.parse` sites outside tests are inside try/catch (`SettingsView.tsx:48`, `BibleView.tsx:107`, `DailyVerse.tsx:30`, `storage/index.ts:78,226,274,304,344`). Async data loads all carry loading/error/retry states (`BibleView.tsx:186-208,551-560`; `SearchView.tsx:59-96`; `HomeView.tsx:27-40`; `DailyVerse` state machine). No unguarded array indexing on possibly-undefined data was found (`devotion.reflectionQuestions[0]` is guaranteed ≥2 questions by `devotion.test.ts`; plans `d.readings[0]` is guarded). Remaining hazards are CONFIRMED-7 and HALF-DONE-11.

## PWA / install (clean apart from copy)

`vite.config.ts` manifest is sane: icons declared in `public/` all exist (`pwa-192.png/svg`, `pwa-512.png/svg`, `apple-touch-icon.png`), `start_url: '/'`, `display: 'standalone'`, name 'Ellines Bible'. Precache globs exclude `bible-*.js`, and `dist/sw.js` contains both runtime routes (`bible-version-chunks` CacheFirst, `asset-runtime` StaleWhileRevalidate) — matching the 11 lazy Bible chunks present in `dist/assets/`. `dist/index.html` injects the manifest link plus `registerSW.js`, which registers `/sw.js` on load; iOS is covered by the banner's Share → Add-to-Home-Screen instructions and the apple meta tags. `InstallBanner` logic is correct for both platforms (Android `beforeinstallprompt` + dismissal persistence, iOS instructions, standalone detection via matchMedia/`navigator.stalone`). Only issues: the title copy mismatch (CONFIRMED-9) and the always-on offline badge (HALF-DONE-7). Note `npm run dev` never registers the SW — offline behavior is verifiable only via `npm run build && npm run preview`.

## TEST GAPS (top, in priority order)

1. Leap-year clamp for devotion lookup — would have caught CONFIRMED-1 (`src/test/devotion.test.ts` covers only non-leap Dec 31 → 365).
2. `BookmarksView` delete scope (verse-level, not chapter-level) — would have caught CONFIRMED-2.
3. `SearchView` behavior: debounce, 2-char threshold, 200-result cap, error/retry, result-click navigation.
4. `HymnsView` filtering (query + category), save/remove state, copy fallback.
5. `PlansView` view logic: `currentDay` boundary math (`PlansView.tsx:27-33`), `toggleChapter` day-completion derivation (lines 57-83) — the storage layer is tested, the view logic is not.
6. `AcademyView` quiz flow: submit gating, score computation, completion marking, next/finish transitions (also covers CONFIRMED-6 labels).
7. `InstallBanner` / `usePWAInstall`: dismissal persistence, iOS vs Android branches, accepted-outcome state reset.
8. Devotion save/complete integration: stable save key (would catch CONFIRMED-4) and streak recalculation across days.
9. `useLanguage` corrupted-value fallback (would catch CONFIRMED-7) — `theme.test.ts` covers the analogous theme cases.
10. `loadDevotionNotes`/`saveDevotionNote` (`src/storage/index.ts:267-291`) are neither used by any view nor tested — either wire devotion notes into the UI or remove them.

## NON-ISSUES (look odd, are fine)

- The two Kiswahili "TODO: native review" comments in `src/data/prayers/existingTopics.ts` — known and out of scope per the brief.
- `Header.tsx` and `Sidebar.tsx` each carry a `Record<SectionId, string>` label map — deliberate exhaustiveness (adding a section fails `tsc` and `routes.test.ts`).
- Academy marks a lesson complete on quiz submit regardless of score — explicit intent, documented in-code (`AcademyView.tsx` comment above `submitAnswer`).
- Plans day-grid buttons open only the day's first reading — acceptable shortcut; full readings are listed in the day panel.
- Devotion streak counts consecutive day numbers within the year — year-scoped by design; cross-year reset is expected.
- Pervasive `t.key ?? 'fallback'` patterns are runtime guards (props are typed `Record<string, string>`, so TS cannot prove key presence) — not dead code; the i18n parity tests make them effectively unreachable.
- `DailyVerse` caches the picked verse in `sessionStorage` only — intentional session-scope caching; correctly excluded from backups.
- `Splash`'s 2.6 s timeout and the decorative `✦` avatar in `Header` are styling choices, not stubs.
- `dist/` freshness: hashed asset names in `dist/index.html` match `dist/assets/`, and the manifest/SW artifacts reflect the current config.

## Recommended fix order for the follow-up run

1. CONFIRMED 1, 2, 4, 5, 6, 7, 9 (small, surgical diffs; add the leap-year, bookmark-delete, save-key and lang-validation tests alongside).
2. Surface saved items (CONFIRMED-3) in `BookmarksView` — one coherent feature.
3. Render devotion Kiswahili fields + `practicalApplication` (HALF-DONE-1), then localize hymn/academy/prayer-category labels (CONFIRMED-8, HALF-DONE-2/3/4).
4. Dead-code sweep (`src/services/devotionService.ts`, `src/hooks/useTTS.ts`, `src/data/situations.ts`, dead i18n keys) and the Settings inert rows.
5. Remaining test gaps 3-8 and docs refresh.
