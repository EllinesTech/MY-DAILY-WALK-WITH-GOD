# Phase 4 — UX & Visual Quality (commit on master, baseline c3be230)

Verification on this commit: `npx tsc -b` exit 0 · `npx vitest run` 12 files / 89 tests passed · `npm run build` succeeded (PWA assets + sw.js generated).

## Per-view changes

### HomeView (`src/features/home/HomeView.tsx`)
- "Your journey" panel now reports real, storage-backed progress instead of a devotion-only `00 / 365` number:
  - Devotion: completed days / 365 from `loadDevotionProgress()` (listens to `devotion-progress-changed`, `storage`, `focus`).
  - Reading plan: completed days / plan `durationDays` from `loadPlanProgress()` matched against `readingPlanSchedules`.
  - Academy: completed lessons / total lessons across all `academyCourses`, counted only when the stored lesson id exists (never fabricated).
- Each row shows label + done/total + progress bar + "Continue" CTA. When a feature has no activity yet it shows an empty-state message plus a CTA button that navigates to that section (devotion → Begin today's devotion, plans → Choose a reading plan, academy → Start Course). No fake numbers, no 0/0 placeholders.

### BibleView (`src/features/bible/BibleView.tsx`)
- Chapter fetch failure now renders an inline error panel with a Retry button (re-runs the chapter load via a reload nonce) instead of silently showing "No verses found".
- Loading indicator kept and now exposed as a `role="status"` / `aria-live="polite"` region.
- Inline reader search wraps its async scan in try/catch so a data-load failure can't produce an unhandled rejection or a white screen.
- Accessibility: localized aria-labels for drawer open/close, font decrease/increase, search toggle, clear buttons; inline search input now has an aria-label; copy-failure toast uses a dedicated `copyFailed` key instead of reusing the unrelated `noResultsFor` string.

### SearchView (`src/features/search/SearchView.tsx`)
- Async flat-verse load is wrapped in try/catch; on failure an inline error with a Retry button (re-runs the debounced search) is shown.
- Loading hint is a live status region; clear button aria-label localized; no-results message already covered by `searchNoResults`.

### PlansView (`src/features/plans/PlansView.tsx`)
- Plan progress storage moved into `src/storage` (`loadPlanProgress` / `savePlanProgress`, shared with the Home dashboard).
- No-active-plan state: the plan chooser already acts as the empty state; added an inline `notice` row with a calendar icon restating `planChoosePlan` above the plan cards.
- Plan duration badge pluralization ("1 day" / "{n} days") is now localized (`planDurationDay` / `planDurationDays`) instead of hardcoded English.

### AcademyView (`src/features/academy/AcademyView.tsx`)
- Academy progress storage moved into `src/storage` (`loadAcademyProgress` / `saveAcademyProgress`, shared with Home).
- No-progress-yet state: inline `notice` with a graduation-cap icon and `homeAcademyEmpty` when no lessons are completed; course cards keep acting as CTAs.
- The decorative inner "Start/Continue" button inside the clickable course card is no longer an extra focusable control (removed from tab order) — keyboard users activate the card itself.

### HymnsView (`src/features/hymns/HymnsView.tsx`)
- Empty filtered-results state upgraded from a bare message to message + "Clear search and filters" CTA that resets the query and category pills.
- Copied-lyrics toast and the font-size buttons got localized/accessible labels; lyric lines wrap safely (`overflow-wrap: break-word`) and verse cards use tighter padding at phone widths.

### PrayerView / PrayerHistoryView (`src/features/prayers/*`)
- Prayer centre subtext ("You can come to God just as you are…") moved into i18n (`prayerCentreSubtext`, en+sw); saved-prayer confirmation is a live status region.
- Prayer history already had loading-free local data, tab filters, an empty state with a "Create your first prayer request" CTA, and a no-match message — kept. Search input now carries an aria-label.

### JournalView / BookmarksView
- Journal: past-entries empty state is now an icon notice (notebook icon + `noEntries`); the composer above it is the CTA. Search input got an aria-label.
- Bookmarks: empty state shows the existing message as an icon notice plus a "Read the Bible" CTA that jumps into the reader at Genesis 1.
- Corrupted-storage handling confirmed and hardened: all localStorage loaders in `src/storage/index.ts` now validate shape (arrays must be arrays, devotion/plan/academy fields type-checked) and all savers are wrapped so quota/private-mode failures cannot throw and blank a view. Journal and Bookmarks therefore degrade to empty lists with empty-state UI instead of crashing.

### InstallBanner (`src/components/ui/InstallBanner.tsx`)
- Rendered through a new `banner` slot inside `AppShell`'s main area, directly above the header — it occupies layout space, so it can never overlap or cover content.
- All banner strings moved to i18n (`installBanner*` keys, en+sw); decorative icon marked `alt=""`; dismiss/install buttons are ≥40px touch targets with visible focus outlines and localized aria-labels.
- Dismissal still persists in localStorage (`pwa-install-dismissed`) and now tolerates unavailable storage (session-only hide) — it does not re-appear after dismissal.
- Banner colours come from the theme tokens, so it matches dark and light themes; compact styling below 400px.

### Layout / Sidebar / Header / AudioPlayer
- Localized aria-labels for open/close menu and theme toggle.
- AudioPlayer's verse/voice status line is now a polite live region.

### Styles (`src/styles.css`)
- New `.journey-row` / `.journey-list` and `.br-error` blocks reuse existing panel/track/button language — no visual redesign.
- Mobile (≤650px) touch-target and overflow fixes: nav items, icon buttons, chips, plan chapter checks, primary/secondary/toggle buttons and hymn font-size buttons get ≥40px targets; Bible reader toolbar wraps with tighter padding, font-size label hidden, version dropdown capped to viewport width; chapter nav wraps; search snippets break long words; hymn lyric cards tighten; topbar breadcrumb truncates instead of overflowing.
- Extra ≤400px rules for the install banner.

### i18n (`src/data/i18n.ts`)
- Added keys in both en and sw (parity preserved, parity test passes): home journey empty states (`homeDevotionEmpty`, `homePlansEmpty`, `homeStartPlan`, `homeAcademyEmpty`), error recovery (`retry`, `bibleLoadError`, `searchError`, `copyFailed`), accessibility/banner labels (`openMenu`, `closeMenu`, `toggleTheme`, `openBookList`, `closeBookList`, `decreaseFontSize`, `increaseFontSize`, `searchBibleAction`, `closeSearch`, `clearSearch`, `installBanner*`), `hymnClearFilters`, `prayerCentreSubtext`, `planDurationDay`, `planDurationDays`.

### Residual (not Phase 4 scope, noted for the record)
- A few chrome strings remain English-only by design of the earlier phases (splash tagline, "Your quiet place" banner, footer tagline/credit, footer "Today's Verse" label, situation/hymn data content). No Scripture was added or altered anywhere in this phase.
