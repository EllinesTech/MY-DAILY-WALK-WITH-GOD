# KJV Bible Installation Report

**Date:** 2025  
**Branch:** master  
**Commit:** b930371

---

## 1. Existing generation scripts found

| Location | Finding |
|----------|---------|
| `.agents/tasks/bible-completeness-investigation.md` | Prior investigation confirming the app had 66 books + chapter counts but only 41 hard-coded sample verses across 14 chapters. No verse-writing agent or script existed — the work was explicitly deferred. |
| `.agents/tasks/` | Contains: `bible-completeness-investigation.md`, `fix-bible-audio/`, `batch-d/`, `full-feature-build/`, `layout-bible-audio/`. None of these generate Bible verse text. |
| `.agents/pipeline/2026-11-14_18-26-12/` | Contains `01-requirements.md` and `02-design.md` — planning documents only. |
| `.kiro/hooks/` | Kiro automation hooks. No Bible content generation. |
| `scripts/` | Did not exist before this task. |
| `package.json` scripts | Only `dev`, `build`, `preview`, `test`, `test:watch`, `test:coverage`. No Bible generation scripts. |
| Root `*.sh`, `*.py`, `*.mjs`, `*.js` files | None existed at the project root. |

**Conclusion:** No existing agent or script was writing Bible verse text. The placeholder message was the intentional state of the app pending the Phase 2 content pack.

---

## 2. KJV data source

**Source:** `thiagobodruk/bible` GitHub repository  
**URL:** `https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json`  
**Licence:** King James Version — public domain  

The JSON structure is an array of 66 book objects:
```json
[
  { "abbrev": "gn", "name": "Genesis", "chapters": [["verse 1 text", "verse 2 text", ...], ...] },
  ...
]
```

The `name` field values exactly match the book names already in `src/content.ts`, so no name normalisation was needed.

**How obtained:** A Node.js script (`scripts/fetch-kjv.mjs`) uses built-in `fetch` (Node 18+) to download the file and writes it to `src/data/bible-kjv.json`. The script was run once before the build: `node scripts/fetch-kjv.mjs`.

Result: `src/data/bible-kjv.json` — 4,216,125 bytes, 66 books, all 1,189 chapters, complete verse text.

---

## 3. Files created or modified

### Created

| File | Purpose |
|------|---------|
| `scripts/fetch-kjv.mjs` | Downloads `en_kjv.json` from GitHub and saves to `src/data/bible-kjv.json`. Run once at setup time. |
| `src/data/bible-kjv.json` | Complete KJV text — 66 books, 1,189 chapters, ~31,000 verses, 4.2 MB. |
| `src/data/bible.ts` | Data access layer. Exports `getChapterVerses(bookName, chapterNumber)` which dynamically imports the JSON (Vite code-splits it) and returns `Array<{ verse: number; text: string }>`. Caches the loaded data in a module-level variable. |

### Modified

| File | Changes |
|------|---------|
| `src/features/bible/BibleView.tsx` | Replaced static `sampleVerses` lookup with async `getChapterVerses()` call. Added `verses` and `versesLoading` state driven by a `useEffect` that runs when `selectedBook`/`selectedChapter` changes. Removed all placeholder/licensing messages (`noteOnContent`, `ShieldCheck` badge). Shows "Loading…" while data fetches, then all verses. Dropped unused `sampleVerses` import and `ShieldCheck` icon import. |
| `tsconfig.app.json` | Added `"resolveJsonModule": true` to enable TypeScript to type-check JSON imports. |
| `vite.config.ts` | Raised `workbox.maximumFileSizeToCacheInBytes` from the default 2 MB to `5 * 1024 * 1024` (5 MB) so the 4.2 MB Bible chunk is included in the service worker precache manifest. |

---

## 4. Build result

```
npm run build  →  ✓ built in 2.65s  (exit code 0)
```

```
dist/assets/index-Dj11tBCf.js    274.51 kB │ gzip:   84.99 kB
dist/assets/bible-kjv-azVG7VBD.js  4,216.17 kB │ gzip: 1,233.61 kB
PWA v0.21.2 — precache 16 entries (11019.63 KiB)
```

The Bible JSON is code-split into its own chunk (`bible-kjv-*.js`) via the dynamic `import()` in `src/data/bible.ts`. It is not included in the main app bundle, so the initial load is unaffected. The chunk is fetched once when the user opens the Bible reader, then cached by the service worker.

**Note:** Vite emits a chunk-size warning (`>500 kB`) for the Bible chunk. This is advisory only and does not affect the build or runtime.

---

## 5. Issues encountered and resolutions

| Issue | Resolution |
|-------|-----------|
| `thiagobodruk/bible` JSON uses field `name`, not `book` (the task description said `book`) | Inspected the downloaded file; used the correct `name` field in `bible.ts`. |
| PWA Workbox rejected the 4.2 MB chunk (default limit 2 MB) | Raised `maximumFileSizeToCacheInBytes` to 5 MB in `vite.config.ts`. |
| `tsconfig.app.json` had no `resolveJsonModule` | Added it. Required for TypeScript to accept `import('./bible-kjv.json')`. |
| `noUnusedLocals: true` — `sampleVerses` still exported from `content.ts` but no longer imported anywhere | Exported symbols are not flagged by `noUnusedLocals` (only unused local variables are). No change required to `content.ts`. |
