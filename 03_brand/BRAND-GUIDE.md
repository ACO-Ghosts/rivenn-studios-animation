# Rivenn brand guide — the white Rift R

## The idea

The **Rift R** is a cut-shoulder capital R whose counter is a play triangle:

- the sliced shoulder is the “riven” edge;
- the triangle is the story-in-motion cue;
- the mark is built from vector geometry, not a font.

The wordmark **RIVENN** is Space Grotesk Bold, converted to outlines.

## Palette

| Name | Hex | Use |
|---|---|---|
| Rivenn Ink | `#0B1324` | Primary dark background, ink variants |
| White | `#FFFFFF` | **Primary mark color** |
| Ember | `#FF6A3D` | Optional small accent — never recolor the R with it |

## Files

### Logos

| File | What it is |
|---|---|
| [rivenn-logo-sheet.png](logos/rivenn-logo-sheet.png) | Overview: icon, lockup, avatar, palette |
| [rivenn-r-white-2048.png](logos/rivenn-r-white-2048.png) | White R only, transparent 2048×2048 PNG |
| [rivenn-r-white-1024.png](logos/rivenn-r-white-1024.png) | White R only, transparent 1024×1024 PNG |
| [rivenn-r-white.svg](logos/rivenn-r-white.svg) | White R vector, transparent |
| [rivenn-r-ink.svg](logos/rivenn-r-ink.svg) | Ink R for light backgrounds |
| [rivenn-avatar-1024.png](logos/rivenn-avatar-1024.png) | White R on ink rounded-square tile |
| [rivenn-avatar.svg](logos/rivenn-avatar.svg) | Avatar vector |
| [rivenn-logo-horizontal-white-2480.png](logos/rivenn-logo-horizontal-white-2480.png) | R + RIVENN lockup, white on transparent |
| [rivenn-logo-horizontal-dark-2480.png](logos/rivenn-logo-horizontal-dark-2480.png) | Lockup on Rivenn Ink |
| [rivenn-logo-horizontal-white.svg](logos/rivenn-logo-horizontal-white.svg) | Lockup vector, white |
| [rivenn-logo-horizontal-ink.svg](logos/rivenn-logo-horizontal-ink.svg) | Lockup vector, ink |

### In-world use

![Rivenn in the world](in-world/rivenn-in-world-details.png)

![Rivenn branded bridge stills](in-world/rivenn-bridge-contact-sheet.png)

- **Shakos:** white R replaces the old regimental badge on front-facing soldiers' hats.
- **Kid's cap:** small white R pin (front and profile).
- **Tower flags:** ink flag with white R + small RIVENN lockup.
- **Tower crests:** circular ink medallion with bone ring, ember pinstripe and white R, on both faces of both lintels.
- **Banners:** flat R crest plane just clear of the folded cloth so the mark stays legible.

The in-world helpers live in the starter at `01_skill/cartoon-3d-short/starter/src/videos/bridge/brand.ts` (`drawRivennR`, `drawRivennWordmark`) and are used by `toon.ts`, `build.ts` and `world.ts`.

### Full pack

[Rivenn-logo-pack-full.zip](Rivenn-logo-pack-full.zip) contains the full brand pack: logo assets, brand sheet, build scripts, generated source and font/working files. The animation starter already includes the generated `brand.ts`, so the crew does not need to rebuild the mark to animate.

## Usage rules

- The R is **white** in the primary setting. On a light background, use the ink variant.
- Keep its cut shoulder and triangular counter intact. Do not stretch, round, recolor or re-draw it by hand.
- Give it clear space. At small sizes use the R alone; pair it with the full RIVENN wordmark in the horizontal lockup.
- Ember is a small accent (rules, dots, pinstripes), not the mark's fill.
- To change the logo in the bridge/starter project, edit the generator in the full pack and run its build script so `brand.ts` is regenerated. Never create a second hand-drawn version.
