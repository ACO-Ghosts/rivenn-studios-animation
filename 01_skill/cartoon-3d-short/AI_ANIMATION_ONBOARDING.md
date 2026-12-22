# Rivenn Studios — AI animation onboarding for the crew

You are an animation crew. This guide explains how to work with the AI agent on this skill, especially if you have never made an animation with an AI coding agent before.

## 1. What the AI is actually doing

The AI is **not** a text-to-video generator. It is a technical animator/developer working with your existing tools:

- **three.js** builds the town, bridge, river and lighting.
- **Canvas2D** draws the 2D characters as flat cards (bean heads, stick limbs, expressions, outfits).
- **Remotion** renders the frames at a fixed time.
- **Python** synthesizes the original score/SFX and builds checks.
- **ffmpeg** encodes, joins and checks the video.

The AI writes and edits that code, checks stills, times the action to your voice, runs the renderer and fixes what QA finds. Every frame is reproducible code — not a random video model.

This means:

- You can change one shot, one line or one prop without regenerating the whole film.
- You can ask for a still at an exact frame before paying for a full render.
- A render is a local, sometimes slow, computer job. Plan around it.
- The AI needs precise notes and approvals; it cannot read your mind.

## 2. Who does what

| Role | Responsibility |
|---|---|
| **You — director / crew** | Pick the story, approve facts, script, voice performance, character choices, shot feel and final cut |
| **AI agent** | Turns the approved plan into code, builds the world/characters/camera, syncs the voice, renders stills and video, runs QA |
| **Your workstation** | Renders the frames locally. A modest 2-core GPU laptop renders the 67.5 s bridge short in roughly 20–30 minutes; plan for this |

You do not need to write code. You do need to say what “good” looks like, and you need to review before the AI commits to a full render.

## 3. First-time checklist

1. Run the first-time setup in [SETUP.md](SETUP.md) and wait for `SETUP COMPLETE - WELCOME TO RIVENN STUDIOS`.
2. Open the starter project (default `%USERPROFILE%\RivennStudios\Starter`); read its `README.md`.
3. Skim `SKILL.md` — especially the pipeline and the “Local Rivenn addendum” at the bottom.
4. Look at `starter/` and the final bridge example outputs; understand that the real short is animated, not a slideshow.
5. Read `references/` for style understanding only. **Never upload, publish or send the reference videos/frames to anyone.** They are private study material, not assets to reuse.

## 4. How the AI animates from your voice

This is the normal order:

1. **Final script** — you approve the words.
2. **Your voice file** — `voice.wav` or `.mp3`.
3. **Transcription with word timestamps** — the AI makes a `words.json`: when each word starts and ends, not just a plain transcript.
4. **Timing pass** — the AI puts the shot cuts, camera moves, expressions, gestures, bridge bounce, snap, drop, swing and rule-sign hits on those word timings. Reactions normally land 0–3 frames before the word.
5. **Sound and mix** — voice on top, music tucked under it, SFX on the hits; then master and check loudness.
6. **Render and QA** — stills first, then the real animated render, then checks for black frames, freezes, silence gaps and timing.

This style is **voice-over narration**, not character lip-sync. The narrator tells the story; the characters act to the narration timing.

### Two ways to use a voice

- **Match the current cut:** read the script in the existing 67.5 s timing (or send a voice recorded to the video). The AI transcribes/aligns it, checks the word timing, remuxes the voice and fixes any drift.
- **Your own pacing:** record naturally. The AI transcribes, retimes the shots and animations to your timing and re-renders. The duration may change.

Either way, **plain audio is not enough** — the word-level timing is what drives the animation.

## 5. What to give the AI for a new short

Give a clear brief:

- **Story/topic** and why it is visual.
- **Three or four verified facts**, with sources.
- **The final script** (or ask the AI to draft it for your approval).
- **Voice file** (or say you want to record after seeing the first animation test).
- **Length and format**, e.g. 55–70 s vertical, 2K final export.
- **Visual direction** — references, mood, colours, anything to avoid.
- **Any brand constraints** — the Rivenn R is white; do not redesign it without asking.
- **Deadline and priority**.

### Good first messages

> Read SETUP.md, run the first-time setup, then show me three stills from the bridge starter.

> Here is my approved script and my recorded voice file. Transcribe it with word timestamps, retime the bridge animation to my read and show me a 12-second test before rendering the full short.

> Keep the camera move from shot 7, but make the chains read more clearly at the snap. Show me stills at frames 930 and 1000 before rendering.

### Messages that cause trouble

> “Make a viral video about this.” — too vague to direct.

> “Just turn these images into a video with music.” — that is a slideshow, not the skill's animation.

