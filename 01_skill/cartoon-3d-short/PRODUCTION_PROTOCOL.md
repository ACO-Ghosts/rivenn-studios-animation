# Rivenn Studios — booking, requirements, sign-off and delivery protocol

This is the mandatory production flow **after successful setup**. It applies to every new video, every time — even when the workstation is already set up.

## The rule

**No animation work starts until the animator has confirmed the requirements and typed their name as the digital sign-off.**

The allowed order is:

1. Setup (only on a new PC) → Welcome to Rivenn Studios → success message.
2. **Intake:** topic → script → size → predicted time → audio-or-visuals answer → full requirements summary → confirmation + typed animator name.
3. Create the production folder, folders and `MAIN.md`.
4. Animate, render, review, fix, render again if needed.
5. Version 1 review in a player → final approval → folder link.

Do not combine, skip or reorder these steps. If the animator already gave some of the answers in one message, confirm them back instead of asking again; ask only for what is missing.

## Step A — Topic, script, size

Ask these in this order, one gate at a time:

1. **Topic** — “What is the video about? Give me the topic/story, and any facts or sources that must be right.”
2. **Script** — “Do you already have the final script? Paste it or upload it. If not, I can draft one for your approval.”
   - Do not start production from a topic alone. The script must be final and approved by the animator.
   - If you draft it, wait for explicit approval before going on.
3. **Size** — “What size should it be? Default for Rivenn is 1440 × 2560 vertical (2K) at 30 fps. I can use 1080 × 1920 for previews.”
   - Record width, height, fps and aspect ratio. Default final: 1440×2560, 30 fps. Default preview: 1080×1920, 30 fps.

## Step B — Predict (from the script)

Before asking about audio, calculate and state the likely production size:

- **Word count** of the final script (`W`).
- **Predicted spoken runtime** ≈ `W / 3.7` seconds plus a 0.5–1.5 s breath/hold allowance. If the animator gave a fixed duration, use that and check it is realistic for `W`.
- **Predicted frames** ≈ `round(duration × fps)`. Example: 65 s × 30 fps = 1950 frames.
- **Predicted render time** — give a range, not a guarantee. Base it on this machine's measured numbers or a short test:
  - Reference on this PC: the real 67.5 s bridge animation (2025 frames, 1080×1920, 30 fps, reduced sprite tiers, Intel HD 520) took **~17.6 min** for the final render and QA pass.
  - If the chosen size or scene complexity is higher, say so. 2K takes longer than 1080p. Review rounds and voice retiming add time.
  - Say clearly that it is an estimate and a short test render will confirm it.

Write the predicted runtime, frames and time into the requirements summary.

## Step C — The audio question

Ask exactly:

> **Did Rivenn give you the audio file, or did Rivenn say to make visuals?**

The answer changes the production requirements:

- **Audio supplied:** ask for the file. You will transcribe it with word-level timestamps (`words.json`), time cuts, camera, gestures and reactions to those words, and mix the voice over the music/SFX. Never claim sync to audio you have not heard and timed.
- **Visuals only:** make a real animated cut with no narration. State that there will be no voice track. Do not add captions or labels unless the animator explicitly asks. The story is carried by the animation and original music/SFX.
- If they say both (“visuals now, voice later”), record it as **visuals only for this version**, and note that a future version can be re-timed to a supplied voice.

## Step D — Full requirements summary + digital signature

Give one clearly formatted summary before asking for confirmation. It must include:

- Working title
- Final script status (included and approved)
- Predicted runtime, fps, resolution, total frames
- Audio mode: **audio supplied** or **visuals only**
- Sound: original music + SFX; voice mix only when audio is supplied
- Style and brand: 2D cartoon characters in the 3D world; white Rivenn R branding; no captions/labels unless explicitly changed
- Deliverables: real animated MP4, version reviews, final video and `MAIN.md` in the production folder, folder link at the end
- Predicted time (range) and that it is an estimate
- Anything still needed from the animator (audio file, logo/assets, references, etc.)
- What is not included (e.g. voice recording, licensed music, extra revision rounds beyond the agreed scope)

Then ask for confirmation in this exact form:

> **If everything above is correct, reply with:**
> **`CONFIRMED - <Your full name>`**
> **Your typed name is your digital sign-off as the animator for this production.**

Wait for it. If the animator replies only “yes/ok” without a name, ask for their full name again. Record the typed name, the local time and the UTC time. This is a workflow sign-off, not a cryptographic or legal e-signature.

