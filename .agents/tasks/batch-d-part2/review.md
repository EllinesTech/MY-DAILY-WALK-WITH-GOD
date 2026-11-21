# Batch D part 2 (pass 2): 20 prayer topics complete, Kiswahili hymn slips remain

The four group commits (aa8beaf, 35b1c47, 6f50a56, 3cc43c4) plus the follow-up fix commit d3d2981 deliver all 20 topics in `src/data/prayers/existingTopics.ts` at full depth: every structural check I ran passes — 20/20 topics marked COMPLETE with genuine content in every field, no stub markers, no duplicated prose across topics, shortPrayer is now an independent prayer (not a prefix of prayerEnglish) in all 20 topics, every extendedPrayer is exactly 6 paragraphs, every Kiswahili hymn is at least 8 lines, every English hymn predates 1928 with accurate author/year/source, all Scripture is KJV. The first-pass blockers (truncated shortPrayer, stub-depth Kiswahili hymns for topics 1–10, the "wacha Mungu"/"marudio" wording slips, and the dirty worktree) were all genuinely fixed in d3d2981 and f1f43d3. What remains is a residue of wrong or meaningless Kiswahili words inside the hymn lyrics, in the same class as the slips the native-level pass claimed to have eliminated — including "Uhirishe moyo wangu" ("hire out my heart") for "Tune my heart" and "Nilishe hadi sitamwagi zaidi" for "Feed me till I want no more".

**Verdict**: NEEDS_CHANGES

## High-level view

All four first-pass findings are verified fixed. shortPrayer is now an independent two-sentence prayer per topic, each ending in a proper close, and the prefix pattern is gone for all 20 (verified programmatically). The Kiswahili hymns for topics 1–10 were extended from one stanza to two, bringing every hymn in the file to 8 or more lines. The two named Kiswahili slips were corrected ("ushauri wa waumini waliokomaa", "mwishoni mwa safari yako"), and the dailyVerse feature files that were dangling in the worktree were committed separately (f1f43d3), leaving the tracked tree clean.

The hymn research still holds up completely: all 20 English hymns are genuinely public domain with accurate metadata, and the Great Is Thy Faithfulness → Praise to the Lord, the Almighty swap is properly documented in rightsMetadata. The Kiswahili hymns remain original 2025 compositions attributed to Ellines Tech, which is honest and avoids copyright exposure, though it means the Kiswahili side of each topic is not itself a pre-1928 text — a deliberate design choice the owner has implicitly accepted by now.

The one thing standing between this batch and approval is word-level Kiswahili: five hymns (travel, repentance, healing-sickness, financial-difficulties, work-business) contain words that are either meaningless in context or the wrong word entirely, so a native reader would hit gibberish lines inside otherwise fluent hymns.

<details>
<summary>Issues (2)</summary>

1. **Nonsense and mistranslated words in Kiswahili hymn lyrics** — travel: "Nilishe hadi sitamwagi zaidi" (×2, for "Feed me till I want no more") and "chemchemi ya mwanga" for "crystal fountain" (should be "chemchemi ya kioo"); repentance: "Uhirishe moyo wangu" ("hire out my heart") for "Tune my heart" and "Hapa nainua jabali langu la shukrani" ("I lift my crag") for "Here I raise my Ebenezer"; healing-sickness: "Nina upendeleo wa kwenda kwa Mungu kwa sala" ("upendeleo" = bias, not "privilege") and "Nitweke kila dhiki miguuni Mwako" (non-standard verb; should be "Nitupa kila dhiki miguuni Mwako"); financial-difficulties: "karibini hekalu Lake" (should be "karibuni"), "Nijiungeni nami" (should be "Njiungeni nami"), "Ninyi mlio sikia" (should be "Ninyi mlisikia" or "Enyi msikio"); work-business: "Chukua maisha yangu, yatengwe" dangles ("Consecrated, Lord, to Thee" should be e.g. "Chukua maisha yangu, niyakutolee"). Fix each line against the English source, then have a native speaker read the five affected hymns aloud.
2. **Kiswahili hymns are 2025 originals, not public-domain texts** — non-blocking, owner sign-off wanted: the "hymns pre-1928 only" requirement is met on the English side; the Kiswahili side is © 2025 Ellines Tech original renditions, honestly attributed in rightsMetadata. If the task meant pre-1928 Kiswahili hymns as well (e.g. traditional Swahili sacred songs), the current approach deviates; if original renditions are acceptable, nothing further is needed.

</details>

<details>
<summary>Details</summary>

### Verification of the first-pass fixes (confirmed)

I re-ran the structural checks against the current HEAD rather than trusting the commit messages. For all 20 topics: `prayerEnglish.startsWith(shortPrayer)` is false, and each shortPrayer reads as an independent prayer with a proper close ("...In Jesus' name, Amen") rather than a mid-prayer cut. `hymnKiswahili.lyrics` for the ten topics that were byte-identical to the stub base (thanksgiving through financial-difficulties) now carries two stanzas; line counts across the file run 8–14, none below 8. The guidance and travel explanations now read "ushauri wa waumini waliokomaa" and "mwishoni mwa safari yako". `git status` shows no modified tracked files — the in-flight dailyVerse feature (AppShell, DailyVerse, utils, bible.ts, styles.css, its tests) was committed as f1f43d3, so the batch's recorded build/test results (build exit 0, 33/33 tests) now rest on a clean, committed tree.

### Wrong or meaningless Kiswahili inside hymn lyrics (confirmed)

The d3d2981 fix commit lists nineteen specific Kiswahili corrections from a "native-level pass", but the pass missed words that a native reader would immediately flag as wrong:

