# MY DAILY WALK WITH GOD

**Read His Word. Sing His Praise. Pray Without Ceasing. Grow Every Day.**

A local-first, installable web app foundation built with React, TypeScript, Vite and PWA support.

## 1. Requirements

- Node.js 20.19+ or 22.12+
- npm
- A modern browser

## 2. Start on Kali Linux

Open a terminal and run:

```bash
mkdir -p ~/Projects
cd ~/Projects
# Extract the supplied ZIP here, so the folder is:
# ~/Projects/MY-DAILY-WALK-WITH-GOD

cd ~/Projects/MY-DAILY-WALK-WITH-GOD
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## 3. Production build

```bash
npm run build
npm run preview
```

The production files are written to `dist/`.

## 4. Current foundation

- Responsive dashboard and navigation
- Daily devotion sample with reflection and prayer
- Bible book index starter (not yet a complete Bible text)
- Hymn catalogue starter (metadata only; verify public-domain status before publishing texts/audio)
- Prayer topic centre with local saving
- Private local journal
- Bookmarks for selected items
- PWA manifest and service-worker generation
- Dark/light appearance toggle

## 5. Important content and privacy notes

This is the first working foundation, not the finished product. Bible translations, commentaries, maps, audio and hymn texts must be sourced with verified distribution rights. Scripture text is intentionally not bundled yet.

Prayer entries and journal notes are stored in this browser's local storage on this device. They are not encrypted or synced yet. Do not use a shared/public browser for sensitive entries. Export, encryption, database migrations and optional sync are planned before a production release.

## 6. Project roadmap

1. Connect a legally distributable Simple English Bible translation.
2. Build chapter/verse reading, search, bookmarks, highlights and notes.
3. Add the 365-day devotional edition and import the supplied Daily Hymns & Prayer Book.
4. Add prayer history, answered-prayer tracking and export/backup.
5. Add Bible Academy, reading plans, family resources and special-occasion guides.
6. Add licensed offline audio and an AI study companion with source citations.
7. Add encrypted optional sync, accessibility/language improvements and automated tests.
8. Package desktop builds with Tauri and mobile builds with Capacitor; signing and store publication are separate release steps.

## 7. Annual editions

Keep annual devotional content in versioned content packs (for example `2026`, `2027`). Never overwrite previous editions or personal records when a new year is released.
