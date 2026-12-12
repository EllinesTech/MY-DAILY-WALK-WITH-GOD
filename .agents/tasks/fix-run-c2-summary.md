# Run-C Step Summary

Commit: `4f0ab5a` on master

## Tasks completed

### 1. DevotionView — Kiswahili field rendering
- Added lang-aware field selection for `title`, `reflection`, `practicalApplication`, `prayer`, and `reflectionQuestions[0]`, matching the `PrayerDetail.tsx` toggle pattern.
- Surfaced `practicalApplication` / `practicalApplicationKiswahili` under a new `<h3>` using key `devotionApplication`.
- Surfaced `supportingScriptures` as a reference list under key `devotionSupportingScriptures`.
- Added `devotionApplication` and `devotionSupportingScriptures` to both `en` and `sw` i18n blocks.

### 2. HymnsView — localized category badges + verse label
- Detail view badge: replaced raw `selected.category` with lookup in `CATEGORY_KEYS` to yield the localized label string.
- List-row badge: same lookup for `h.category`.
- Verse label: replaced `verse.label` (the raw data string) with `` `${t.hymnVerseLabel ?? 'Verse'} ${i + 1}` ``.
- Added `hymnVerseLabel` key to both `en` (`'Verse'`) and `sw` (`'Ubeti'`) blocks.

### 3. PrayerHistoryView — category i18n
- Converted `PRAYER_CATEGORIES` from `string[]` to `{ value: string; labelKey: string }[]` covering all 20 category values (Thanksgiving → General).
- `emptyForm()` now references `PRAYER_CATEGORIES[0].value`.
- Select dropdown renders `t[c.labelKey] ?? c.value` for each option.
- Card badge renders `t[PRAYER_CATEGORIES.find(...)?.labelKey] ?? r.category`.
- Added 20 `prayCat*` keys to both `en` and `sw`. Two Kiswahili entries (`prayCatGratitude`, `prayCatMission`) have `// TODO: native review` comment lines per project convention.

### 4. BibleView — version group labels, dead ternary fix, localStorage guards
- Replaced `'Modern / Popular'` and `'Classic / Scholarly'` hardcoded strings with `t.modernVersions` / `t.classicVersions` (keys already existed).
- Fixed `defaultChapter` ternary: was `initialChapter ?? (initialBook ? last : last)` → now `initialBook ? (initialChapter ?? 1) : (lastRead?.chapter ?? 1)`.
- Wrapped chapter-note `localStorage.setItem` in try/catch; wrapped both version-choice `localStorage.setItem` calls in try/catch.

### 5. AppShell — scrim aria-label
- Replaced hardcoded `aria-label="Close navigation"` with `aria-label={t.closeMenu ?? 'Close navigation'}`. Key `closeMenu` already existed in both languages.

### 6. PrayerView — legacy English chips removed
- Removed `import { prayerTopics }` and the entire `topic-grid` div that rendered English chip buttons.
- Removed `export const prayerTopics` from `src/content.ts` (confirmed no other consumers).

### 7. SettingsView — Privacy and Help modals, Annual editions row removed
- Removed `import { devotion }` from `../../content` and the `CalendarDays` icon import.
- Removed the Annual editions row (which referenced `t.annualEditions` / `t.annualEditionsDesc`, keys absent from i18n.ts, which would break tsc).
- Privacy row now opens an inline modal showing `privacyBodyLocal`, `privacyBodyServer`, `privacyBodyExport` body text with a `dialogClose` close button.
- Help row now opens an inline modal showing `helpHowToBible`, `helpHowToDevotion`, `helpHowToPlans`, `helpHowToPrayers`, `helpHowToAcademy` entries with section-name headings and a `dialogClose` close button.

### 8. Header — offline badge gated on serviceWorker.ready
- Added `useEffect` that awaits `navigator.serviceWorker.ready` (guarded with `'serviceWorker' in navigator`) and sets `swReady` to `true`.
- Badge rendered with `display: swReady ? undefined : 'none'` so it is invisible on first paint until the SW is confirmed ready.

## Verification
- `npx tsc -b` → exit 0
- `npx vitest run` → 153/153 tests, 21 files
- `npm run build` → exit 0, `dist/sw.js` + `dist/workbox-*.js` present