- Travel hymn (lines around 1120): "Chakula cha mbinguni... Nilishe hadi sitamwagi zaidi" renders "Bread of heaven... Feed me till I want no more" with a form of "mwaga" (to spill/pour) that does not mean "want" in any reading — the line is meaningless. The same stanza's "Fungua sasa chemchemi ya mwanga" gives "crystal fountain" as "fountain of light" rather than "fountain of crystal" ("chemchemi ya kioo").
- Repentance hymn (around 986): "Uhirishe moyo wangu kuimba neema Yako" uses "hirisha" (to hire/rent out) for "Tune my heart" — the intended sense is "iriki/itunia/ihitilisha moyo wangu". "Hapa nainua jabali langu la shukrani" renders "Here I raise mine Ebenezer" as "here I lift my cliff" ("jabali" = crag); "Ebenezer" needs either a transliteration or "jiwe la msaidizi/kumbukumbu".
- Healing-sickness hymn (line 182): "Nina upendeleo wa kwenda kwa Mungu kwa sala" for "What a privilege to carry everything to God in prayer" — "upendeleo" means bias or favouritism; "ni fadhila kubwa" or "ni heshima" is wanted. "Nitweke kila dhiki miguuni Mwako" uses a non-standard verb; "Nitupa kila dhiki miguuni Mwako" is the correct form.
- Financial-difficulties hymn (line 651): "Ninyi mlio sikia, karibini hekalu Lake, Nijiungeni nami" — "karibini" should be "karibuni", "Nijiungeni nami" should be "Njiungeni nami" (the ji- reflexive makes "join myself"), and "mlio sikia" should be "mlisikia" or a relative form like "enyi msikio".
- Work-business hymn (line 718): "Chukua maisha yangu, yatengwe, / Kwa utukufu wako, Bwana" leaves "Consecrated, Lord, to Thee" dangling in "be set apart — for your glory" without tying to the addressee; "Chukua maisha yangu, niyakutolee Wewe" or "maisha yangu yatengwe kwako, Bwana" would read correctly.

Everything else in the Kiswahili corpus I read is fluent: the twenty explanations are idiomatic and theologically aligned with their English counterparts, the twenty prayerKiswahili texts are natural, and the second stanzas added to topics 1–10 (e.g. thanksgiving's "Siku zote nitakushukuru, / Katika neema na katika taabu") are well-formed. The affected lines are concentrated in hymn lyrics, which is where a line-by-line fidelity to the English source would have caught them.

### Hymn metadata and public-domain compliance (confirmed clean)

Re-verified at HEAD: every hymnEnglish year is pre-1928 (range 1529–1883), the lyrics are the genuine stanzas of the named hymns, and the source strings match the historical record — Rinkart c. 1636 with Winkworth's 1863 Chorale Book for England translation, Heber 1827, Scriven 1855 (pub. 1865), Luther 1529/Hedge 1853, Wesley 1739, Duffield 1858, Fawcett 1782, Gurney 1883, Warner 1860 (Bradbury chorus 1862), Neander 1680/Winkworth 1863, Havergal 1874, Lyte 1847, Schlegel 1752/Borthwick 1855, Toplady 1776, Robinson 1757, Newman 1833, Williams 1745 (Peter Williams trans. 1771), Spafford 1873/pub. 1876, Elliott 1835, Gilmore 1862. The Great Is Thy Faithfulness substitution is recorded in both the group-2 commit message and financial-difficulties' rightsMetadata notes. All 40 Scripture references are labeled KJV and the texts I spot-checked (Ps 100:4, John 4:24, James 5:15, Ps 91:11, Prov 18:10, Eph 6:12–13, Josh 24:15, Eph 5:25, Ps 127:3, Phil 4:19, Col 3:23, Ps 34:18, Isa 41:10, 1 John 1:9, Prov 3:5–6, Ps 121:8, Deut 31:8, Phil 4:6–7, John 3:16, 1 Cor 10:13) are accurate KJV wording, including the two combined-verse entries.

### Original Kiswahili hymns and the pre-1928 rule (informational)

The task's "hymns pre-1928 only" constraint is satisfied where it bites hardest — the English hymns, all of which are public domain by a wide margin. The Kiswahili hymns are new compositions, © 2025 Ellines Tech, attributed in the author, source, and rightsMetadata.notes fields with no false historical claims. This is the right call versus fabricating pre-1928 Kiswahili provenance or lifting translations from copyrighted Swahili hymnals, but it is a deviation from a literal reading of the requirement, so it is recorded here for the owner rather than as an action item.

### Not tested

No new gaps beyond the wording issues above. The prior passes already established there is no unit test coverage over the topics data itself (the 33-test suite covers the dailyVerse feature); the verification of this batch is the programmatic field checks plus reading, both of which I performed at HEAD.

### File map

<details>
<summary>Files</summary>

- `src/data/prayers/existingTopics.ts` — group commits 1–4 plus d3d2981: all 20 topics at COMPLETE with full Kiswahili/English content, extended prayers, verified hymn metadata, corrected rights notes.
- `src/components/DailyVerse.tsx`, `src/utils/dailyVerse.ts`, `src/AppShell.tsx`, `src/bible data/bible.ts`, `src/styles.css`, `src/test/dailyVerse*.test.ts(x)` — the formerly dangling dailyVerse feature, committed as f1f43d3 to clean the worktree (not part of the topics work; not reviewed here beyond the hygiene point).
- Full diff of the batch: `git diff 12b5015..d3d2981 -- src/data/prayers/existingTopics.ts`.

</details>
</details>