> “Render the final 2K now” before the script, voice and shot timing are approved — expensive and likely to be wasted.

## 5b. Booking, predicted time and the digital sign-off

After setup succeeds — and every time you start a new video — the AI does **not** begin animating yet. It books the job with you in this fixed order:

1. **Topic:** what is the story?
2. **Script:** do you have the final script, or should the AI draft one for approval?
3. **Size:** resolution, aspect ratio and fps. Default final is 1440×2560 vertical at 30 fps; previews can be 1080×1920.
4. **Prediction from the script:** the AI counts the words, estimates runtime at ~3.7 words/s (plus a short hold allowance), calculates frames, and gives an estimated render/QA time range. This is an estimate; a short test can refine it.
5. **Audio or visuals:** the AI asks, *“Did Rivenn give you the audio file, or did Rivenn say to make visuals?”* Your answer switches between voice-timed animation and a no-narration cut.
6. **Full requirements summary:** title, script lock, runtime, frames, size, fps, audio mode, sound/style/brand, deliverables, predicted time and anything still missing.
7. **Digital sign-off:** to proceed, you reply with:
   > **`CONFIRMED - <Your full name>`**
   The typed name is recorded as your sign-off as the animator for that production. A bare “yes” is not enough — the AI will ask for your name.

Only **after** that signed confirmation does the AI create the production folder.

### The production folder and MAIN.md

The folder is created under `RivennStudios/<video-slug>/` (or the root you agreed) and contains separate folders:

`00_requirements/`, `01_script/`, `02_voice/`, `03_planning/`, `04_assets/`, `05_project/`, `06_audio/`, `07_stills/`, `08_versions/`, `09_qa/`.

The root has `MAIN.md`, the master record. It holds your signed name, start time, predicted details, requirements snapshot, **time taken**, every render attempt, every version and its review status, and the final link. Ask to see `MAIN.md` any time.

Every render is kept as `v1_<slug>.mp4`, `v2_<slug>.mp4` … in `08_versions/`. An older version is never overwritten.

### Version 1 review in a player

When the first cut is ready, the AI opens it in a video player and tells you:

> **Version 1 done — please review. Tell me any issues to fix, or confirm it as final.**

You can list fixes or confirm. If there are fixes, the AI makes version 2, opens that too, and asks again. When you approve it, the AI copies the approved file to `FINAL_<slug>.mp4` in the production folder root, fills in total time/attempts in `MAIN.md`, and gives you the **folder link** (or zip) to share with Rivenn. It should not stop at sending a raw MP4.

## 6. The production gates (approve here, not at the end)

| Gate | The AI should show you | You approve |
|---|---|---|
| **0. Setup** | Welcome → setting up → success message | Only after SETUP COMPLETE |
| **1. Booking + sign-off** | Topic → script → size → predicted time → audio-or-visuals → requirements summary | Reply `CONFIRMED - <full name>` |
| **2. Facts + script** | Sources, script, facts, analogies | Wording and truth |
| **3. Voice + timings** | Voice file, `words.json`, approximate duration | Performance and timing |
| **4. Shot plan** | Shot list / story beats / camera intent in `story.ts` | Story rhythm |
| **5. Stills** | 3–8 stills from key moments | Look, faces, readability, brand |
| **6. Sound** | Cue sheet, stems, loudness report | Mix feel |
| **7. Version review** | v1 in a player + `MAIN.md` log | Issues to fix, or confirm final |
| **8. Final delivery** | Approved folder + `FINAL_<slug>.mp4` + folder link | Share with Rivenn |

Gate 1 happens every time, even when setup was completed months ago. Do not skip gate 5. Fixing a still costs seconds; fixing a rendered shot can cost many minutes.

## 7. How to give useful animation notes

Be concrete. Tie notes to a frame or time and a visible result:

- **Useful:** “Frame 700: the R on the shako is too small — make it 25% larger without changing the hat shape.”
- **Useful:** “At 00:31 the voice says ‘Luckily’; the shot change happens 4 frames late. Pull it forward.”
- **Useful:** “The right side of the bridge end is cut off at the drop; adjust the camera so the whole falling span stays in frame.”
- **Less useful:** “Make it pop more.”

For each note, say whether it is a **must fix** or a **nice to have**.

## 8. Review checklist for stills and video

- Is the face readable? Does the expression match the beat?
- Does any banner, prop, chain or foreground object cover a face or make the action unclear?
- Is the brand mark white and undistorted? Is it in a sensible place?
- Does the camera show the thing the narration is talking about?
- Does every reaction land just before its word?
- Are the sound hits on the action (step, chain, bolt, drop, hammer)?
- Are captions/labels absent unless specifically requested?
- Is it a real animated clip, not a stills montage?
- Do QA checks pass: duration, frame count, audio present, no black/freeze/silence, loudness?

