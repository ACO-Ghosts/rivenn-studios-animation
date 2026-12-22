# Rivenn Studios — first-time setup

This guide is for the animation crew. Do this once on each workstation **before** asking the AI to make a short. If you have never worked with an AI animation agent before, read [AI_ANIMATION_ONBOARDING.md](AI_ANIMATION_ONBOARDING.md) next.

The short version: the AI writes and runs local code (Remotion + three.js + Canvas2D + Python + ffmpeg). It does **not** call an AI video generator. Your PC renders the frames.

## 1. What the workstation needs

| Requirement | Why | Check |
|---|---|---|
| Node.js **20 LTS or newer** + npm | Remotion runs on Node | `node --version`, `npm --version` |
| Google Chrome (or Edge) | Headless browser renders the canvas and WebGL frames | Chrome installed, or `CHROME_PATH` points to it |
| Python **3.11+** with `numpy`, `scipy` and `pillow` | Synthesizes the score and SFX; builds QA contact sheets | `python -c "import numpy, scipy, PIL"` |
| ffmpeg + ffprobe on PATH | Encoding, concatenation, audio muxing and QA | `ffmpeg -version`, `ffprobe -version` |
| Internet + about 2 GB free disk | First `npm install`; Remotion bundle temp files | |
| Optional: Kenney Nature Kit GLBs | Extra carts, stalls, lanterns, windmill, canoe | Not required — the template falls back cleanly |

## 2. Install the skill folder

Copy this whole `cartoon-3d-short` folder to the AI app's skills folder. For Claude on Windows:

```powershell
$dst = "$env:USERPROFILE\.claude\skills\cartoon-3d-short"
New-Item -ItemType Directory -Force -Path (Split-Path $dst -Parent) | Out-Null
Copy-Item -Recurse -Force "C:\path\to\cartoon-3d-short" $dst
```

For DeepSeek Harness, link the same folder into the DSH skills folder:

```powershell
$dsh = "$env:USERPROFILE\.dsh\skills\cartoon-3d-short"
if (-not (Test-Path $dsh)) { New-Item -ItemType Junction -Path $dsh -Target "$env:USERPROFILE\.claude\skills\cartoon-3d-short" }
```

## 3. Run the first-run setup

Open the AI app in a fresh chat and say:

> **Use the `cartoon-3d-short` skill. This is my first time on this PC, so set up my animation workstation first.**

The AI should reply with this flow:

```text
================================================================
                 WELCOME TO RIVENN STUDIOS
           AI Animation Crew - First-Run Setup
================================================================

Welcome to Rivenn Studios.
Setting up your animation workstation...

... checks Node, npm, ffmpeg, Chrome, Python, starter files ...
... copies the starter project and installs dependencies ...
... runs the TypeScript check ...

================================================================
     SETUP COMPLETE - WELCOME TO RIVENN STUDIOS
================================================================
```

You can also run the same script yourself from the skill folder:

```powershell
node scripts\setup-rivenn.mjs
# optional: choose where the starter goes
node scripts\setup-rivenn.mjs --dir "D:\Rivenn\Starter"
```

Default starter location: `%USERPROFILE%\RivennStudios\Starter`.

Flags:

- `--dir <path>` — where to put the starter project.
- `--skip-install` — check tools and copy the starter without `npm install` (developer use only).
- `--no-color` — plain terminal output.

The setup report is saved to `%USERPROFILE%\.rivenn-studios\setup-report.json`. A successful report has `"success": true`.

## 4. What setup actually does

1. Checks Node.js 20+, npm, ffmpeg, ffprobe, Chrome/Edge and Python with NumPy + SciPy (Pillow is checked too).
2. Copies the `starter/` project to `%USERPROFILE%\RivennStudios\Starter` (or `--dir`). It will not overwrite a non-starter folder.
3. Runs `npm install --legacy-peer-deps --no-audit --no-fund` in the starter.
4. Runs the TypeScript check.
5. Writes the setup report and prints the success message.

Setup does **not** automatically install Node, Chrome, Python or ffmpeg; if one is missing it stops with `SETUP BLOCKED` and tells you what to add.

## 5. If a check fails

Use the terminal commands below, then run `node scripts\setup-rivenn.mjs` again.

| Message | Fix on Windows |
|---|---|
| Node missing or older than 20 | Install Node.js LTS from nodejs.org, or `winget install OpenJS.NodeJS.LTS` |
| ffmpeg / ffprobe missing | `winget install Gyan.FFmpeg` (or add your ffmpeg `bin` folder to PATH) |
| Chrome or Edge missing | Install Google Chrome; if it is in a custom place, set `CHROME_PATH` to the full `.exe` path |
| Python has no NumPy/SciPy | From Python 3.11+ run: `python -m pip install numpy scipy pillow` |
| Python is installed but not on PATH | Run setup with `RIVENN_PYTHON=C:\Python314\python.exe` set, or add Python to PATH |
| `npm install` fails | Open a terminal in the starter folder and run `npm install --legacy-peer-deps --no-audit --no-fund`, then rerun setup |
| Target folder already exists and is not a starter | Use `--dir` with a new folder, or move the existing folder away first |
| `npm warn install-scripts esbuild` | A warning, not an error. Setup still completes; do not stop on it. |

On macOS/Linux install Node 20+, Chrome/Chromium, Python 3 with `numpy scipy pillow`, and ffmpeg through your package manager; the same setup command works.

## 6. After the success message

1. The starter is at `%USERPROFILE%\RivennStudios\Starter` unless you chose `--dir`.
2. Read the starter's `README.md`, `AI_ANIMATION_ONBOARDING.md` and `PRODUCTION_PROTOCOL.md`.
3. Setup success is **not** permission to start animating. The agent now starts the booking flow: ask topic → ask script → ask size → predict runtime/frames/time from the script → ask whether Rivenn supplied audio or said visuals only → show the full requirements and ask for `CONFIRMED - <animator name>` as the digital sign-off. Only after that signal does it create the production folder and start.
4. After sign-off, ask for a **small first task**, for example: “Render stills at frames 55, 205 and 700 of the bridge starter so I can check the look.” Once those are approved, ask for the real animated render.
5. Re-running setup later is safe: it keeps an existing starter untouched and skips `npm install` when `node_modules` is already there.

## 7. The one rule to remember

A **video** request means a real render of the animated composition. A stills slideshow with music and captions is **not** a video in Rivenn Studios. The crew should never present or accept one as the animation.
