# Testing and Release Checklist
**Project:** MY DAILY WALK WITH GOD  
**Product owner:** Ellines Tech  
**Date:** November 2025

---

## How to use this document

Work through each section before tagging a release. Mark each item ✅ (pass), ❌ (fail — must fix before release), or ⚠️ (accepted risk — document why). Do not ship with any ❌ items open.

---

## 1. Build and type safety

| Check | Command / method | Pass criteria |
|-------|-----------------|---------------|
| TypeScript compiles with zero errors | `tsc -b` | Exit code 0, no errors |
| Vite production build succeeds | `npm run build` | Exit code 0, `dist/` written |
| No unused exports or dead imports | ESLint (configure) | Zero warnings on import rules |
| Bundle size within budget | Check `dist/assets/*.js` | Initial JS < 300 kB gzipped |

---

## 2. Unit tests (Vitest + React Testing Library)

*Tests do not yet exist. Add these before Phase 1 release.*

| Test area | What to test |
|-----------|-------------|
| `useSettings` hook | `dark`, `lang`, `fontSize` persisted to and loaded from localStorage |
| `useJournal` hook | Save, delete, search; correct key; most-recent-first order |
| `useBookmarks` hook | Add, delete; deduplication (same book+chapter); note key format |
| `exportData` utility | Collects all `daily-walk-` keys; JSON is valid |
| `importData` utility | Rejects files with no `daily-walk-` keys; restores valid data |
| Date helpers | `todayISO()` returns ISO string; `formatDate()` formats correctly |
| `SituationDetail` render | 8 labelled sections present; back button fires `onBack` |
| `Splash` | Calls `onDone` after 2.6 s; `setTimeout` mock |

---

## 3. Manual smoke tests (every milestone)

Run these on a production build (`npm run build && npm run preview`), not the dev server.

### Navigation

| # | Test | Expected |
|---|------|---------|
| N1 | Click each of the 10 nav items | Correct page renders, active dot moves |
| N2 | Open and close mobile menu (< 900 px) | Sidebar slides in/out, scrim appears/disappears |
| N3 | Click scrim | Sidebar closes |
| N4 | Keyboard Tab through nav items | Focus moves in order; Enter activates |

### Splash and theme

| # | Test | Expected |
|---|------|---------|
| S1 | Load the app | Splash shows with logo and tagline; disappears after ~2.6 s |
| S2 | Toggle dark/light theme | UI switches immediately |
| S3 | Reload page | Theme not persisted (session only) — document this behaviour |

### Language

| # | Test | Expected |
|---|------|---------|
| L1 | Switch to Kiswahili in Settings | All UI strings change to Kiswahili |
| L2 | Reload page | Kiswahili is remembered |
| L3 | Switch back to English | English restored |

### Font size

| # | Test | Expected |
|---|------|---------|
| F1 | Set to Large, reload | Large font applies on reload |
| F2 | Set to Small | UI remains usable at Small |
| F3 | Set to Large at 320 px width | No horizontal overflow |

### Bible reader

| # | Test | Expected |
|---|------|---------|
| B1 | Open Bible; type "John" in search | Only books with "John" in name shown |
| B2 | Select Genesis | Chapter grid shows 50 chapters |
| B3 | Select chapter 1 | Reading frame opens; KJV label visible |
| B4 | Sample verses available (Genesis 1, Psalms 23, etc.) | Verse text displays |
| B5 | No sample verses (e.g. Exodus 5) | "No sample verses available" message shown |
| B6 | Bookmark Genesis 1 | Alert confirms; bookmark appears in Bookmarks section |
| B7 | Add notes to Genesis 1; save | "Notes saved ✓" appears |
| B8 | Navigate back to book list; return to Genesis 1 | Note is restored |
| B9 | Toggle highlight | Verse sample gets/loses highlight class |
| B10 | Use back button at chapter | Returns to chapter grid |
| B11 | Use back button at chapter grid | Returns to book list |

### Prayer centre

| # | Test | Expected |
|---|------|---------|
| P1 | Open Prayers; see 20 situation cards | All 20 visible |
| P2 | Click "Thanksgiving" | Situation detail opens |
| P3 | Verify 8 sections present | Scripture, Explanation, Prayer (EN), Prayer (SW), Hymn (EN), Hymn (SW), Blessing, Guidance |
| P4 | Back button | Returns to situation grid |
| P5 | Write prayer in editor; save | Alert confirms save |
| P6 | Click prayer topic chip | Text appears in prayer textarea |

### Journal

| # | Test | Expected |
|---|------|---------|
| J1 | Today's date header visible | Displays today's date correctly |
| J2 | Type entry and save | Entry appears in list below; textarea clears |
| J3 | Search for text in entry | Only matching entries shown |
| J4 | Delete entry | Entry removed from list and storage |
| J5 | Reload page | Entries persist |

### Bookmarks

