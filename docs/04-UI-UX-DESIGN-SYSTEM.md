# UI/UX and Design System
**Project:** MY DAILY WALK WITH GOD  
**Product owner:** Ellines Tech  
**Date:** November 2025

---

## 1. Design philosophy

The visual language is built around three principles:

1. **Reverence and calm.** The app is a companion for quiet time with God. Dark backgrounds, restrained colour, generous whitespace and unhurried typography all contribute to a reflective atmosphere.
2. **Clarity first.** Every piece of content — Scripture, prayer, hymn, reflection — is clearly labelled and visually separated from adjacent content. Scripture is never confused with commentary or AI-generated text.
3. **Accessible to all.** The app serves users across sub-Saharan Africa and diaspora communities globally. It must work on modest hardware, in direct sunlight (hence the well-contrasted light theme) and for users with limited digital literacy.

---

## 2. Colour system

### Dark theme (default — `dark` class applied to `.app-shell`)

| Token | Hex | Use |
|-------|-----|-----|
| `--bg` | `#11131a` | App background, sidebar |
| `--panel` | `#191c25` | Card and panel surfaces |
| `--panel2` | `#20232d` | Secondary surfaces, hover states |
| `--line` | `#2d303b` | Borders and dividers |
| `--text` | `#ece9e1` | Primary text (warm white) |
| `--muted` | `#9295a2` | Secondary text, eyebrows, captions |
| `--gold` | `#d8b879` | Accent: labels, active states, gold decorations |
| `--gold2` | `#a88950` | Pressed/secondary gold states |

### Light theme (applied via `.app-shell.light`)

| Token | Hex | Use |
|-------|-----|-----|
| `--bg` | `#f5f2eb` | App background |
| `--panel` | `#fffdf8` | Cards |
| `--panel2` | `#f0ece2` | Secondary surfaces |
| `--line` | `#e3ddcf` | Borders |
| `--text` | `#27251f` | Primary text (warm dark) |
| `--muted` | `#777367` | Secondary text |

### Semantic colours (not yet tokenised — values used directly in styles)

| Purpose | Dark value | Light value |
|---------|-----------|-------------|
| Primary button background | `#d8b879` (gold) | `#d8b879` |
| Primary button text | `#0d0f16` | `#0d0f16` |
| Secondary button background | `var(--panel2)` | `var(--panel2)` |
| Scripture highlight | `rgba(216,184,121,0.18)` | `rgba(216,184,121,0.25)` |
| Quick-icon amber | `rgba(216,184,121,0.14)` | — |
| Quick-icon rose | `rgba(236,122,122,0.14)` | — |
| Quick-icon blue | `rgba(102,153,255,0.14)` | — |
| Quick-icon green | `rgba(100,200,140,0.14)` | — |

---

## 3. Typography

### Typefaces

| Family | Weight | Use |
|--------|--------|-----|
| Playfair Display | 500, 600, 700, italic variants | Headings (h1, h2, h3), Scripture text, devotion passages |
| DM Sans | 400, 500, 600, 700 | Body text, navigation, buttons, labels |

Both are loaded at runtime from Google Fonts CDN. For offline-first reliability, self-hosted versions should be bundled in a future content pack.

### Type scale

| Element | Size (at medium/15 px root) | Weight | Font |
|---------|----------------------------|--------|------|
| h1 | `clamp(1.65rem, 4vw, 2.4rem)` | 700 | Playfair Display |
| h2 | 1.3–1.5 rem | 600 | Playfair Display |
| h3 | 1.05–1.1 rem | 600 | Playfair Display |
| Body | 0.95–1 rem | 400 | DM Sans |
| Eyebrow | 9–10 px | 700 | DM Sans, uppercase, 1.7 px letter-spacing |
| Navigation item | 13 px | 500 | DM Sans |
| Scripture text | 1.05 rem | 500, italic | Playfair Display |
| Button | 13–14 px | 600 | DM Sans |
| Caption / muted | 11–12 px | 400 | DM Sans |

### Font size settings

The root `font-size` is controlled by a `data-fontsize` attribute on `<html>`:

| Setting | Root size |
|---------|-----------|
| Small | 13 px |
| Medium | 15 px (default) |
| Large | 18 px |

All body and reading text uses `rem` or `em` units to scale with the root.

---

## 4. Layout

### Shell

```
┌──────── 240 px ────────┬──────────── flex-grow ──────────────┐
│        Sidebar          │             Main area               │
│                         │  ┌──── Topbar (60 px) ──────────┐  │
│  Brand (wordmark)        │  │ Hamburger | Wordmark | Crumb  │  │
│  Profile chip           │  │ Offline badge | Theme | Avatar │  │
│  Nav groups             │  └───────────────────────────────┘  │
│  ├─ TODAY               │                                     │
│  ├─ GROW IN THE WORD    │   Page content                      │
│  ├─ WORSHIP & PRAYER    │   (scrollable)                      │
│  └─ MY WALK             │                                     │
│                         │   Footer                            │
│  Sidebar bottom          │                                     │
│  (verse, edition)        │                                     │
└─────────────────────────┴─────────────────────────────────────┘
```

