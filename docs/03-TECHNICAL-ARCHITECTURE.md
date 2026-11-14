# Technical Architecture
**Project:** MY DAILY WALK WITH GOD  
**Product owner:** Ellines Tech  
**Date:** November 2025

---

## 1. Overview

MY DAILY WALK WITH GOD is a local-first Progressive Web App (PWA). The current foundation is a single-page React application built with Vite and TypeScript. All user data is stored in `localStorage` on the user's device. No backend server, database or account system exists yet.

```
┌─────────────────────────────────────────────────────────────┐
│                      Browser / PWA shell                    │
│                                                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │                React + TypeScript                   │    │
│  │                                                     │    │
│  │   App.tsx   ←→   content.ts                         │    │
│  │                  data/situations.ts                 │    │
│  │                  data/i18n.ts                       │    │
│  │                  styles.css                         │    │
│  └───────────────┬────────────────────────────────────┘    │
│                  │                                           │
│         localStorage (key/value store)                       │
│           daily-walk-lang                                    │
│           daily-walk-fontsize                                │
│           daily-walk-bookmarks                               │
│           daily-walk-journal-entries                         │
│           daily-walk-notes-{book}-{chapter}                  │
│           daily-walk-prayers                                 │
│                                                             │
│  Service Worker (Workbox)                                    │
│  ├─ Precaches: JS, CSS, HTML, PNG, SVG, ICO                 │
│  └─ Strategy: autoUpdate (new SW activates on next visit)   │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Build system

| Concern | Tool | Config file |
|---------|------|-------------|
| Bundler | Vite 6.0.7 | `vite.config.ts` |
| Transpiler | TypeScript ~5.7.2 | `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` |
| JSX transform | `@vitejs/plugin-react` | `vite.config.ts` |
| PWA generation | `vite-plugin-pwa` with Workbox | `vite.config.ts` |
| Output directory | `dist/` | Vite default |

### TypeScript configuration

- `tsconfig.app.json`: target ES2020, bundler module resolution, strict mode, React JSX.
- `tsconfig.node.json`: target ES2022, for Vite config file itself.
- `tsconfig.json`: references both.

### PWA manifest (from vite.config.ts)

```json
{
  "name": "MY DAILY WALK WITH GOD",
  "short_name": "Daily Walk",
  "theme_color": "#11131a",
  "background_color": "#11131a",
  "display": "standalone",
  "start_url": "/",
  "icons": [
    { "src": "/pwa-192.svg", "sizes": "192x192", "type": "image/svg+xml" },
    { "src": "/pwa-512.svg", "sizes": "512x512", "type": "image/svg+xml" }
  ]
}
```

Workbox `globPatterns` caches all `*.{js,css,html,ico,png,svg}` files.

---

## 3. Component architecture (current)

The entire application lives in a single component (`App.tsx`, 897 lines). This is the most significant structural debt.

```
App (stateful root)
├── Splash          — 2.6 s fade-in, calls onDone()
├── SituationDetail — renders a single SITUATIONS entry in full
└── App return
    ├── aside.sidebar
    │   ├── brand (wordmark)
    │   ├── profile-chip
    │   ├── nav (groups: TODAY / GROW / WORSHIP / MY WALK)
    │   └── sidebar-bottom (verse, edition label)
    └── main.main-area
        ├── header.topbar
        └── pages (conditional on `active` state)
            ├── home
            ├── devotion
            ├── bible
            ├── hymns
            ├── prayers
            ├── journal
            ├── bookmarks
            ├── plans
            ├── academy
            └── settings
```

### State

All state is `useState` / `useMemo` hooks inside `App`:

| State variable | Type | Persisted |
|----------------|------|-----------|
| `splashDone` | boolean | No |
| `active` | SectionId | No (session only) |
| `mobileOpen` | boolean | No |
| `query` | string | No |
| `saved` | string[] | No (in-memory) |
| `journal` | string | `daily-walk-journal` (legacy compat) |
| `prayer` | string | No |
| `dark` | boolean | No (session only) |
| `lang` | 'en'\|'sw' | `daily-walk-lang` |
| `fontSize` | 'small'\|'medium'\|'large' | `daily-walk-fontsize` |
| `selectedBook` | string\|null | No |
| `selectedChapter` | number\|null | No |
| `highlight` | boolean | No |
| `chapterNote` | string | `daily-walk-notes-{book}-{ch}` |
| `chapterNoteSaved` | boolean | No |
| `selectedSituation` | Situation\|null | No |
| `journalEntries` | JournalEntry[] | `daily-walk-journal-entries` |
| `journalSearch` | string | No |
| `bookmarks` | BookmarkItem[] | `daily-walk-bookmarks` |

---

## 4. Data model

### localStorage keys

```
daily-walk-lang              string  'en' | 'sw'
daily-walk-fontsize          string  'small' | 'medium' | 'large'
daily-walk-journal           string  Legacy text (kept for compat)
daily-walk-journal-entries   JSON    JournalEntry[]
daily-walk-bookmarks         JSON    BookmarkItem[]
daily-walk-notes-{book}-{ch} string  Plain text note
daily-walk-prayers           JSON    Array<{text: string, date: ISO}>
```

### TypeScript interfaces

```ts
interface BookmarkItem {
  book: string
  chapter: number
  verse: number      // currently always 1 — chapter-level only
  date: string       // ISO 8601
}

