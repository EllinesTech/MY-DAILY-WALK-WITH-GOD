# Phase 6 — Production Readiness (Release) Summary

Baseline: `f59c336` (tsc clean, vitest 113/113 across 15 files, build OK).

## 1. Manifest / branding rename
- `vite.config.ts` — PWA manifest `name` → `'Ellines Bible'`, `short_name` → `'Ellines'` (description, theme/background colors, display, icons untouched).
- `index.html` — `<title>` and `apple-mobile-web-app-title` → `'Ellines Bible'`.
- `src/components/ui/InstallBanner.tsx` — English fallback for the banner title now reads 'Install Ellines Bible' (i18n keys unchanged, EN/SW parity intact).
- Settings export filename → `ellines-bible-backup-YYYY-MM-DD.json`.

## 2. Offline completeness (visited Bible versions served offline)
- `vite.config.ts` workbox config:
  - `globPatterns` unchanged (app shell JS/CSS/HTML/icons still precached) **plus** `globIgnores: ['**/bible-*.js']` so the eleven ~4 MB Bible-data chunks are no longer pulled into the install-time precache.
  - New `runtimeCaching`:
    - `/assets/bible-[^/]*\.js` → **CacheFirst**, cache `bible-version-chunks`, `maxEntries: 20`, 1-year expiration — once a translation chunk is fetched it is served offline on every later visit.
    - `/assets/.*\.(js|css|png|svg)` → **StaleWhileRevalidate**, cache `asset-runtime`, `maxEntries: 60`, 30-day expiration — covers any other lazily fetched hashed asset.
- Verified in build output: precache fell from 32 entries to **21 entries (~8.4 MiB)** with zero `bible-*.js` precache entries; `dist/sw.js` contains both runtime-cache rules (`bible-version-chunks`, `asset-runtime`).

## 3. Route coverage test (`src/test/routes.test.ts`, new)
- Nav `sections` ids are unique and equal the exported `SECTION_IDS`.
- Every navigable section id has a `case '<id>':` in `App.tsx` `renderView`.
- No orphan `case` exists outside the SectionId nav list.
- The switch's `default: return null` was replaced with a compile-time `const _exhaustive: never = active` guard, so TypeScript itself fails the build if a SectionId member ever lacks a view; the test asserts both the removed null-default and the presence of the guard.
- Icon-map coverage: every section id has an `iconMap` entry (`Record<SectionId, …>`).

## 4. Placeholder scan test (`src/test/placeholders.test.ts`, new)
- Recursively scans `src/features/**` and `src/data/**` (`.ts`/`.tsx` only).
- Fails on any `coming soon` / `lorem ipsum` copy (case-insensitive) and on any `TODO:` that is not on a comment line (`//`, `*`, `/*`).
- Scripture JSON is deliberately out of scope because the Bible text legitimately contains "coming soon" (Revelation 22:20); translation completeness is enforced by the existing bible/devotion coverage tests instead.
- Fixes that made the scan green:
  - `src/features/devotion/DevotionView.tsx` — dead "coming soon" fallback copy replaced with the `devotionNoAvailable` message (branch is unreachable in practice: the devotion coverage test proves all 365 days exist).
  - `src/data/i18n.ts` — `devotionComingSoon` key removed from EN and SW (parity preserved).
  - `src/data/prayers/existingTopics.ts` — the two flagged Kiswahili review comments renamed from `// REVIEW:` to the canonical `// TODO: native review —` marker so `grep 'TODO: native review'` carries them forward.
- The test also asserts that at least two `TODO: native review` comment lines remain present, so the flagged items cannot silently disappear before review.

## 5. Export/import completeness (`src/storage/index.ts` + Settings)
- New canonical exports in `src/storage/index.ts`:
  - `STORAGE_KEYS` — every localStorage key the app writes: bookmarks, journal entries + journal draft, saved prayers, prayer requests (history), quick saves (which also hold hymn favourites and devotion-day saves), devotion progress + devotion notes, plan progress, academy progress, theme, language, font size, Bible version, Bible font size, Bible last-read position, hymn font size, install-banner dismissal.
  - `STORAGE_KEY_PREFIXES` + `isAppStorageKey(key)` — recognises canonical keys plus runtime-built keys (`daily-walk-notes-…`, `highlights-…`, `prayer-bookmark-…`).
  - Key builders `chapterNoteKey`, `highlightStorageKey`, `prayerBookmarkKey` centralise the dynamic key formats.
  - `collectBackupData()` / `applyBackupData()` — defensive export/restore used by Settings.
- All loaders/savers in `src/storage/index.ts` and every feature/hook literal (`useLanguage`, `useTheme`, `useFontSize`, `BibleView`, `SearchView`, `HymnsView`, `JournalView`, `BookmarksView`, `PrayerDetail`, `InstallBanner`) now read the canonical constants instead of raw key strings; `BibleView` bookmark writes route through `saveBookmarks()`.
- `SettingsView` export now captures every app-owned key (previously only `daily-walk-*`, so Bible version/font/last-read, hymn font size, highlights, prayer bookmarks and install dismissal were lost). Import validates the JSON shape, counts recognized keys, and restores only app-owned string values — foreign keys and non-string values are skipped.
- New `src/test/backup.test.ts`: canonical key uniqueness, per-category key assertions, prefix recognition, export payload contains every `STORAGE_KEYS` member plus dynamic keys while excluding foreign/cache keys (`daily-verse:*` cache stays out), defensive handling of empty/null/malformed payloads, and a full round-trip of real stored shapes through export → clear → import.

## 6. Final verification (on this commit)
- `npx tsc -b` → exit 0.
- `npx vitest run` → **18 files / 130 tests, all passing** (113 existing + 17 new: routes 5, placeholders 4, backup 8).
- `npm run build` → success; `dist/sw.js`, `dist/workbox-*.js`, `dist/manifest.webmanifest` generated.
- `dist/manifest.webmanifest` contains `"name":"Ellines Bible"`, `"short_name":"Ellines"`, two SVG icons (`purpose: any`) and two PNG icons (`purpose: any maskable`).
- `dist/index.html` title and Apple title meta read 'Ellines Bible'.
- Offline behavior: app shell precached (21 entries); each visited Bible translation chunk cached CacheFirst under `bible-version-chunks` and served offline afterwards.

## Notes / non-events
- Hymn favourites, quick saves and devotion-day saves share `daily-walk-quick-saves`; recent Bible searches and TTS voice/rate choices are in-memory only today, so there is no persisted key to export for them — flagged in the final report rather than invented storage.
- `grep 'TODO: native review'` across `src` yields exactly two locations (both in `src/data/prayers/existingTopics.ts`), listed in the final assessment.
- No Scripture text was altered anywhere in this phase.
