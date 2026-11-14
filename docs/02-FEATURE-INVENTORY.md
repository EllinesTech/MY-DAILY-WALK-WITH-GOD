# Feature Inventory
**Project:** MY DAILY WALK WITH GOD  
**Product owner:** Ellines Tech  
**Date:** November 2025

Status legend: ✅ Working | ⚠️ Partial | 🔲 Planned / Not started

---

## Navigation and shell

| Feature | Status | Notes |
|---------|--------|-------|
| Collapsible sidebar navigation | ✅ | 10 sections, grouped into 4 nav groups |
| Mobile hamburger menu with scrim overlay | ✅ | Opens/closes cleanly |
| Active section highlighting | ✅ | Gold dot indicator |
| Dark / light theme toggle | ✅ | Persisted per session (not in localStorage) |
| Topbar with breadcrumb | ✅ | Shows current section name |
| Offline-ready indicator in topbar | ✅ | Static badge |
| Splash screen with logo and tagline | ✅ | 2.6 s, fades out |
| Footer with Ellines Tech credit | ✅ | Link to tech.ellines.co.ke |
| English / Kiswahili UI language toggle | ✅ | Persisted in `daily-walk-lang` localStorage key |
| Font size control (Small / Medium / Large) | ✅ | Applied via `data-fontsize` attribute, persisted |
| Responsive layout (320 px minimum) | ✅ | Breakpoints at 650 px and 900 px |

---

## Home dashboard

| Feature | Status | Notes |
|---------|--------|-------|
| Welcome greeting with date | ⚠️ | Date is hardcoded "14 NOVEMBER 2026", not dynamic |
| Today's devotion hero card | ✅ | Links to Devotion section |
| Quick-access cards (Bible, Prayer, Hymns, Journal) | ✅ | Functional navigation links |
| "Word to carry" verse panel | ✅ | Static Proverbs 3:5; save-verse button connected to saved state |
| Journey progress panel | ⚠️ | "01 / 365" — static, not driven by reading data |
| Annual programme button | 🔲 | Not present on dashboard |
| Devotion edition label | ✅ | "Foundation Edition · 2026" |

---

## Daily devotion

| Feature | Status | Notes |
|---------|--------|-------|
| Devotion title and Scripture reference | ✅ | Proverbs 3:5–6 |
| Scripture passage (KJV) | ✅ | Full verse text |
| Reflection paragraph | ✅ | |
| Reflection question | ✅ | |
| Closing prayer | ✅ | |
| Edition / year annotation | ✅ | "Foundation Edition · 2026" |
| Save/bookmark devotion | ✅ | Toggles saved[] in-memory state |
| Dynamic daily content (365 entries) | 🔲 | Only one static entry exists |
| Annual programme / calendar | 🔲 | Not implemented |
| Kiswahili devotion text | 🔲 | UI strings translated, content not |

---

## Holy Bible reader

| Feature | Status | Notes |
|---------|--------|-------|
| Full canonical book list (66 books) | ✅ | Old and New Testament, correct chapter counts |
| Book search / filter | ✅ | Live filter by name |
| Testament grouping | ✅ | Old Testament / New Testament headings |
| Chapter grid per book | ✅ | Correct chapter counts for all 66 books |
| Chapter reading frame | ✅ | Opens chapter view |
| Sample KJV verses (14 key passages) | ✅ | Genuine public-domain KJV text, clearly labelled |
| Full Bible text (all 66 books) | 🔲 | Not bundled — awaiting licensed content pack |
| Bookmark a chapter | ✅ | Saved to `daily-walk-bookmarks` localStorage |
| Highlight toggle | ✅ | Toggles CSS highlight class on verse sample |
| Per-chapter notes | ✅ | Saved to `daily-walk-notes-{book}-{chapter}` |
| Verse-level search | 🔲 | Not implemented |
| Cross-references | 🔲 | Not implemented |
| Reading progress tracker | 🔲 | Not implemented |
| Translation switcher (KJV / others) | 🔲 | Not implemented |
| Copy verse | 🔲 | Not implemented |
| Share verse | 🔲 | Not implemented |
| Kiswahili Bible (Biblia Neno) | 🔲 | Not implemented |
| Font size in reader | ✅ | Inherits global font size setting |

---

## Prayer centre

| Feature | Status | Notes |
|---------|--------|-------|
| Life situations grid (20 situations) | ✅ | Full grid displayed |
| Situation detail view | ✅ | Opens inline with back button |
| KJV Scripture per situation (2–3 refs each) | ✅ | Genuine KJV, labelled |
| Explanation paragraph per situation | ✅ | Labelled "not Scripture" |
| English prayer per situation | ✅ | |
| Kiswahili prayer per situation | ✅ | |
| English hymn per situation (public domain pre-1927) | ✅ | 20 distinct hymns, labelled |
| Kiswahili hymn per situation (original) | ✅ | 20 original compositions |
| Blessing per situation | ✅ | Based on Scripture |
| Guidance list per situation (5 items) | ✅ | |
| Prayer topic chips (9 topics) | ✅ | Clicking populates textarea |
| Free-form prayer editor | ✅ | |
| Save prayer privately | ✅ | Saved to `daily-walk-prayers` localStorage |
| Prayer history / answered-prayer tracking | 🔲 | Prayers saved but no history view |
| Prayer reminders / scheduling | 🔲 | Not implemented |
| Family / group prayer | 🔲 | Not implemented |
| Praying for others list | 🔲 | Not implemented |
| Fasting guide | 🔲 | Not implemented |