## Step E — Create the production folder

Only **after** the signed confirmation, run from the skill folder:

```powershell
node scripts/new-production.mjs `
  --title "The Bridge That Fell for a Song" `
  --animator "Animator Full Name" `
  --audio-mode visuals `
  --width 1440 --height 2560 --fps 30 `
  --words 219 --duration 65 --predicted "20-35 min render + QA" `
  --script "C:\path\to\approved-script.md"
```

Add `--voice "C:\path\to\voice.wav"` when audio was supplied. Default root is `RivennStudios\` inside the current workspace; use `--root` to choose another place. The script slugifies the title, avoids overwriting an existing folder and copies the script/voice into the right subfolder.

Production folder layout:

```text
RivennStudios/<video-slug>/
  00_requirements/   signed requirements and source notes
  01_script/         SCRIPT.md + facts/sources
  02_voice/          voice file, transcript, words.json
  03_planning/       shot list, timing, camera/storyboard notes
  04_assets/         characters, props, world refs, brand assets
  05_project/        working Remotion/source project for this video
  06_audio/          music, SFX, stems, cues, final mix
  07_stills/         look-check stills before the render
  08_versions/       v1_*.mp4, v2_*.mp4 ... (never overwrite old versions)
  09_qa/             QA reports, contact sheets, check JSON
  MAIN.md            master log: requirements, timing, attempts, reviews, links
  FINAL_<slug>.mp4   final approved video in the production folder root
```

The `MAIN.md` is the source of truth for the job. It already contains the signed details, start time and empty attempt/review logs. Update it as you work — not at the end.

At creation, it records:

- Video title and slug
- Animator name as typed digital signature + sign-off time
- Production start time (local + UTC)
- Audio mode, script lock, size, fps, duration, predicted frames, predicted time
- Total production time field and attempt count (start at 0)
- Source file paths

## Step F — Production and attempts

Follow the main `SKILL.md` pipeline. Keep these production rules:

- Save every version under `08_versions/` as `v1_<slug>.mp4`, `v2_<slug>.mp4`, etc. Never overwrite v1.
- For every real render attempt, add a row to `MAIN.md`: attempt number, version, start time, end time, duration, frame count, result and what went wrong/right.
- Each QA cycle adds its report or contact sheet to `09_qa/`.
- A render is not a video until the animated `BridgeShort`-style render exists. Stills alone and captioned slideshows are drafts and must never be sent as the result.

## Step G — Version 1 review in a player

When the first real cut is exported:

1. Copy it to `08_versions/v1_<slug>.mp4`.
2. Update `MAIN.md` with the attempt, timing and version row.
3. **Open the MP4 in a video player** (default system player, VLC or an in-app preview) so it is ready in front of the animator. Do not only send a file path.
4. Tell the animator exactly:
   > **Version 1 done — please review. Tell me any issues to fix, or confirm it as final.**
5. Ask for any issues or final confirmation. Do not close the job yet.

If the animator wants changes:

- Record their notes in `MAIN.md`.
- Fix the clips and render as the next version.
- Open the new version in the player and ask for review again. Repeat until the animator confirms final.

## Step H — Final delivery and folder link

When the animator confirms the cut is final:

1. Copy the approved file to the production folder root as `FINAL_<slug>.mp4` (and place the poster/QA sheet in `09_qa/` or alongside it).
2. Set `MAIN.md` status to **APPROVED / DELIVERED**; fill the finished time and total time taken, final version number, all attempts and the approved folder link.
3. Make the production folder easy to share: a cloud/folder link if available, otherwise the absolute folder link plus a zip of the folder. Do not send only the raw MP4.
4. Send the animator/Rivenn the **folder link** and say it is final.

The final check before handing over the link:

- `MAIN.md` exists and has the signed name, start time, attempts, total time, approved version and final video path.
- `FINAL_<slug>.mp4` exists in the folder root.
- Requirements, script, versions, stills and QA are in their folders.
- The video plays from the folder and is the real animation.
- The link works and opens the folder (not just a local file path that nobody else can reach).

## What never to do

- Do not start animation before the animator's signed confirmation.
- Do not skip the topic/script/size/predicted-time/audio-question sequence.
- Do not guess what Rivenn wants: ask the audio-or-visuals question.
- Do not call “yes” a signature if no name was typed.
- Do not overwrite `v1`; keep every version and log attempts in `MAIN.md`.
- Do not deliver a stills slideshow, a raw draft without folder/MAIN.md, or an unapproved version as the final link.
