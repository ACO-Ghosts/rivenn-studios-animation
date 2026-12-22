# The Bridge That Fell for a Song — animated example

[Watch the MP4](the-bridge-that-fell-for-a-song-animated-no-narration.mp4) · [Poster](poster.png) · [QA contact sheet](qa-contact-sheet.jpg) · [QA JSON](QA.json)

This is the finished reference example for the `cartoon-3d-short` skill: a **real animated** 67.5-second vertical short, rendered from the `BridgeShort` composition.

## Specs

| | |
|---|---|
| Runtime | 67.5 s (2025 frames at 30 fps) |
| Picture | 1080 × 1920, H.264, yuv420p |
| Audio | Original march score + SFX, no narration; AAC stereo 48 kHz |
| Loudness | −14.1 LUFS integrated |
| Captions | None — animation tells the story |
| Brand | White Rivenn R on shakos, flags, tower crests and banner crests |

## What to notice

- 2D Canvas-drawn characters stand in a 3D three.js world. They march, blink, laugh, whistle, react, sit in the river, swing, and cross the rebuilt bridge.
- Camera moves, cuts, rolls and impact kicks carry the storytelling.
- The bridge physically bounces, the stay chain snaps, the near end drops, and the splash/river scene follows.
- The post chain is live: world ink outlines, depth of field, bloom, tone mapping and day/golden grading.
- The Rivenn branding was placed in-world rather than pasted on afterwards: R badge on shakos, kid's cap pin, tower flags, tower crests and banner crests.

## Good to know

- This 1080p delivered example used reduced character sprite texture tiers to make the 26-minute class render practical on a 2GB-class integrated GPU. The crew's default final size is still the skill's 2K vertical `1440×2560`; its estimated render time is longer.
- Missing optional Kenney GLBs cause harmless 404 warnings and omit a few secondary props. This is expected template fallback.
- The example is for style and quality reference only. Do not copy its script, characters or shots into Rivenn's new videos.
- The earlier captioned stills slideshow is **not** this example and is not included. A video is always the real animation.
- For a frame-by-frame style reference extracted from this example, open `01_skill/cartoon-3d-short/references/` — 16 labeled screenshots, a contact sheet and `RIVENN_LOOK_REFERENCE.md`.

## QA

The final video checks passed: 2025 frames, 67.500 s, 1080×1920 at 30 fps, H.264 + AAC stereo 48 kHz, no black/freeze/silence spans ≥ the configured thresholds, −14.1 LUFS. See [QA.json](QA.json).
