# Devotion data wiring, real progress panel, stub cleanup, and navigation fix

Two commits wire up the devotion data layer end-to-end: February devotions are imported and spread into `allDevotions`, `DevotionView` renders live content from `getDevotionByDay` with working Prev/Next navigation and a Mark Complete button, and `HomeView` replaces all hardcoded text with real values from `loadDevotionProgress()` and `getDayOfYear()`. Plans and Academy drop their placeholder tags. A second commit hardens the navigation by replacing the broken `day±1` boundary check with `getPrevDevotion`/`getNextDevotion` helpers that skip data gaps, and fixes a stale-progress bug in HomeView. Build and tests pass clean: 0 errors, 64/64 tests per commit messages.

**Watch for:** `mar.ts` was added and syntax-fixed in this commit but is **not imported** into `src/data/devotions/index.ts` — March devotions (day 60) are dead code at this point. *(confirmed)* The HomeView progress update fires only on mount, so a user who marks a devotion complete and returns to Home in the same session may see a stale count unless the component remounts. *(confirmed)*

**Verdict**: NEEDS_CHANGES

---

## High-level view

February devotions (days 32–59) are correctly imported and spread into `allDevotions`. March data was written and its syntax error fixed in the same commit, but `index.ts` was never updated to import `marDevotions`, leaving `mar.ts` as an unreachable dead file.

DevotionView now reads from `getDevotionByDay`, shows title, scripture, reflection, the first reflection question, and prayer text, with Prev/Next buttons driven by `getPrevDevotion`/`getNextDevotion` and a Mark Complete button that calls `markDevotionComplete`. The fallback screen for days with no content renders the same gap-aware navigation buttons. All eight requirements for DevotionView are met structurally.

HomeView's progress panel uses `loadDevotionProgress()` for completed count and `getDayOfYear(new Date())` for the day number, with a streak badge conditioned on `currentStreak > 0`. The `useState` initializer ensures a correct first render; the `useEffect` refresh on mount catches writes made in the same session. This covers the stale-progress case after a remount but not an in-session navigation return without remount — whether the app always remounts HomeView on tab switch determines whether a stale read is reachable in practice.

---

<details>
<summary>Issues (2)</summary>

1. **March devotions disconnected** — `src/data/devotions/mar.ts` was added and syntax-fixed in this commit but `src/data/devotions/index.ts` still imports only `janDevotions` and `febDevotions`. Day 60 is unreachable. Add `import { marDevotions } from './mar'` and spread it into `allDevotions`.

2. **HomeView progress stale on in-session tab return** — `useEffect(() => setProgress(loadDevotionProgress()), [])` fires only on mount. If the router keeps HomeView mounted across navigation (tab switch without unmount), marking a devotion complete in DevotionView and returning to Home will not update the count. Verify the app's mounting behavior; if HomeView stays mounted, the fix is a storage-event listener or lifting progress state to the app root.

</details>

---

<details>
<summary>Details</summary>

## March data gap

`mar.ts` exports `marDevotions` with one entry at day 60. The commit message describes fixing its syntax error (unclosed array bracket) so `tsc -b` stays clean. But `src/data/devotions/index.ts` reads:

```ts
import { janDevotions } from './jan';
import { febDevotions } from './feb';
export const allDevotions: DailyDevotion[] = [...janDevotions, ...febDevotions];
```

There is no import of `marDevotions` and no spread. The file compiles cleanly because nothing imports it — TypeScript only errors on files that are reachable from the entry graph. Day 60 returns `undefined` from every service function. The `getPrevDevotion`/`getNextDevotion` logic is correct and will serve March entries once they are connected, but right now nothing is connected.

## HomeView progress freshness

The fix moves `loadDevotionProgress()` from a plain render-time call to a `useState` initializer plus a `useEffect` on mount:

```tsx
const [progress, setProgress] = useState(() => loadDevotionProgress())
useEffect(() => { setProgress(loadDevotionProgress()) }, [])
```

This is correct when HomeView remounts on navigation. The concern is whether the app's router/tab-switch logic always unmounts HomeView when the user navigates to DevotionView and back. If HomeView stays mounted in the React tree while another view is active, the `useEffect` fires once on initial mount and never again, so the count will be stale after a Mark Complete action in the same session. DevotionView's own progress state updates correctly on its `handleMarkComplete`. The gap is entirely in the cross-component read path.

## Checklist

| Requirement | Status |
|---|---|
| 1. Feb devotions in index.ts | ✅ days 32–59 imported and spread |
| 2. DevotionView uses real data | ✅ title, scripture, reflection, question[0], prayer rendered |
| 2. Prev/Next navigation | ✅ gap-aware helpers, correct disable conditions |
| 2. Mark Complete button | ✅ calls markDevotionComplete, disables when complete |
| 2. Fallback for missing day | ✅ fallback screen with gap-aware navigation |
| 3. HomeView real progress | ✅ loadDevotionProgress, getDayOfYear, streak badge |
| 3. No hardcoded "01 / 365" | ✅ confirmed removed |
| 4. Plans stub cleaned | ✅ "Coming soon" badge |
| 5. Academy stub cleaned | ✅ "Coming soon" badge |
| 6. Bookmarks show verse number | ✅ bm.verse appended when present |
| 7. Protected views unchanged | ✅ confirmed across both commits |
| 8. Build and tests pass | ✅ 0 errors, 64/64 per commit messages |
| — | ⚠️ mar.ts added but not wired into index |
| — | ⚠️ HomeView progress may be stale on in-session tab return |

</details>

---

<details>
<summary>File map</summary>

| File | Change |
|---|---|
| `src/data/devotions/devotionService.ts` | Added `getPrevDevotion` and `getNextDevotion` gap-aware navigation helpers |
| `src/data/devotions/mar.ts` | New file: March devotion for day 60; syntax error fixed; **not yet imported** |
| `src/features/devotion/DevotionView.tsx` | Navigation buttons switched from `day±1` arithmetic to `getPrevDevotion`/`getNextDevotion`; both main and fallback screens updated |
| `src/features/home/HomeView.tsx` | Progress state moved to `useState` initializer + `useEffect` refresh on mount |

Full diff: `git diff HEAD~1..HEAD`

</details>
