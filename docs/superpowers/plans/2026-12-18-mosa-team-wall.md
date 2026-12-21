# Mosa team wall — plan

**Spec:** `docs/superpowers/specs/2026-12-18-mosa-team-wall-design.md`

**Goal:** TAM's portrait-wall team section on Mosa's Home and À propos, on the
new site and on Framer.

## Files

- Create `components/mosa/MosaTeamWall.tsx` (new site) — default export
  `MosaTeamWall({ lang: "fr" | "en", palette?: "blue" | "olive" })`. Holds the
  8 people, the wall CSS (prefix `mtw`, font inherited) and the count line.
  No imports beyond React, so the same file works in Framer.
- Modify `components/mosa/MosaHomeMotion.tsx` — section 8 becomes
  `mh-sec mh-dark` with `data-tone="dark"`, keeps `H2` + lead, renders
  `<MosaTeamWall lang={lang} />`; drop TEAM, `initials`, `tmLi` and the
  `.mh-t*` CSS.
- Modify `components/mosa/MosaAboutRk.tsx` — section 05 gets a dark ground,
  `SecHead` gains `inv`, renders `<MosaTeamWall lang={lang} />`; drop TEAM,
  `TeamGrid`, `initials`, `teamLabel` and the `.rka-filters/.rka-team/.rka-m`
  CSS.
- Framer: create `components/mosa/site/MosaTeamWall.tsx` (same file);
  `MosaHomeMotion.tsx` and `MosaAboutKinetic.tsx` import it
  (`./MosaTeamWall.tsx`) with `palette="olive"`, same section edits.
- mosacucinav1: mirror the Framer files only where the local copy matched
  Framer before the edit.

## Test (browser, written first)

On `/` and `/a-propos` (new site): exactly one `.mtw`; 8 panels; the open
panel is Hicham's; the count line reads "Direction · 1", "Conseil · 2",
"Coulisses · 2", "Digital · 3"; focusing panel 8 opens it; switching to EN
shows "Management · 1"; no sideways scroll at 1280 and 375; every portrait
loads. Run once before building (expect: no `.mtw`), then after.

## Checks

`npx tsc --noEmit -p .`, `node scripts/check-look.mjs`, `npx next build`;
Framer write diagnostics empty; Framer pages checked unpublished.
