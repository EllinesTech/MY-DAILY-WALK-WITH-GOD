# Phased Implementation Roadmap
**Project:** MY DAILY WALK WITH GOD  
**Product owner:** Ellines Tech  
**Date:** November 2025

---

## Guiding principles

- Preserve all existing work at every phase — no rewrites without reason.
- Each phase ends in a working, tested, shippable build.
- Real functionality only — no decorative placeholders beyond what already exists.
- Content licensing must be verified before bundling any Bible text, hymn or audio.
- Public deployment requires product owner approval.

---

## Phase 0 — Foundation stabilisation *(now)*

**Goal:** Fix critical structural issues before building further.

| Task | Priority | Effort |
|------|----------|--------|
| Initialise git repository (`git init`, first commit, `.gitignore`) | 🔴 Critical | 15 min |
| Fix dynamic date on home page and devotion (replace hardcoded "14 NOVEMBER 2026") | 🔴 Critical | 30 min |
| Update `<html lang>` attribute when user switches to Kiswahili | 🟡 Medium | 30 min |
| Add `prefers-reduced-motion` to CSS animations | 🟡 Medium | 1 h |
| Add visible keyboard focus styles (gold outline) | 🟡 Medium | 1 h |
| Add Vitest + React Testing Library (zero tests → at least smoke tests) | 🟡 Medium | 2 h |
| Move `dist/` out of version control (add to `.gitignore`) | 🟢 Low | 10 min |

**Deliverable:** Stable, versioned foundation with no known regressions.

---

## Phase 1 — Codebase refactor

**Goal:** Break the monolithic `App.tsx` (897 lines) into maintainable components. No new features; only restructuring.

| Task | Effort |
|------|--------|
| Extract Shell components: `Sidebar`, `Topbar`, `Footer` | 1 day |
| Extract page components: `HomePage`, `DevotionPage`, `BiblePage`, `PrayersPage`, `HymnsPage`, `JournalPage`, `BookmarksPage`, `PlansPage`, `AcademyPage`, `SettingsPage` | 2 days |
| Extract `SituationDetail` and `SituationGrid` | 0.5 day |
| Create `src/hooks/` for `useSettings`, `useJournal`, `useBookmarks` | 1 day |
| Create `src/types/index.ts` for shared interfaces | 0.5 day |
| Create `src/utils/` for date helpers, storage helpers, export/import | 0.5 day |
| Write unit tests for hooks and utilities | 1 day |
| Verify build passes, all features work, no regressions | 0.5 day |

**Deliverable:** Clean component tree, same visible functionality, full test coverage of utility code.

---

## Phase 2 — Bible reader (content pack)

**Goal:** Connect a full, legally distributable Bible text so users can read any chapter.

| Task | Effort |
|------|--------|
| **Legal step:** Confirm distribution licence for chosen KJV edition (public domain pre-1769 or verified modern public domain text). No code work until this is confirmed. | External |
| Design content pack format (JSON per book, stable verse IDs, manifest with schema version and licence) | 1 day |
| Write a build script to convert the source text into the JSON content pack | 1 day |
| Update Bible reading frame to load full chapter text from content pack | 1 day |
| Update bookmark and note storage to use stable verse IDs (e.g. `kjv:Genesis:1:1`) | 1 day |
| Add chapter navigation (Previous / Next chapter buttons) | 0.5 day |
| Add verse-level copy-to-clipboard | 0.5 day |
| Add full-text verse search | 1 day |
| Add Kiswahili Bible (Biblia Neno Toleo la Msasa, or verified equivalent) | External + 1 day |
| Update tests | 1 day |

**Deliverable:** Complete Bible reading experience in English and Kiswahili, offline-capable.

---

## Phase 3 — Daily devotion (365-entry content pack)

**Goal:** A full year of daily devotions, dynamically served by date.

| Task | Effort |
|------|--------|
| Design devotion content pack schema: `{ date, title, reference, passage, reflection, question, prayer, edition, hymnId }` | 0.5 day |
| Author or import 365 devotion entries for 2026 edition (content work — not code) | External |
| Write loader: select today's entry by `YYYY-MM-DD`, fall back to static entry | 1 day |
| Update home page to show today's real devotion title and reference | 0.5 day |
| Update devotion page to render from content pack | 0.5 day |
| Add "Save this devotion" to persisted bookmarks | 0.5 day |
| Add navigation to previous/next day | 0.5 day |
| Add Kiswahili devotion content alongside English | External + 0.5 day |
| Annual programme calendar view | 1 day |
| Update tests | 0.5 day |

**Deliverable:** Fully dynamic 365-day devotional, bilingual, offline-capable.

---

## Phase 4 — Prayer centre expansion

**Goal:** Transform the Prayer Centre from a directory into an active prayer practice tool.

