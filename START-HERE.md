# Rivenn Studios — Animation Crew Handoff

This folder contains everything the animation crew needs to install the skill, study the finished example, understand the brand, and start their first real production. Send this **whole folder** (or its zip) to the team.

## What is inside

| Folder | What it is |
|---|---|
| `01_skill/cartoon-3d-short/` | The installable **cartoon-3d-short** skill: SKILL.md, setup script, starter project, production protocol, onboarding guide, templates and **Rivenn reference frames from our own example**. |
| `02_example/` | The finished **The Bridge That Fell for a Song** example: animated MP4, poster, QA contact sheet and example notes |
| `03_brand/` | Rivenn logo files, the white Rift R mark, avatar/lockups, in-world placement sheets and the full logo-pack zip |
| `04_from_rivenn/` | A job-brief template, a narration handoff guide and a message you can copy to the crew |

> **Reference pack:** `01_skill/cartoon-3d-short/references/` contains 16 labeled screenshots from our own animated example, a contact sheet and `RIVENN_LOOK_REFERENCE.md`. The upstream third-party study media is not included.

## 1. Install the skill and set up each PC

1. Copy `01_skill/cartoon-3d-short` to the AI app's skills folder.
   - Claude on Windows: `%USERPROFILE%\.claude\skills\cartoon-3d-short`
   - DeepSeek Harness: link the same folder at `%USERPROFILE%\.dsh\skills\cartoon-3d-short` (see `SETUP.md`).
2. Open a new chat and say:
   > **Use the cartoon-3d-short skill. This is my first time on this PC, so set up my animation workstation first.**
3. The AI should show:
   - **Welcome to Rivenn Studios. Setting up your animation workstation...**
   - the tool checks / starter copy / dependency install / TypeScript check
   - **SETUP COMPLETE - WELCOME TO RIVENN STUDIOS**
4. Only after that success message is the workstation ready. Setup is done once per PC; later jobs skip setup and go straight to booking.

The full setup guide is [01_skill/cartoon-3d-short/SETUP.md](01_skill/cartoon-3d-short/SETUP.md).

## 2. Read these before starting a job

- [01_skill/cartoon-3d-short/SETUP.md](01_skill/cartoon-3d-short/SETUP.md) — prerequisites, first-run setup, troubleshooting.
- [01_skill/cartoon-3d-short/AI_ANIMATION_ONBOARDING.md](01_skill/cartoon-3d-short/AI_ANIMATION_ONBOARDING.md) — how an AI animation agent works, voice timing, review gates, notes and glossary.
- [01_skill/cartoon-3d-short/PRODUCTION_PROTOCOL.md](01_skill/cartoon-3d-short/PRODUCTION_PROTOCOL.md) — **mandatory** booking, digital sign-off, folder layout, `MAIN.md` and version review.
- [01_skill/cartoon-3d-short/SKILL.md](01_skill/cartoon-3d-short/SKILL.md) — the actual production pipeline.

## 3. Study the finished example

Watch [02_example/the-bridge-that-fell-for-a-song-animated-no-narration.mp4](02_example/the-bridge-that-fell-for-a-song-animated-no-narration.mp4).

- **67.5 s · 1080 × 1920 · 30 fps · 2025 frames · no narration · no captions**
- Actual animated `BridgeShort` render: animated 2D characters, three.js world, camera moves, bridge physics, ink/lens/bloom/grade and original music/SFX.
- The example is the quality target. It is **not** a job brief; do not reuse its story or characters for Rivenn's new videos.
- Read [02_example/ABOUT-THE-EXAMPLE.md](02_example/ABOUT-THE-EXAMPLE.md) for details.

## 4. What happens when Rivenn sends a job

Even if setup is already complete, the AI must **not** start animating. It runs this fixed booking flow:

1. Ask **topic**.
2. Ask for the **final script** (or draft it and get Rivenn's approval).
3. Ask **size** (default final: 1440×2560 vertical, 30 fps; preview: 1080×1920).
4. Predict from the script: runtime, frames, and an estimated render/QA time range.
5. Ask: **“Did Rivenn give you the audio file, or did Rivenn say to make visuals?”**
6. Send the full requirements summary and ask the animator to reply:
   **`CONFIRMED - <Your full name>`**
   The typed name is the digital sign-off for that production.
7. Only then create `RivennStudios/<video-slug>/` with ten working folders and `MAIN.md`.
8. Save every render as `08_versions/v1_<slug>.mp4`, `v2_<slug>.mp4`…; update `MAIN.md` with start/end times, duration, attempts and notes.
9. Open v1 in a player and say **“Version 1 done — please review. Tell me any issues to fix, or confirm it as final.”**
10. After explicit final approval, copy the approved cut to `FINAL_<slug>.mp4`, finish `MAIN.md`, and send Rivenn the **production folder link** (or zip).

**Rivenn narrates.** Rivenn sends the locked script and a clean voice recording. The team transcribes it with word-level timestamps (`words.json`), times the animation to the words, mixes the voice over music/SFX, and renders. No narration means visuals only — never a captioned stills slideshow.

## 5. Brand basics

The Rivenn mark is the white **Rift R**: a cut shoulder (the riven edge) with a play-triangle counter. Primary palette: Rivenn Ink `#0B1324`, White `#FFFFFF`, optional Ember `#FF6A3D`.

See [03_brand/BRAND-GUIDE.md](03_brand/BRAND-GUIDE.md), the logo sheet [03_brand/logos/rivenn-logo-sheet.png](03_brand/logos/rivenn-logo-sheet.png), and the in-world placement sheet [03_brand/in-world/rivenn-in-world-details.png](03_brand/in-world/rivenn-in-world-details.png).

## 6. Hard rules

- A video is a **real render of the animated composition** — never a captioned stills slideshow, even with music/SFX.
- Nothing is animated before the signed confirmation.
- Do not overwrite an old version; keep v1, v2 … in `08_versions`.
- No captions or labels unless Rivenn explicitly changes that rule.
- The crew's operator signs `CONFIRMED - <name>` as the animator; Rivenn gives the story, narration, approvals and final sign-off.
- The Rivenn reference frames in `references/frames/` come from our own example and are safe to study. The upstream third-party study media is not included; never upload it here.
- Never share a raw unapproved MP4 as the final delivery; share the approved production folder link or zip.

## 7. Copy-paste message for the crew

> Hi team — this repo is your Rivenn Studios animation handoff. Start with `START-HERE.md`. Install the skill in `01_skill/cartoon-3d-short` using `SETUP.md`, then open a new chat and ask the AI to set up your animation workstation. Wait for **Welcome to Rivenn Studios → SETUP COMPLETE**. Watch the real animated example in `02_example` — that's the quality bar, not a slideshow. For style checks, use the 16 Rivenn reference frames and look notes in `01_skill/cartoon-3d-short/references/`. Read `AI_ANIMATION_ONBOARDING.md` and `PRODUCTION_PROTOCOL.md` before your first booking. I'll send the script and my raw narration file when the first job is ready.
