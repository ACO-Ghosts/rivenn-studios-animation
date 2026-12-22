# Rivenn Studios — animated short starter

This starter is copied from the `cartoon-3d-short` skill. It contains the real **BridgeShort** animation (three.js world + animated Canvas2D characters) and the no-narration `BridgeAnimated` wrapper with the original music/SFX bed.

## What is already here

- `src/videos/bridge/` — the bridge short's world, cast, cameras, ink/lens/bloom/grade chain and the Rivenn branding.
- `src/Animated.tsx` — `BridgeAnimated`: `BridgeShort` + `public/audio/bridge-full-nonarration.wav`.
- `public/audio/bridge-full-nonarration.wav` — the 67.5 s score, no voice.
- `scripts/render-animated-chunks.mjs` — resumable five-chunk renderer (used for the delivered 1080p short).
- `scripts/render-animated.mjs`, `scripts/bridge-stills.mjs`, `scripts/check-animated.mjs`, `scripts/make-animated-qa-sheet.py`.

## First commands

The skill setup script installs `node_modules` for you. After setup:

```powershell
npm run typecheck
npm run stills -- "out/test_" "55,205,700" 0.5
npm run render:chunks
npm run check
```

The full render takes roughly 18 minutes on a modest 2-core GPU laptop. For quick checks use stills or `FRAME_RANGE=400,459 node scripts/render-animated.mjs out/test-range.mp4`.

## Read next

In the skill folder:

- `SETUP.md` — first-time PC setup and troubleshooting.
- `AI_ANIMATION_ONBOARDING.md` — a plain-language guide for an animation crew who has not worked with an AI animation agent before.
- `PRODUCTION_PROTOCOL.md` — mandatory booking, requirements, digital sign-off, `MAIN.md`, version review and folder-link handoff.
- `SKILL.md` — the actual production pipeline and rules.

## Hard rule

A video request must be a **real render of the animated composition**. Never replace it with a captioned stills slideshow. Stills are for look checks and storyboards only.
