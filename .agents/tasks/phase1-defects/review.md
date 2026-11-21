# Phase 1 defect fixes for My Daily Walk With God

Eleven defects were targeted in this branch. Nine are correctly implemented and verified by new tests. Two are incompletely fixed: the date standardization covers only HomeView but leaves DevotionView and JournalView still calling `todayUTC()`; and the completeness badge in PrayerDetail still renders hardcoded English strings even though the i18n keys were added. Kiswahili hymn corrections are applied where verifiable, with appropriate REVIEW comments where they are not.

**Watch for:**
- **confirmed** — DevotionView and JournalView still call `todayUTC()` instead of `todayLocal()`, violating defect #8's explicit "Home, Devotion, Daily Verse, and Journal" requirement.
- **confirmed** — PrayerDetail `statusBadge()` renders literal `"COMPLETE"`, `"PARTIAL"`, `"DRAFT"` strings; the three i18n keys added for defect #6 are dead code.

**Verdict**: NEEDS_CHANGES

---

## High-level view

The date fix is partial. `formatDateLocale` correctly drops `timeZone:'UTC'` and `todayLocal()` returns local midnight. HomeView is updated. DevotionView and JournalView are not — they still call `todayUTC()`, meaning the date shown in the devotion and journal header can still be one day off for users west of UTC in the evening.

Bible reader localization wires navigation, loading, and audio player strings through i18n keys in both locales. The commit message claims localized badge text for COMPLETE/PARTIAL/DRAFT, but `statusBadge()` in PrayerDetail still renders literal English strings; the keys exist in i18n.ts but are never read.

Blocking dialogs are replaced across all surfaces. The SettingsView inline confirmation ("This will restore N data items", "Confirm restore", "Cancel") is hardcoded English with no i18n wiring — a gap if Kiswahili users encounter it, though defect #6's stated scope is limited to the Bible reader.

BibleRef unification removes the conflicting `BibleRef`/`Hymn` interfaces from `situations.ts`, renames `bibleRefStrings` across all 20 `SITUATIONS` objects, and fixes nine `Psalm` → `Psalms` reference strings. `SituationDetail.tsx` was listed for deletion in a commit message but remains in the tree, correctly updated and unreachable from any app path.

---

<details>
<summary>Issues (3)</summary>

1. **Date fix incomplete — DevotionView and JournalView** — Both views still call `todayUTC()` instead of `todayLocal()`. Defect #8 explicitly listed Devotion and Journal as targets. Replace both `formatDateLocale(todayUTC(), lang)` calls with `formatDateLocale(todayLocal(), lang)`.

2. **Completeness badge not localized — PrayerDetail** — `statusBadge()` renders literal `"COMPLETE"`, `"PARTIAL"`, `"DRAFT"`. The keys `completenessComplete`, `completenesPartial`, `completenessDraft` added to i18n.ts for defect #6 are unused. Pass `t` into `statusBadge` and replace the three literal strings.

3. **SettingsView confirmation text not localized** — The inline import confirmation ("This will restore {N} data items. Existing data will be overwritten.", "Confirm restore", "Cancel") is hardcoded English. Add i18n keys or explicitly accept this as out of scope for defect #6.

</details>

<details>
<summary>Details</summary>

## Date standardization — DevotionView and JournalView skipped

Neither `DevotionView.tsx` nor `JournalView.tsx` appears in the changed file list. Both still import and call `todayUTC()`:

```ts
// DevotionView.tsx — UNCHANGED
import { formatDateLocale, todayUTC } from '../../utils/date'
const todayLabel = formatDateLocale(todayUTC(), lang)

// JournalView.tsx — UNCHANGED
import { formatDateLocale, todayUTC } from '../../utils/date'
const todayLabel = formatDateLocale(todayUTC(), lang)
```

For a user west of UTC after 8 PM local time, `todayUTC()` still returns yesterday's date in both views. The fix is a two-line change in each file.

## Completeness badge still hardcoded