| # | Test | Expected |
|---|------|---------|
| BK1 | Bookmark Genesis 1 and add a note | Bookmark appears; note shows in Bookmarks section |
| BK2 | Click Open | Navigates to Genesis 1 in Bible |
| BK3 | Delete bookmark | Bookmark removed |

### Settings

| # | Test | Expected |
|---|------|---------|
| ST1 | Export data | JSON file downloaded with `daily-walk-` keys |
| ST2 | Import a valid JSON backup | Confirm dialog appears; on confirm, alert says "Data restored" |
| ST3 | Import invalid file | Alert says "Could not read that file" |
| ST4 | Import file with no `daily-walk-` keys | Alert says "No Daily Walk data found" |

### PWA and offline

| # | Test | Expected |
|---|------|---------|
| PW1 | Load app; disconnect network; reload | App loads from service worker cache |
| PW2 | Install prompt appears on supported browsers | App can be installed |
| PW3 | Installed PWA opens standalone | No browser chrome |

---

## 4. Device and browser compatibility

Test on a production build.

| Environment | Minimum | Required test |
|-------------|---------|--------------|
| Chrome (desktop) | Latest stable | Full smoke test |
| Firefox (desktop) | Latest stable | Full smoke test |
| Safari (desktop) | Latest stable | Full smoke test |
| Chrome (Android) | Android 7 / API 24 | Navigation, Bible, Journal |
| Safari (iOS) | iOS 15 | Navigation, Bible, Journal |
| Small screen | 320 px width | No overflow; all features accessible |
| Large screen | 1920 px width | Layout does not stretch beyond max-width |

---

## 5. Accessibility

| Check | Tool / method |
|-------|--------------|
| Colour contrast AA for body text | Axe browser extension |
| Keyboard-only navigation (Tab, Enter, Escape) | Manual |
| All icon-only buttons have `aria-label` | Code review |
| Heading hierarchy per page (h1 → h2 → h3) | HTML inspector |
| Screen reader: main navigation readable | NVDA (Windows) or VoiceOver (macOS/iOS) |
| `prefers-reduced-motion` respected | Chrome DevTools emulation |

---

## 6. Content integrity

| Check | Method |
|-------|--------|
| All KJV verse texts match canonical KJV wording | Cross-check against public-domain KJV source |
| All situation hymns pre-date 1927 | Author and date list in `situations.ts` |
| Scripture clearly labelled, never confused with explanation | Visual inspection of all 20 situation detail views |
| "not Scripture" label on explanation sections | Visual inspection |
| Ellines Tech footer credit present | Visual inspection on all pages |
| No other product or brand credited without authorisation | Visual inspection |
| Logo unchanged | File hash comparison against master in `Logo/` |

---

## 7. Data and privacy

| Check | Method |
|-------|--------|
| No network requests to third-party data collectors | Chrome DevTools Network tab (filter by non-asset requests) |
| Google Fonts loaded only from fonts.googleapis.com and fonts.gstatic.com | Network tab |
| All `daily-walk-` keys present and readable after export | Manual export → inspect JSON |
| All `daily-walk-` keys restored correctly after import | Export → clear storage → import → verify |
| No `daily-walk-` data visible in network traffic | Network tab |

---

## 8. Release gates

A build may be tagged for release only when all of the following are confirmed:

| Gate | Status |
|------|--------|
| `npm run build` exits 0 with zero TypeScript errors | — |
| All manual smoke tests pass | — |
| No ❌ items open in this checklist | — |
| Product owner has approved the release | — |
| Content licences verified for all bundled text | — |
| Logo unchanged from master | — |
| Ellines Tech credit present and correct | — |
| No deployment to public infrastructure without approval | — |

---

## 9. Release procedure (when approved)

```bash
# 1. Run the build
npm run build

# 2. Preview locally and run smoke tests
npm run preview

# 3. Tag the commit
git tag -a v0.x.0 -m "Release v0.x.0 — [brief description]"
git push origin main --tags

# 4. Deploy to approved infrastructure
# (Method TBD by product owner — static host, CDN, or desktop package)
```

---

## 10. Known limitations (document before each release)

| Limitation | Impact | Planned fix |
|-----------|--------|-------------|
| Full Bible text not bundled | Bible reader shows sample verses only | Phase 2 |
| Dynamic daily devotion not implemented | Same devotion shown every day | Phase 3 |
| `saved[]` state (hymns, devotion saves) is in-memory only | Resets on reload | Phase 1 or 4 |
| Home page date is hardcoded | Shows "14 NOVEMBER 2026" | Phase 0 |
| Dark mode preference not persisted across sessions | Reverts to dark on reload | Phase 0 or 1 |
| Fonts loaded from Google CDN | May fail or slow offline | Phase 8 |
| No git history | No rollback | Phase 0 |

---

*This checklist should be updated whenever a new feature is added or a phase is completed.*