## 9. Glossary

| Term | Plain meaning |
|---|---|
| **Frame** | One picture. At 30 fps, 30 frames = 1 second. |
| **fps** | Frames per second. This style uses 30 fps. |
| **Composition** | A named render setup (size, fps, length, component), e.g. `BridgeShort` or `BridgeAnimated`. |
| **Remotion** | The framework that renders the React/three.js scene into video frames. |
| **three.js / WebGL** | Draws the 3D world, lights, camera and post effects. |
| **Canvas2D card / billboard** | A flat 2D drawing placed upright in the 3D world so it always faces the camera. |
| **Rig / pose** | The code-controlled body, face, outfit and motion of a character. |
| **Keyframe** | A saved camera or motion value at a specific frame. |
| **`story.ts`** | Timeline file: shot starts, camera keys, bridge physics, depth of field, foreground props. |
| **`words.json`** | Voice timing file: every spoken word with start/end times. |
| **Ink pass** | Post-process that draws black outlines on the 3D world. |
| **DOF** | Depth of field — background blur. |
| **Bloom** | Soft glow from very bright parts. |
| **Grade** | Colour treatment for the day or golden-hour look. |
| **QA** | Checks for black frames, freezes, silence gaps, frame count, loudness and visual mistakes. |
| **Chunked render** | Rendering the film in pieces, then joining them so a slow PC can finish and resume. |
| **Starter** | The ready-to-run example project copied by setup. |
| **`MAIN.md`** | Master job file: signed name, start time, predicted time, attempts, total time, versions and share link. |
| **Digital sign-off** | Typed animator name in `CONFIRMED - <Full Name>`, recorded with a timestamp in `MAIN.md`; a workflow record, not a legal e-signature. |
| **Version 1 review** | First real render opened in a player for the animator to request fixes or approve. |

## 10. File map

| Path | What it is |
|---|---|
| `SKILL.md` | The full pipeline, rules, look values and the Rivenn addendum |
| `SETUP.md` | This workstation setup guide |
| `PRODUCTION_PROTOCOL.md` | Full booking, sign-off, folder, MAIN.md and version-review procedure |
| `starter/` | Working example: bridge world, `BridgeAnimated`, score and render scripts |
| `templates/bridge/` | Source templates the starter was built from |
| `templates/audio/` | Original score/SFX synthesis code |
| `scripts/setup-rivenn.mjs` | First-run welcome → setup → success script |
| `scripts/new-production.mjs` | Creates the signed production folder with subfolders and MAIN.md |
| `references/` | Private style study — never publish or upload |
| Starter `src/videos/bridge/` | World, cast, camera, post, branding |
| Starter `scripts/` | Stills, chunk render, QA, contact sheet |
| `output/animated/` (bridge workspace) | Final 67.5 s animated example, poster, QA sheet |
| `output/mini/` (bridge workspace) | **Superseded draft** stills slideshow — do not present as the video |

## 11. Your first practice task

After setup:

1. Ask the AI for three stills from the starter (e.g. the whistler, town and bridge snap).
2. Review them with the checklist above.
3. Ask for a 2-second test render from a single camera setup, e.g. frames 400–459.
4. Once that works, try a voice line: record 5–10 seconds, have the AI transcribe it with word timing and retime one gesture or camera move to it.
5. Only then plan your own full short.

## 12. Hard rules for every handover

- **Booking first, always:** topic → script → size → predicted time → audio-or-visuals → requirements summary → `CONFIRMED - <full name>`. Nothing is animated before that.
- **Update MAIN.md as you go:** start time, attempts, total time, versions and review status belong in the production folder, not in chat memory.
- **Version 1 goes to the animator in a player:** say “Version 1 done — please review,” then fix issues in a new version or get explicit final approval.
- **Hand over the approved folder link (or zip)**, never just a loose unapproved MP4.
- **No captions or labels** unless the user explicitly changes that rule.
- **No fake video:** never deliver a captioned stills slideshow when the brief says animation.
- **Own the story:** use your own script, characters and voice. The references are for study only.
- **Do not upload or share `references/`** or the private style-study material.
- **Voice before timing.** Never pretend the animation is synced to a recording you have not heard or timed.
- **Check the first frames and the final frames**; black/freeze/silence checks do not replace eyes.
- **2K final export** follows the skill's final-export step once the cut is approved. Previews and tests can be 1080p.
- **Brand mark stays white** and undistorted; rebuild it through the script, not by hand-drawing a new R.
- **Temporary render files eat disk.** Agree before deleting any shared bundle folders.
