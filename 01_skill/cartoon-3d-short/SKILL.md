---
name: cartoon-3d-short
description: Make a ~55-70 s vertical cartoon story short in the "2D characters in a colourful 3D world" style (flat bean-head cartoon cards with ink outlines, painted 3D town/world with black ink lines, saturated sky, depth-of-field backgrounds, gliding cameras, voice narration, synthesized SFX + march-style music), rendered with three.js inside Remotion. Proven on "The Bridge That Fell for a Song" (2026-10-31). Use when the user asks for another video "like the bridge video", "like the soldiers/bridge short", "in that cartoon 3D style", a history/science story short with cartoon characters in 3D, or says "use the cartoon short skill".
---

# Cartoon 3D story short (three.js + Remotion)

Proven example: **The Bridge That Fell for a Song**. It is an original 67 s short about the 1831 Broughton bridge and 74 soldiers marching in step.
- Code: `src/videos/bridge/` of your Remotion project (composition `BridgeShort`, 1080x1920, 30 fps).
- Script, voice and sound: `~/bridge-short/`.
- Style research: `references/`.

The style reference is a channel studied privately (`references/`: STYLE_BIBLE.md, reports/*.md, frames/).
- Those videos are private study material. Never upload, publish or send them.
- Never copy their scripts, characters or shots. Story, characters and voice are always OUR OWN.
- Never say the channel's name in a voice-over or description.

User rules that apply:
- No captions or labels in the video.
- English only.
- Voice: one steady tone.
- Jokes are researched real facts.
- Standard mix: music +3 dB, SFX -6 dB, voice unchanged.
- Final export 2K vertical: 1440x2560, `--scale 1.3333`.
- Opus max verifies every check.
- Save after every step.
- "Just do it" once the script is approved.
- First run on a new PC: do the Step 0 welcome → setup → success flow before any animation work.
- After setup: do the booking/intake and get the signed confirmation before any animation work.

## Step 0 — First-run setup (new PC / new crew)

Do this before topic, script, stills or any render work on a new workstation.

1. Send this welcome message to the crew first:
   > **Welcome to Rivenn Studios. I'm setting up your animation workstation now — checking Node, Python, ffmpeg, Chrome and the starter project. I'll confirm when it's ready.**
2. From the skill folder run:
   `node scripts/setup-rivenn.mjs` (optional `--dir <starter-dir>`; default is `~/RivennStudios/Starter`; details in `SETUP.md`).
   The script checks the tools, copies `starter/`, runs `npm install`, typechecks the starter, writes `~/.rivenn-studios/setup-report.json` and prints:
   `SETUP COMPLETE - WELCOME TO RIVENN STUDIOS`
3. Relay the result. Do **not** start animation work until the setup report has `"success": true` and the crew has seen the success message. If setup is blocked, give the exact missing requirements from `SETUP.md` and stop.
4. If `~/.rivenn-studios/setup-report.json` already has `"success": true` and the starter exists, skip re-setup and go to the booking/sign-off gate below.
5. If the crew has never used an AI animation agent before, point them to **`AI_ANIMATION_ONBOARDING.md`** before gate 1. Explain the plain-language flow:
   **script → their voice file → speech-to-text with word timestamps (`words.json`) → shot/camera/reaction timing → stills check → real animated render → QA.**
   A video deliverable is always the real animated `BridgeShort`-style render, never a captioned stills slideshow.

The starter project is the crew's first working example: `BridgeShort` = bare real animation, `BridgeAnimated` = the same animation plus the no-narration score. Typical gates are: setup → booking/sign-off → script/facts → voice + timings → shot plan → stills → animated render → QA/delivery.

## Booking, requirements and sign-off (mandatory before any animation work)

**Setup being finished is not permission to start.** Read `PRODUCTION_PROTOCOL.md` in full and follow it. The order is fixed:

1. **Ask the topic** — story/topic, must-have facts and sources.
2. **Ask for the final script** — or draft one and wait for approval. Do not start from a topic alone.
3. **Ask the size** — default final: 1440×2560 vertical, 30 fps; previews: 1080×1920.
4. **Predict from the script** — word count ÷ 3.7 words/s (+0.5–1.5 s hold) → runtime; `round(runtime × fps)` → frames; give a render/QA time **range** and say it is an estimate. Reference on this PC: 67.5 s / 2025 frames at 1080p took ~17.6 min; 2K takes longer.
5. **Ask exactly:** “Did Rivenn give you the audio file, or did Rivenn say to make visuals?” Record **audio supplied** (transcribe with word-level timestamps, time animation to `words.json`, mix voice) vs **visuals only** (no voice track; no captions/labels unless explicitly asked; original music/SFX).
6. **Send the full requirements summary** — title, approved script, runtime, resolution, fps, frames, audio mode, sound/style/brand, deliverables, predicted time range, outstanding inputs. Then ask:
   > **If everything above is correct, reply with: `CONFIRMED - <Your full name>`**
   > **Your typed name is your digital sign-off as the animator for this production.**
   A bare “yes” without a typed full name is not enough; ask for the name again.
7. **Only after the signed confirmation**, create the production folder:
   `node scripts/new-production.mjs --title "<title>" --animator "<name>" --audio-mode <audio|visuals> --width <w> --height <h> --fps 30 --duration <s> --predicted "<range>" [--script <path>] [--voice <path>] [--root <dir>]`
   This makes `RivennStudios/<slug>/` with `00_requirements/` … `09_qa/`, optional copies of the script/voice, and `MAIN.md` containing the signature, start time, requirements snapshot and empty attempt/review logs.
8. **During production** update `MAIN.md` after every attempt (start, end, duration, frames, result, fixes) and save every render in `08_versions/` as `v1_<slug>.mp4`, `v2_<slug>.mp4`… Never overwrite a version.
9. **After version 1 is rendered:** open it in a player, say **“Version 1 done — please review. Tell me any issues to fix, or confirm it as final.”** Iterate in new versions if needed.
10. **After explicit final approval:** copy the approved video to `FINAL_<slug>.mp4` in the production folder root, fill in total time taken, attempts, approved version and the folder link in `MAIN.md`, set status APPROVED / DELIVERED, and send the folder link (folder share link or zip) to Rivenn. Never send only a raw unapproved MP4.

Starting without the signed confirmation, skipping the audio-or-visuals question, or handing over an unapproved version as final is a failed job.

## Pipeline
1. **Topic and facts.** Pick one surprising true story with a physical cause and effect (it should be visual), plus a simple everyday analogy that explains it.
   - Write the facts with their source at the top of `SCRIPT.md`.
2. **Script** (~3.7 words/s, 55-70 s). Beat formula from the bridge short:
   - **Hook:** the absurd fact in one line ("Seventy-four soldiers knocked down an iron bridge just by walking across it.").
   - **Setting:** year, place, pride.
   - **Action:** escalation over three or four beats, each a little bigger.
   - **Snap:** the moment it breaks.
   - **Deadpan double line:** "Luckily ... / Unluckily ...".
   - **Explanation:** one physics idea through an everyday analogy (the kid on a swing).
   - **Consequence:** the rule it created.
   - **Callback twist:** the ending.
   - Never describe on screen what the viewer already sees.
3. **Voice.** Record or generate `voice.wav`, then make its word timings `words.json` (any speech-to-text with word times).
   - Put them in the project folder, e.g. `~/bridge-short/voice/`.
   - Hand-fix the word timings. Everything is timed to words.json.
4. **Shot plan** in `story.ts`: copy `templates/bridge/` (the final bridge source, same as `src/videos/bridge/` of your Remotion project) to `src/videos/<name>/`, register a new composition next to `BridgeShort` in `src/Root.tsx`, and rename it.
   - `SHOTS`: id, a/b frames, light day/golden, crowd mode, `tau` story time.
   - `XFADE`: crossfades at place/time changes.
   - `FLASH_AT`: a white flash after the hook.
   - `CAMS`: per-shot keys `{f, dur?, cut?, s: f => {pos, look, fov, roll}}`.
   - `KICKS`: impact flip-shakes.
   - `DOF`/`dofAt`: lens blur per beat.
   - `FOREGROUND`: near framing props.
   - Every visual reaction lands 0-3 frames before its word.
5. **World.**
   - `lights.ts`: LIGHTS plus the LOOK sky/river/cloud palette per light.
   - `shade.ts`: two-tone shading and `untone()`.
   - `build.ts`: town, houses and Kenney CC0 kit props, recoloured, with sight-line culling of anything blocking a camera.
   - `paint.ts`: HD Canvas2D painted textures with seams painted in as dark tints.
   - `world.ts`: sky shader, fog = horizon colour, river, per-frame posing, sun frozen per shot and camera-relative.
6. **Characters.**
   - `toon.ts`: the Canvas2D `Pen` drawing API, 600x1000 design canvas, soles at y = 975, bean heads, stick limbs, plum variable-width outline, face library.
   - `cast.ts`: camera-facing billboards, crowds, effect cards, blinks, walk cycles. All billboards go on the `NOINK` layer.
   - `cardshade.ts`: cards lit by the scene light, no emissive.
7. **Post** (`Bridge.tsx` + `ink.ts` + `lensblur.ts` + `grade.ts`).
   - Composer order: ink → lens pre → lens main → bloom → NEUTRAL tone map → grade (MSAA 4).
   - Every pixel parameter scales with output height / 1920.
8. **Sound** (`~/bridge-short/audio/`: timeline.py, sfx_gen.py, sfx.py, music.py, instruments.py, dsp.py, mix.py).
   - Event table → synthesized SFX plus an original score ducked under the voice.
   - Output: mix.wav (48 kHz, exact length), stems and cues.md.
   - Lock the picture's time constants before the sound is made. Any later timing change means re-running the sound.
9. **Look checks.** Run `node scripts/bridge-stills.mjs out/<name>/x_ 100,400 0.5`.
   - Set `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx` to render a sandbox copy.
   - Make side-by-sides against reference frames with `python scripts/sbs_sheet.py out.jpg --ours ... --ref ...`.
   - Send them to an Opus max verifier: 1-3 images, a ≤200-word verdict.
10. **Final render.**
    - `npx remotion render src/index.ts <Comp> out/<name>/video.mp4 --codec h264 --crf 16 --scale 1.3333`
    - Mux with `-map 0:v:0 -map 1:a:0` (Remotion writes a silent audio track).
    - QA: `python scripts/short_qa.py final.mp4 out/<name>/qa shots.json` checks every frame for black, white, frozen and pop frames, plus loudness and sheets.
    - Fix anything it finds, then run a deep Opus audit.
11. **Deliver.** SendUserFile the final mp4, update memory, write notes.

## Final look values (bridge after 4 verifier rounds; all in `templates/bridge/`)
Start every new short from `templates/bridge/` (copy to `src/videos/<name>/`): the look lives in these values, the
story lives in story.ts / build.ts layout / cast.ts roles. Opus max scores at the end: colour day 7, golden 5-6,
lighting 5-6, ink 6, textures 5-6, characters 7, depth 6-7, composition 6-7 (from 5/3/4/5/4/7/4/6 at the start).
- **Light presets** (`lights.ts`, sun camera-relative and frozen per shot):
  - day: az 75 / el 48, lit [1.58,1.5,1.33], shade [.30,.29,.36], lift [.05,.06,.11] (cool tint ONLY in shade), sky
    top #3e7fd2 → horizon #b8d0ec, fog = horizon, 25→300 m, uSat 1.08, ~15 % blue haze past 60 m.
  - golden: az 6 / el 7 (backlit low sun), key toward #FFB36B ×1.5, violet-blue shade (facade ≈ #444380), sky
    #ffc47c → #8a6f8a, peach fog only past 50 m, sun disc #ffcf9e + bloom, contact blobs + real card shadows.
- **Albedos** (`paint.ts`/`build.ts`): muted brick / cream / ochre / terracotta houses with plinth, cornice, sills,
  hoods, door step, chimney + pot, heights 7 / 8.4 / 9.8 m; warm grey/beige stone (saturation −35 % from "storybook");
  ochre wood deck C* ~51-58 with near-black seams; iron dark and desaturated. Never lemon, never lavender lit faces.
- **Ink** (`ink.ts`): #030303, 5.1 px near (6 m) → 3.3 px far (90 m) at 1080x1920, creases ×0.8 from 35°, depth
  jumps from 1 %, fog tint 0.3 only far; character cards on layer `NOINK` (they carry their own plum ink).
- **Lens** (`lensblur.ts` + `dofAt` in story.ts): cInf px at 1080: hook/river CU 15-16, close-ups 12-14, MS 10-12,
  park 7, golden sway 5, wides/aerials 0. Focus on the eyes of the front row.
- **Post** (`Bridge.tsx`): ink → lens pre → lens main → bloom (thr 1.0, int .5, 6 levels, radius .6) → NEUTRAL tone
  map → grade; MSAA 4. Film grain exists but is OFF (reference measures no grain; it quadruples the file size).
- **Characters** (`toon.ts`/`cast.ts`/`cardshade.ts`): bean heads h/w .94, plum ink #241726, eyes .26 W apart, no blush,
  14 expressions; adults 3.5 head-heights; walk bob 5 %, lean 1-7°, planted 0.8 m stride; blinks 0.5-2.3 s; tight
  contact shadow ~.5 under the feet + sun-direction tail by day; golden rim inner only (never an offset outer copy).
- **Camera** (`story.ts`): cuts on big jumps, smootherstep glides 18-40 f, every hold creeps (no static hold ≥4 f),
  flip kicks decaying over 7 f on impacts, 4-4.6° rolls, foreground props (`FOREGROUND`) in ~1/3 of shots.

## Look targets (measured from the reference; see references/reports/)
- **Ink:**
  - World lines: about 3 px at 1080 wide, near-black #0b0a0c, nearly constant with distance. Silhouettes, depth jumps and normal creases only. No line on wall/floor joins or the horizon. Character cards are never outlined by the world ink.
  - Character ink: dark plum #201628-#2f1d28, thicker on the bottom/shadow side.
- **Colour:**
  - Day median luma ~.57. Non-ink p5 ~.23 (no crushed blacks). Lit chroma C* p90 ~55. Day sky top ~#5e93d9, horizon 1.28x brighter.
  - Golden: peach horizon #ffd08a, violet-blue shadows (never brown), backlit sun.
- **Depth:**
  - DOF on about 1/3 of screen time (CU, MS, inserts), cInf 10-16 px at 1080, focus on the eyes. Establishing and wide shots stay sharp.
  - Fog = horizon colour, 25→420 m day, 20→360 m golden.
  - Bloom only on HDR emissives: threshold 1.0.
- **Camera:**
  - Hard cuts on big jumps. Everything else is a smootherstep glide of 18-40 f, peak ≤ 25 px/f at 720p.
  - Every hold pushes in 0.15-0.35 %/f, with 0.6 %/f on punch words.
  - Rolls of 4-5°.
  - No hand-held float. Impact shakes flip sign every frame and decay over 7 f.
- **Characters:**
  - About 3.5 head-heights tall, legs 1.4 HH.
  - Stick limbs about 0.055 of head width, ink-dot hands.
  - Bean head (h/w ~0.93, narrower chin, pointier crown).
  - No blush or eye highlights. Faces at brightness ~.93.
  - Walk bob 3-7 %, lean 1-7°, planted feet.
  - Blinks every 0.5-2.3 s, lasting 4 f.

## Look-match loop (how the bridge look was reached; reuse for any "make it look like X" pass)
1. **Measure the reference first.** One analysis agent per topic (motion, depth, textures, characters, lighting, outlines, grade), each writing numbers, not adjectives, to `references/reports/<topic>.md`. Shared brief: `compare/CONTEXT.md`. Reports are the source of truth for every agent after.
2. **Sandboxes, one owner per file.** Copy the project folder to `src/videos/<name>_{cam,world,mat,char,post}` with entries `src/sandboxes/<n>/index.tsx` (same `index.tsx` as main, only the import path changed). Ownership used for the bridge:
   - cam: story.ts (camera keys, cuts, kicks, DOF table, foreground props)
   - world: world.ts, lights.ts, shade.ts, grade.ts (sun, sky, fog, river, colour, grade)
   - mat: paint.ts, build.ts (painted textures, buildings, props)
   - char: toon.ts, cast.ts, cardshade.ts (character drawing, posing, card lighting, fx cards)
   - post: ink.ts, Bridge.tsx, lensblur.ts (outline pass, composer, lens blur, bloom)
   Agents only edit their own files in their own sandbox and render stills with `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx node scripts/bridge-stills.mjs out/<name>/<n>/x_ <frames> 0.5`.
3. **Merge** with `python scripts/bridge_merge.py [cam,world,mat,char,post]` (backs main up to `backup/bridge_<time>/`, copies owned files only). Then `npx tsc --noEmit` (filter to the project folder), then **re-sync every sandbox from main** (`cp -f src/videos/<name>/* src/videos/<name>_<n>/`) before the next round.
4. **Verify** with a fresh Opus max agent: side-by-side sheets (`python scripts/sbs_sheet.py out.jpg --ours a b --ref r1 r2`), score each area out of 10 (colour day / golden, lighting, ink, textures, characters, depth, composition) plus a numbered fix list with frame numbers. Map each fix to the file owner and resume that owner's agent with SendMessage (keeps its context). Bridge scores: round 1 5/3/4/5/4/7/4/6 → round 2 5/4/5/6/4/7/6/6 → round 3 see notes.
5. Contracts between owners live in exported constants (e.g. `NOINK` layer from ink.ts, `dofAt`/`FOREGROUND` from story.ts, `LIGHTS`/`LOOK` from lights.ts). Changing a contract means telling every owner that reads it.

## Gotchas
- Kenney nature-kit materials are teal: recolour them by material name in build.ts.
- Cameras end up inside houses: the sight-line culler in build.ts/world.ts removes anything blocking any camera ray.
- Ink in the same merged effect pass as DOF gets overwritten. Ink must be its own pass before the blur.
- Pixel-sized post parameters must scale with resolution: stills are at 0.5, the final at 1.333. R3F clamps dpr to ≥ 1, so `--scale 0.5` stills still render a 1080x1920 buffer.
- **Disk:** every Remotion bundle copies `public/` (~1.3 GB) into `the temp folder\remotion-webpack-bundle-*` and never deletes it. 60+ GB filled the system drive during the bridge passes and a render died with ENOSPC. Always render with `export TEMP='<big drive>/remotion-tmp' TMP='<big drive>/remotion-tmp'` (bridge-stills.mjs sets it itself) and ask the user before deleting old bundle folders in the shared the temp folder (auto mode blocks the sweep). <big drive>/remotion-tmp fills too (~500 folders / 110 GB after the 4 bridge rounds): when a project is finished and nothing is rendering, delete its `remotion-webpack-bundle-*` and `puppeteer_dev_chrome_profile-*` folders there.
- In JS strings write `"<big drive>/remotion-tmp"`, never `"<big drive>\remotion-tmp"` (`\r` becomes a carriage return).
- Remotion writes a silent audio track: mux with `-map 0:v:0 -map 1:a:0`.
- Sub-agents can't write report files in this harness: ask them for a ≤150-word final message and save it yourself to `out/<name>/<n>/REPORT.md`.
- Scratch `.ts` files inside `out/` break `tsc`: name them `.txt`.
- 2K renders run ~4 fps (≈10 min for 67 s). Stills at 0.5 take 3-8 s each after a ~40 s bundle.
- Film grain at 2.5 % made the 2K file 910 MB instead of ~250 MB and will turn to mush on YouTube; the reference has none. Keep it off.

## Readability traps the verifier caught (check every new prop/shot for these)
- **A swing drawn as one rope that disappears behind the kid reads as a HANGING.** Always two ropes to a wide plank
  with the kid between them (`swingKid` in toon.ts), and a frame whose legs clear the arc (A-frame at each end).
- Props or flotsam closer than ~2 m to a lens become huge cut-off blobs at the frame edge. When a camera moves, re-check
  every prop near its new position (the river cameras moved into the floating hats).
- A foreground bush cut by the frame edge reads as a "green ball"; a foreground prop must be recognisable or gone.
- Flags: red + yellow star/diamond reads as Vietnam's. Use a period-correct flag (St George's cross for England 1831).
- Painted signs lit by a side sun go grey-blue and unreadable: give the sign face an unlit material.
- Golden rim light done as an offset outer copy turns every hat into a picture frame: inner rim only, head/torso only.
- Balcony/railing rails at chest height through characters: put the lens ~2.5 m up so rails cross legs, not torsos.
- Flat holds read as freezes in QA (frozen span ≥12 f): every hold needs a creeping push-in.

## Local Rivenn addendum (installed 2026-12-22)

This installation adds a brand system and a no-narration render workflow proven in the workspace
`C:\Users\Dell\Downloads\agent 2\`. Paths below are relative to that workspace unless absolute.

### Hard rule learned the hard way
- When the user asks for a video, the deliverable must be a **real render of the animated `BridgeShort` composition**: animated Canvas2D character cards, the three.js world, camera moves, physics and the post chain.
- **Never substitute a captioned stills slideshow, even with music and sound effects, for the animated short.** A stills cut may exist only as an explicitly labelled draft (`BridgeMini` / `output/mini/`); it is never the final answer.
- The full animation still follows the skill's "no captions or labels" rule. No voice means no voice track, not permission to turn the film into slides.

### Rivenn branding
- Brand: **RIVENN**, the white "Rift R" mark: a cut shoulder (the "riven" edge) and a play-triangle counter. Geometry is generated in `rivenn-logo/scripts/build-logo.mjs`, which writes `rivenn-logo/assets/` (SVG), `rivenn-logo/output/` (PNG + brand sheet) and the generated `bridge-first-look/src/videos/bridge/brand.ts`.
- Palette: Rivenn Ink `#0B1324`, White `#FFFFFF`, optional Ember `#FF6A3D`. The wordmark is Space Grotesk Bold converted to outlines. Rebuild logo assets and `brand.ts` together with `node rivenn-logo/scripts/build-logo.mjs`.
- In-world placements in the current bridge project:
  - `toon.ts` — the white R replaces the old regimental badge on every front-facing shako; the kid's cap gets a small white R pin (front and side profile).
  - `build.ts` — Rivenn house flag (white R + small RIVENN lockup) and a 512px circular crest. Hanging-banner crests are separate flat disc planes held just clear of the folded cloth so the R stays readable.
  - `world.ts` — the circular crest is mounted on both lintel faces of both bridge towers; both towers fly the Rivenn flag.
- Use the generated Canvas2D helpers `drawRivennR(g, cx, cy, height, color, rotation)` and `drawRivennWordmark(g, left, top, height, color)` from `brand.ts`; do not redraw the R by hand. Re-run the logo builder after changing the mark.
- Bridge stills and placement sheets: `rivenn-logo/output/bridge/`, `bridge-first-look/output/story-scenes/` and `bridge-first-look/output/rivenn-look/`.

### No-narration animated pipeline (67.5 s, 1080x1920, 30 fps)
- `src/Animated.tsx` exposes composition **`BridgeAnimated`**: `<BridgeShort />` plus `<Audio src={staticFile("audio/bridge-full-nonarration.wav")} />`. No voice, no captions and no title/end cards, matching the short's reference format.
- Score: `scripts/make-full-score.py` uses the original audio templates in `claude-animated-shorts/templates/audio/` to synthesize the march music and SFX with no voice. Run it with **`C:\Python314\python.exe`** (NumPy + SciPy are installed there). The bundled DSH Python lacks SciPy and its pip install hung; don't waste time on it.
- Audio output: `public/audio/bridge-full-nonarration.wav` — 67.5 s, −14.0 LUFS, TP −1.2 dBTP. Stems: `output/animated/stems/music.wav` and `sfx.wav`.
- Render: `node scripts/render-animated-chunks.mjs` — five resumable 405-frame chunks, lossless concat, then audio mux. On this machine (Intel HD 520, 2 cores / 4 threads) the finished 2025-frame render took ~17.6 min with concurrency 1; concurrency 2/4 was slower. One-pass alternative: `node scripts/render-animated.mjs`.
- Default chunk render: WebGL dpr 1, concurrency 1, all post effects enabled (ink, lens pre/main, bloom, neutral tone map, grade). For this 1080p delivery, the sprite texture tiers in `cast.ts` were lowered from the 1440p defaults to 600×1000 near / 300×500 mid / 140×234 far / 75×125 distant to keep the render practical. For a 2K final restore `[1800,3000,3.0]`, `[1080,1800,1.8]`, `[480,800,0.8]`, `[240,400,0.4]`.
- Validation: `node scripts/check-animated.mjs` must pass 2025 frames, 67.5 s, 1080×1920, 30 fps, H.264/AAC stereo, and zero black/freeze/silence spans. Contact sheet: `scripts/make-animated-qa-sheet.py`.
- Expected noise: missing optional Kenney GLBs produce 404 warnings and omit a few secondary kit props (cart, stalls, lanterns, windmill, canoe). That is the template's built-in fallback, not a failed render.
- The final animated file is `bridge-first-look/output/animated/the-bridge-that-fell-for-a-song-animated-no-narration.mp4`. Never present `bridge-first-look/output/mini/` (a superseded captioned stills draft) as the video.

### Local outputs worth reusing
- Animated short + notes/QA: `bridge-first-look/output/animated/` (`README.md`, `qa/animated-contact-sheet.jpg`, `qa/animated-qa.json`).
- Brand pack: `rivenn-logo/` (`README.md`, `output/rivenn-logo-sheet.png`, `output/rivenn-r-white-2048.png`, `Rivenn-logo-pack.zip` one level up).
- Story stills: `bridge-first-look/output/story-scenes/` with `SCENE_INDEX.md`.
- This addendum was added locally on 2026-12-22; the rest of the skill is upstream commit `e3b817b`.