interface JournalEntry {
  date: string       // ISO 8601
  text: string
}
```

### Situations data model (`data/situations.ts`)

```ts
interface Situation {
  id: string
  title: string
  icon: string            // lucide-react icon name (not rendered yet)
  bibleRefs: BibleRef[]   // 2–3 KJV references
  explanation: string
  prayerEn: string
  prayerSw: string
  hymnEn: Hymn            // public domain pre-1927
  hymnSw: Hymn            // original composition
  blessing: string
  guidance: string[]      // 5 practical steps
}

interface BibleRef {
  reference: string       // e.g. "Psalm 100:4"
  text: string            // KJV verse text
  translation: 'KJV'
}

interface Hymn {
  title: string
  author: string
  firstVerse: string
  source: string          // 'Public domain, pre-1927' | 'original'
}
```

---

## 5. Content architecture

### Bible

- Book catalogue: 66 books with correct chapter counts — defined in `content.ts`.
- Sample verses: 14 key chapters hard-coded in `content.ts` as genuine KJV public-domain text.
- Full Bible text: **not bundled.** A content pack of verified, legally distributable text is required before the reading frame can display full chapters.
- KJV (pre-1769 or public domain edition): suitable for bundling; no royalty required.

### Devotions

- One static entry in `content.ts` (`devotion` object).
- Planned: a 365-entry content pack keyed by `YYYY-MM-DD`, versioned by edition year.
- Edition metadata: `edition: '2026'`, `editionLabel: 'Foundation Edition'`.

### Life situations (Prayer Centre)

- 20 situations defined in `data/situations.ts`.
- Each contains: title, 2–3 KJV Bible refs, explanation, English prayer, Kiswahili prayer, English public-domain hymn (first verse), Kiswahili original hymn (first verse), blessing, 5 guidance steps.

### Internationalisation (`data/i18n.ts`)

- Two locales: `en` (English), `sw` (Kiswahili).
- Full parity between locales: 65 keys each.
- Language stored in localStorage, initialised on mount.
- Architecture supports adding additional locales by extending the `I18N` object.

---

## 6. Planned architecture evolution

### Phase 1 — refactor and stabilise

Split `App.tsx` into focused components:

```
src/
├── components/
│   ├── Shell/          Sidebar, Topbar, Footer
│   ├── Home/
│   ├── Bible/          BookList, ChapterGrid, ReadingFrame
│   ├── Devotion/
│   ├── Prayers/        SituationGrid, SituationDetail, PrayerEditor
│   ├── Hymns/
│   ├── Journal/        Editor, EntryList
│   ├── Bookmarks/
│   ├── Plans/
│   ├── Academy/
│   └── Settings/
├── data/               i18n, situations, content packs
├── hooks/              useLocalStorage, useSettings, useBible
├── types/              Shared TypeScript interfaces
└── utils/              Date helpers, export/import
```

### Phase 2 — content packs

Introduce versioned JSON content packs for Bible text and devotions:

```
content-packs/
├── bible-kjv-2024/
│   ├── manifest.json   { id, edition, language, licence, schemaVersion }
│   └── books/
│       ├── genesis.json
│       ├── psalms.json
│       └── ...
├── devotions-2026/
│   ├── manifest.json
│   └── entries/
│       └── 2026-01-01.json
└── devotions-2027/
    └── ...
```

User notes and bookmarks reference stable content IDs (e.g. `kjv:Genesis:1:1`), not list positions.

### Phase 3 — optional encrypted sync

```
localStorage (device)
      ↕ export/import JSON
Optional: encrypted sync via user-controlled key
      ↕
Cloud store (e.g. user's own storage, or Ellines hosted)
```

No personal data leaves the device without explicit user action and consent.

### Phase 4 — desktop and mobile packaging

| Target | Technology |
|--------|-----------|
| Desktop (Linux, Windows, macOS) | Tauri |
| Android / iOS | Capacitor |
| Web / PWA | Current Vite output |

---

## 7. Infrastructure

No server infrastructure exists or is required at this stage. The app is entirely static and can be served from any static host (GitHub Pages, Cloudflare Pages, Netlify, an Nginx/Apache server, or a local preview with `npm run preview`). Public deployment requires product owner approval.

---

*See `04-UI-UX-DESIGN-SYSTEM.md` for visual design decisions.*