| Task | Effort |
|------|--------|
| Prayer history view (list of saved prayers with dates) | 1 day |
| Answered-prayer tracking (mark a prayer as answered, with optional note) | 1 day |
| Praying for others list (add names, link to prayer topics) | 1 day |
| Family / group prayer mode (export a formatted prayer to share) | 1 day |
| Fasting guide (linked to relevant situation packs) | 1 day |
| Expand situations from 20 to full library (additional topics: healing, grief special occasions, etc.) | 2 days |
| Prayer reminders (browser notification API, opt-in) | 1 day |
| Update tests | 1 day |

**Deliverable:** Comprehensive prayer centre with history, tracking, intercession list, and family use.

---

## Phase 5 — Hymns and worship

**Goal:** A proper hymn book with full texts and (later) audio.

| Task | Effort |
|------|--------|
| **Legal step:** Verify public-domain status of all planned hymn texts. Identify licensed recording sources for audio. | External |
| Expand hymn catalogue from 3 stubs to full hymn book (100+ hymns) with verified public-domain texts | 2 days |
| Hymn search by title, first line or author | 1 day |
| Full verse display (all verses, not just first) | 0.5 day |
| Favourite hymns collection | 0.5 day |
| Kiswahili hymn section (original compositions and translated classics) | 1 day |
| Audio playback integration (when licensed recordings available) | External + 2 days |
| Printable hymn format | 1 day |

**Deliverable:** A usable hymn book, bilingual, offline-capable.

---

## Phase 6 — Reading plans and Bible Academy

**Goal:** Structured learning paths alongside free Bible reading.

| Task | Effort |
|------|--------|
| Reading plan content pack schema and loader | 1 day |
| "Start with Jesus" 7-day plan (content + UI) | 1 day |
| "21 days of prayer" plan (content + UI) | 1 day |
| "Bible in a year" plan with daily progress tracking | 2 days |
| Bible Academy: 6 course outlines with lessons, reflection questions, memory verses | 3 days |
| Quiz engine for Academy courses | 2 days |
| Progress persistence and dashboard display | 1 day |
| Update tests | 1 day |

**Deliverable:** Guided learning section with real content and tracked progress.

---

## Phase 7 — Journal and personal data enhancements

**Goal:** A richer journalling experience and more robust data management.

| Task | Effort |
|------|--------|
| Journal entry tagging (moods, Scripture references, prayer topics) | 1 day |
| Export journal to plain text or PDF | 1 day |
| Encrypted local storage option (SubtleCrypto API, user-held key) | 2 days |
| Improve import/import UI (replace `alert()`/`confirm()` with custom modal) | 1 day |
| Journey progress panel: driven by real reading data | 1 day |

**Deliverable:** Private, exportable journal with optional encryption.

---

## Phase 8 — Accessibility, multilingual and internationalisation

**Goal:** Meet WCAG 2.1 AA throughout; expand language support.

| Task | Effort |
|------|--------|
| Full WCAG 2.1 AA audit and remediation | 2 days |
| Dynamic `<html lang>` attribute | 0.5 day (should be done in Phase 0) |
| Screen reader testing (NVDA on Windows, TalkBack on Android) | 1 day |
| Self-hosted fonts (DM Sans, Playfair Display) bundled in app | 1 day |
| French UI strings (`fr` locale) — high demand in East/Central Africa | 2 days |
| Arabic or additional language support (RTL layout) | 3 days |
| High-contrast mode | 1 day |

**Deliverable:** Fully accessible, more widely multilingual app.

---

## Phase 9 — Desktop and mobile packaging

**Goal:** Distribute as native desktop and mobile apps.

| Task | Effort |
|------|--------|
| Tauri setup and configuration (Linux, Windows, macOS builds) | 2 days |
| Test and sign Linux AppImage, Windows installer, macOS DMG | 2 days |
| Capacitor setup and configuration (Android) | 2 days |
| Test on Android (minimum API 24 / Android 7) | 2 days |
| iOS build (requires Apple Developer account) | 2 days |
| App store submission preparation (store listing, screenshots, privacy policy) | External |

**Deliverable:** Distributable desktop and mobile apps.  
**Note:** Signing, certificates and store publication require product owner approval and accounts.

---

## Phase 10 — Optional cloud sync and AI companion

**Goal:** Optional connected features, all opt-in and privacy-preserving.

| Task | Effort |
|------|--------|
| Optional encrypted sync (user-controlled key, user-chosen storage) | 3 days |
| AI Bible study companion with cited KJV references (no fabricated Scripture) | 4 days |
| Study notes sharing (family/group study) | 2 days |
| Shareable/printable devotion and prayer cards | 1 day |

**Note:** No external data transmission without explicit user consent. No external services procured without product owner approval.

---

## Cross-cutting concerns (all phases)

| Concern | Action |
|---------|--------|
| Testing | Every phase includes unit tests for new code; E2E tests from Phase 2 |
| Content licensing | No Bible text, hymn, audio or image bundled without verified licence |
| Privacy | No personal data leaves the device without explicit user action |
| Performance | Bundle size monitored; target < 300 kB initial JS |
| Ellines Tech credit | Maintained in footer throughout all phases |
| Logo | Never modified — handled separately by product owner |

---

*See `06-IMPLEMENTATION-STATUS-TRACKER.md` for current progress against these phases.*