### Responsive breakpoints

| Breakpoint | Behaviour |
|-----------|-----------|
| > 900 px | Full two-column shell |
| ≤ 900 px | Sidebar hidden, accessible via hamburger; situations grid 2 col |
| ≤ 650 px | Single-column pages; content grid 2 col; compact spacing |
| ≥ 320 px | Minimum supported width |

### Page width constraint

Narrow pages (devotion, prayers, journal, bookmarks, settings) are constrained to `max-width: 680 px` and centred. Full-width pages (home, Bible, hymns, plans, academy) use the full main area.

---

## 5. Component patterns

### Panel / card

Surfaces use `border-radius: 16–18 px`, `background: var(--panel)`, `border: 1px solid var(--line)`, and `padding: 24–28 px`. No drop shadows on the dark theme (flattens to dark backgrounds). Light theme uses a subtle shadow.

### Primary button

```css
background: var(--gold);
color: #0d0f16;
border-radius: 10px;
padding: 11px 22px;
font-weight: 600;
font-size: 14px;
border: none;
```

### Secondary button

```css
background: var(--panel2);
color: var(--text);
border: 1px solid var(--line);
border-radius: 8px;
padding: 8px 16px;
font-size: 13px;
```

### Gold label (Scripture and blessing markers)

```css
font-size: 10px;
letter-spacing: 1.4px;
color: var(--gold);
font-weight: 700;
text-transform: uppercase;
```

### Scripture block

```css
background: var(--panel2);
border-left: 3px solid var(--gold);
padding: 14px 16px;
font-family: 'Playfair Display';
font-style: italic;
```

### Navigation item

Active state: gold left border + gold dot indicator + slightly elevated background.

### Situations grid

3-column grid desktop, 2-column at ≤ 900 px. Each card is a full-width button with title and chevron.

---

## 6. Iconography

**lucide-react** provides all icons at `strokeWidth: 1.8`, sized 15–21 px depending on context. Icons are never the sole label for an action — text accompanies every icon in navigation and actionable contexts.

Key icon assignments:

| Section / Action | Icon |
|-----------------|------|
| Home | `Home` |
| Daily devotion | `Sun` |
| Holy Bible | `BookOpen` |
| Reading plans | `CalendarDays` |
| Hymns | `Music2` |
| Prayer centre | `Heart` |
| Journal | `NotebookPen` |
| Bookmarks | `Bookmark` |
| Bible Academy | `Library` |
| Settings | `Settings` |
| Back | `ArrowLeft` |
| Save / check | `Check` |
| Delete / close | `X` |
| Scripture / shield | `ShieldCheck` |
| Guidance | `Sparkles` |

---

## 7. Motion and animation

| Element | Animation |
|---------|-----------|
| Splash screen | `splash-rise` (0.7 s cubic-bezier upward fade) → `splash-fade` out at 2.1 s |
| Tagline | `wordmark-in` (delayed 0.9 s) |
| Navigation | No transition currently — consider 150 ms ease for `.nav-item` hover |
| Page transitions | None currently — consider subtle fade (100–150 ms) between sections |

Animations are kept minimal. The design avoids auto-playing, distracting motion. Any future motion must respect `prefers-reduced-motion`.

---

## 8. Decorative illustration (home hero)

The home hero card includes a pure-CSS illustration:

```
.sun-disc     — amber radial gradient circle
.hill-back    — dark rounded arc
.hill-front   — slightly lighter arc in front
.cross-art    — "†" glyph, gold, Playfair Display, 2.8 rem
```

This replaces photographic imagery, keeping the bundle small and the look consistent across themes.

---

## 9. Logo usage rules

- **Do not modify, regenerate or redesign the logo.**
- Logo files: `Logo/My Daily Walk With God.png` (wordmark) and `Logo/Golden Cross and Open Bible Emblem.png` (emblem).
- In the app: use `logo-wordmark.png` for the sidebar brand and topbar; use `logo-emblem.png` for the welcome badge and favicon.
- Minimum clear space: 16 px on all sides.
- Do not place the logo on a background that reduces contrast below WCAG AA.

---

## 10. Accessibility requirements

| Requirement | Current status | Target |
|-------------|---------------|--------|
| Colour contrast (text on background) | ✅ Passes AA for body text | AAA for Scripture |
| Focus indicators | ⚠️ Browser default only | Visible gold outline |
| ARIA labels on icon buttons | ✅ Present | Complete |
| `lang` attribute updates on language switch | ⚠️ Fixed `en` | Update to `sw` dynamically |
| Screen reader heading hierarchy | ⚠️ Not audited | h1 → h2 → h3 per page |
| Minimum touch target size | ✅ Buttons ≥ 44 px tall | Maintained |
| Reduced motion support | 🔲 Not implemented | `@media (prefers-reduced-motion)` |

---

## 11. Brand credit

Every page footer displays:  
`Built by Ellines Tech` (links to https://tech.ellines.co.ke, `noopener noreferrer`)

The Settings page shows:  
`Foundation Edition · 2026`

No third-party brand or platform credit appears in the UI.

---

*See `05-IMPLEMENTATION-ROADMAP.md` for the phased build plan.*