The commit message states the badge text was replaced with `t.completenessComplete/completenesPartial/completenessDraft`. The final `PrayerDetail.tsx` on the branch contains:

```tsx
function statusBadge(status: PrayerTopic['completenessStatus']) {
  if (status === 'COMPLETE') {
    return <span ...>COMPLETE</span>
  }
  if (status === 'PARTIAL') {
    return <span ...>PARTIAL</span>
  }
  return <span ...>DRAFT</span>
}
```

There is no `t` parameter. A Kiswahili user sees English-only badge text regardless of selected language. The fix requires passing `t` into `statusBadge` and reading the three keys.

## SettingsView confirmation — not localized

The inline confirmation rendered when a backup file is loaded uses three hardcoded strings:

```tsx
<p>This will restore {pendingKeyCount} data items. Existing data will be overwritten.</p>
<button onClick={confirmImport}>Confirm restore</button>
<button onClick={cancelImport}>Cancel</button>
```

Defect #6's stated scope is "all nav/loading/error strings in the reader", which does not explicitly include Settings. This is flagged as a **possible** gap depending on how broadly defect #6 is interpreted.

</details>

---

<details>
<summary>File map</summary>

| File | Change |
|---|---|
| `src/App.tsx` | Initialize `saved` from `loadQuickSaves`; persist on `toggleSaved` |
| `src/components/bible/AudioPlayer.tsx` | Add `t` prop; replace 7 hardcoded strings; remove 7 `console.log` calls |
| `src/components/ui/Toast.tsx` | New non-blocking toast component (fixed-position, 3 s auto-dismiss) |
| `src/data/i18n.ts` | Add 23 new keys in both `en` and `sw` locales |
| `src/data/prayers/existingTopics.ts` | Kiswahili hymn corrections across 5 topics; 2 REVIEW comments |
| `src/data/situations.ts` | Remove conflicting `BibleRef`/`Hymn` interfaces; rename `bibleRefs` → `bibleRefStrings`; fix 9 `Psalm` → `Psalms` |
| `src/features/bible/BibleView.tsx` | Replace `alert` with Toast; localize nav/loading strings; pass `t` to AudioPlayer |
| `src/features/home/HomeView.tsx` | Switch from `todayUTC()` to `todayLocal()` |
| `src/features/prayers/PrayerDetail.tsx` | Add Toast for clipboard copy |
| `src/features/prayers/PrayerView.tsx` | Replace inline JSON.parse + alert with `loadPrayers`/`savePrayers` + inline message |
| `src/features/prayers/SituationDetail.tsx` | Update `bibleRefs` → `bibleRefStrings` |
| `src/features/settings/SettingsView.tsx` | Replace `alert`/`confirm` with inline confirmation row + Toast |
| `src/hooks/useLanguage.ts` | Add `useEffect` to set `document.documentElement.lang` on mount |
| `src/hooks/useTheme.ts` | Read localStorage/`prefers-color-scheme` on init; persist and apply `data-theme` |
| `src/storage/index.ts` | Add `loadPrayers`, `savePrayers`, `loadQuickSaves`, `saveQuickSaves` |
| `src/test/date.test.ts` | Add `todayLocal` midnight test and two leap-year cases |
| `src/test/lang.test.ts` | Add two `document.documentElement.lang` tests via `renderHook` |
| `src/test/situations.test.ts` | Update field name assertion to `bibleRefStrings` |
| `src/test/storage.test.ts` | New: 7 tests for corruption recovery and round-trips |
| `src/test/theme.test.ts` | New: 3 tests for init from matchMedia, persistence, and pre-set localStorage |
| `src/types/index.ts` | Add `SavedPrayer` interface |
| `src/utils/date.ts` | Remove `timeZone:'UTC'` from `formatDateLocale`; add `todayLocal()`; deprecate `todayUTC()` |

Full diff: `git -C /home/redmask/Projects/MY-DAILY-WALK-WITH-GOD/.worktrees/phase1-defects diff master...HEAD`

</details>
