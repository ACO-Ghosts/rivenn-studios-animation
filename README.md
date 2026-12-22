# Rivenn Studios — Animation Crew Handoff

This repository is the Rivenn animation crew's complete handoff: the **cartoon-3d-short** skill, a real animated example, the Rivenn brand pack, and the booking/narration templates.

**Start with [START-HERE.md](START-HERE.md).**

## Quick start

1. Copy `01_skill/cartoon-3d-short/` to the AI app's skills folder (Claude on Windows: `%USERPROFILE%\.claude\skills\cartoon-3d-short`; DSH: link the same folder at `%USERPROFILE%\.dsh\skills\cartoon-3d-short`).
2. Open a new chat and say: **“Use the cartoon-3d-short skill. This is my first time on this PC, so set up my animation workstation first.”**
3. Wait for **Welcome to Rivenn Studios → SETUP COMPLETE - WELCOME TO RIVENN STUDIOS**.
4. Watch the real animated example in `02_example/`.
5. Read `SETUP.md`, `AI_ANIMATION_ONBOARDING.md` and `PRODUCTION_PROTOCOL.md` inside the skill before the first booking.

## What is inside

- `01_skill/cartoon-3d-short/` — installable skill, starter project, setup script, onboarding, production protocol, templates and a **Rivenn reference-frame pack** made from our own example.
- `02_example/` — the finished **The Bridge That Fell for a Song** animated example (67.5 s, 1080×1920, 30 fps, no narration), poster, QA sheet and QA JSON.
- `03_brand/` — the white Rivenn Rift R logo files, avatars, lockups, in-world placement sheets and the full logo-pack zip.
- `04_from_rivenn/` — the job-brief template, narration handoff guide and a message to send the crew.

## Large files

- The example MP4 (`02_example/the-bridge-that-fell-for-a-song-animated-no-narration.mp4`, 121 MB) is tracked with **Git LFS**. If you clone without Git LFS, run `git lfs install` then `git lfs pull`. Direct download: [example MP4](https://media.githubusercontent.com/media/ACO-Ghosts/rivenn-studios-animation/main/02_example/the-bridge-that-fell-for-a-song-animated-no-narration.mp4).
- The crew handoff ZIP is on the **[latest Release](https://github.com/ACO-Ghosts/rivenn-studios-animation/releases/latest)** — it contains the skill, docs, brand pack and templates. It does **not** duplicate the 121 MB MP4; get that with the link above or `git lfs pull`.

## Reference frames

`01_skill/cartoon-3d-short/references/` now contains a **Rivenn look reference pack** taken from our own animated example: 16 labeled 1080×1920 screenshots, a contact sheet and `RIVENN_LOOK_REFERENCE.md` with shot-by-shot notes. Use these with the look values in `SKILL.md`.

The upstream skill's original third-party reference-channel study material is still intentionally **not included in this repository**; never upload it here. The Rivenn frames in this repo are from our own video and are safe to use for style guidance.

## Ownership and license

- The upstream `cartoon-3d-short` skill code and documentation are MIT licensed; see `01_skill/cartoon-3d-short/LICENSE`.
- Rivenn's branding, example video, custom docs and production templates are internal Rivenn Studios materials. Keep them inside the team unless Rivenn approves wider sharing.

## The crew flow in one line

Setup → topic → final script → size → predicted runtime / frames / render time → audio-or-visuals question → requirements summary → **`CONFIRMED - <animator name>`** → production folder + `MAIN.md` → real animated render → player review of **Version 1** → fixes/approval → folder link to Rivenn.