---

## Hymns and worship

| Feature | Status | Notes |
|---------|--------|-------|
| Hymn catalogue (3 stubs) | ⚠️ | Metadata only — Amazing Grace, Holy Holy Holy, When I Survey |
| 20 situational hymns (via Prayer Centre) | ✅ | Full first verse, author, source |
| Favourite / save hymn | ✅ | Heart toggle, in-memory state |
| Hymn text search | 🔲 | Not implemented |
| Audio playback | 🔲 | Not implemented — awaiting licensed recordings |
| Full hymn text (all verses) | 🔲 | Only first verse in situation packs |
| Kiswahili hymns in Hymns section | 🔲 | Only present inside situation packs |
| Annual hymn book import | 🔲 | Mentioned in roadmap |

---

## Personal journal

| Feature | Status | Notes |
|---------|--------|-------|
| Today's date header | ✅ | Computed dynamically |
| Free-form journal entry textarea | ✅ | |
| Save entry (appends, most-recent first) | ✅ | Saved to `daily-walk-journal-entries` |
| Search / filter past entries | ✅ | Filters by text content |
| Delete entry | ✅ | Removes from list and localStorage |
| Display all past entries | ✅ | With formatted date |
| Offline storage | ✅ | localStorage |
| Encrypted storage | 🔲 | Not implemented |
| Cloud sync | 🔲 | Not implemented |
| Export journal to PDF or text | 🔲 | Not implemented (global export is JSON only) |
| Mood or Scripture tagging | 🔲 | Not implemented |

---

## Bookmarks and notes

| Feature | Status | Notes |
|---------|--------|-------|
| List all saved bookmarks | ✅ | Shows book and chapter |
| Display associated chapter note | ✅ | Reads from same note key |
| Open bookmark in Bible reader | ✅ | Navigates to book/chapter |
| Delete bookmark | ✅ | |
| Bookmark date | ✅ | Stored and displayed |
| Verse-level bookmarks | ⚠️ | Stored with `verse: 1` — chapter-level only in practice |
| Devotion / hymn bookmarks | ⚠️ | In-memory only via `saved[]` state — not persisted |

---

## Bible Academy

| Feature | Status | Notes |
|---------|--------|-------|
| Course list (6 course stubs) | ✅ | Titles and descriptions present |
| Course content | 🔲 | "COURSE OUTLINE PLANNED" — no lessons |
| Quizzes | 🔲 | Not implemented |
| Memory verses | 🔲 | Not implemented |
| Progress tracking | 🔲 | Not implemented |
| Certificates | 🔲 | Not implemented |

---

## Reading plans

| Feature | Status | Notes |
|---------|--------|-------|
| Plan list (3 stubs) | ✅ | "Start with Jesus", "21 days of prayer", "Bible in a year" |
| Plan content | 🔲 | "COMING IN CONTENT PACK" |
| Progress tracking | 🔲 | Not implemented |
| Daily notification | 🔲 | Not implemented |

---

## Settings

| Feature | Status | Notes |
|---------|--------|-------|
| Dark / light theme | ✅ | |
| English / Kiswahili language | ✅ | Persisted |
| Font size (Small / Medium / Large) | ✅ | Persisted |
| Export all data as JSON | ✅ | Iterates `daily-walk-` localStorage keys |
| Import data from JSON backup | ✅ | Validates keys, confirms before overwrite |
| Privacy notice | ✅ | Static text |
| Annual editions note | ✅ | Shows edition label |
| Help and guidance note | ✅ | Static text |
| Account / profile | 🔲 | Not implemented |
| Push notifications | 🔲 | Not implemented |
| Accessibility settings (contrast, etc.) | 🔲 | Not implemented beyond font size |
| App version / changelog | 🔲 | Not visible in UI |

---

## Offline and PWA

| Feature | Status | Notes |
|---------|--------|-------|
| PWA manifest | ✅ | `manifest.webmanifest` generated |
| Service worker (Workbox) | ✅ | Auto-update strategy |
| Offline caching (JS, CSS, HTML, images) | ✅ | `globPatterns` covers all static assets |
| Install prompt | ✅ | Standard browser install flow |
| Background sync | 🔲 | Not configured |
| Push notifications | 🔲 | Not configured |

---

## Multilingual and accessibility

| Feature | Status | Notes |
|---------|--------|-------|
| English UI | ✅ | Complete |
| Kiswahili UI | ✅ | Complete for all UI strings |
| `lang` attribute on `<html>` | ⚠️ | Fixed `lang="en"` — not updated when user switches to Kiswahili |
| ARIA labels on icon buttons | ✅ | Most icon-only buttons have `aria-label` |
| Keyboard navigation | ⚠️ | No explicit focus styles tested |
| Screen reader compatibility | ⚠️ | Not audited |
| RTL language support | 🔲 | Not implemented |
| Additional languages beyond en/sw | 🔲 | Architecture supports expansion |

---

## Security and privacy

| Feature | Status | Notes |
|---------|--------|-------|
| All data local (no external transmission) | ✅ | |
| No analytics or tracking scripts | ✅ | |
| `noopener noreferrer` on external links | ✅ | Ellines Tech footer link |
| Data encryption at rest | 🔲 | Not implemented |
| Optional encrypted cloud sync | 🔲 | Not implemented |
| Content Security Policy header | 🔲 | Not configured (server-side concern) |

---

*See `03-TECHNICAL-ARCHITECTURE.md` for implementation details.*
