# Ellines Bible

**Read His Word. Sing His Praise. Pray Without Ceasing. Grow Every Day.**

A fully offline-capable, installable Bible app built with React, TypeScript, Vite and a PWA service worker. Available in English and Kiswahili.

---

## Features

| Section | What it does |
|---|---|
| **Home** | Live date, Today's Verse (randomised per session), devotion/plan/academy progress dashboard |
| **Daily Devotion** | 365 daily entries with EN/SW title, reflection, practical application, prayer and reflection questions; streak tracking |
| **Holy Bible** | 11 public-domain translations (KJV, WEB, ASV, BBE, DARBY, YLT, GNV, DRA, RV1885, BSB, LSV); verse bookmarks, chapter notes, verse highlights, TTS listen, last-read resume |
| **Bible Search** | Full-text search across any translation, 200-result cap, result-click navigates to chapter |
| **Reading Plans** | 4 plans (7 / 30 / 90 / 365-day) with per-chapter progress tracking |
| **Bible Academy** | 3 courses, 16 lessons, graded quizzes with explanations and completion tracking |
| **Hymns & Worship** | 80 hymns with category filter, full-text search, font-size controls, favourites |
| **Prayer Centre** | 20 fully authored EN/SW topics with scripture, reflection and hymn; personal prayer textarea; prayer history CRUD with stats |
| **My Journal** | Private local journal with entries list |
| **Bookmarks & Notes** | Verse/chapter bookmarks, saved items (verses, devotions, hymns), chapter notes |
| **Settings** | Dark/light theme, EN/SW language toggle, font size, full backup export & import (JSON) |

---

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- A modern browser (Chrome, Edge, Firefox, Safari)

---

## Development

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`. Note: the service worker does **not** register in dev mode — test offline behaviour with the production build.

---

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ locally to verify offline behaviour
```

Verify PWA artefacts are present:

```bash
ls dist/sw.js dist/manifest.webmanifest
```

---

## Tests

```bash
npx vitest run          # single-run, all tests
npx vitest              # watch mode
```

190 tests across 26 files covering: i18n key parity, devotion data completeness (365 entries, EN + SW fields), Bible Academy structure, reading plan integrity, storage defensiveness, route coverage, placeholder scanning, backup completeness, search behaviour, hymns filtering, plans view logic, academy quiz flow, and devotion Kiswahili rendering.

---

## Install as an app (PWA)

**Android / Chrome / Edge:**  
A banner appears at the bottom of the screen. Tap **Install Ellines Bible** and follow the prompt.

**iOS / Safari:**  
Tap the Share icon → **Add to Home Screen** → **Add**. The app then opens full-screen from your home screen.

**Desktop (Chrome / Edge):**  
Click the install icon in the address bar, or open the browser menu and choose **Install Ellines Bible**.

Once installed, the app works fully offline. Each Bible translation is cached on first use and served from the local cache on return visits.

---

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 18, TypeScript, CSS custom properties |
| Build | Vite 6 |
| PWA | vite-plugin-pwa (Workbox generateSW) |
| Tests | Vitest + React Testing Library |
| Scripture data | Public-domain JSON (thiagobodruk/bible) — KJV, WEB, ASV, BBE, DARBY, YLT, GNV, DRA, RV1885, BSB, LSV |
| Storage | localStorage (all user data) with JSON export/import |

---

## Privacy

All prayer entries, journal notes and reading progress are stored in this browser's local storage on this device only. Nothing is transmitted to any server. Use **Settings → Export data** to back up your data as a JSON file and **Import data** to restore it on another device or browser.

---

## Kiswahili content notes

Two hymn lines in `src/data/prayers/existingTopics.ts` are marked `TODO: native review` — a native Kiswahili speaker should verify the phrasing before a public release targeting Kiswahili-first users. The rest of the SW interface translation layer and prayer/hymn content is structurally validated (key parity, non-empty values) but has not been read by a native speaker.
