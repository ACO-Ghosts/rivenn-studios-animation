#!/usr/bin/env node
// Create a signed Rivenn Studios production folder from the booking details.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const args = process.argv.slice(2);
const value = (name, fallback = undefined) => {
  const i = args.indexOf(name);
  if (i < 0) return fallback;
  const v = args[i + 1];
  if (v === undefined || v.startsWith("--")) throw new Error(`Missing value for ${name}`);
  return v;
};
const required = (name) => {
  const v = value(name);
  if (!v || !v.trim()) throw new Error(`Missing required argument ${name}`);
  return v.trim();
};

const title = required("--title");
const animator = required("--animator");
const audioModeRaw = required("--audio-mode").toLowerCase();
const audioMode = ["audio", "voice", "vo", "voiceover"].includes(audioModeRaw)
  ? "audio supplied"
  : ["visuals", "visual", "no-voice", "silent"].includes(audioModeRaw)
    ? "visuals only (no narration)"
    : null;
if (!audioMode) throw new Error("--audio-mode must be 'audio' or 'visuals'");

const width = Number(value("--width", "1440"));
const height = Number(value("--height", "2560"));
const fps = Number(value("--fps", "30"));
const words = value("--words") ? Number(value("--words")) : null;
let duration = value("--duration") ? Number(value("--duration")) : null;
if (!duration && words) duration = Number((words / 3.7 + 1.0).toFixed(1));
if (!duration || !Number.isFinite(duration) || duration <= 0) throw new Error("Pass --duration in seconds or --words for an estimate");
if (!Number.isFinite(width) || !Number.isFinite(height) || !Number.isFinite(fps)) throw new Error("Invalid size or fps");
const frames = Math.round(duration * fps);
const predicted = value("--predicted", "To be confirmed with a short test render");
const notes = value("--notes", "");
const startedAt = value("--started-at") ? new Date(value("--started-at")) : new Date();
if (Number.isNaN(startedAt.getTime())) throw new Error("Invalid --started-at");
const root = path.resolve(value("--root", path.join(process.cwd(), "RivennStudios")));

function pad(n) { return String(n).padStart(2, "0"); }
function localISO(d) {
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? "+" : "-";
  const a = Math.abs(off);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${sign}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
}
const localStarted = localISO(startedAt);
const utcStarted = startedAt.toISOString();
const signedAt = localStarted; // the signed confirmation immediately precedes folder creation

function slugify(input) {
  const s = input.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);
  return s || `production-${localISO(new Date()).slice(0, 10)}`;
}
const baseSlug = slugify(title);
let slug = baseSlug;
for (let n = 2; fs.existsSync(path.join(root, slug)); n++) slug = `${baseSlug}-${n}`;
const dir = path.join(root, slug);

const folders = [
  ["00_requirements", "Signed requirements, estimate and booking notes."],
  ["01_script", "Approved SCRIPT.md, facts and sources."],
  ["02_voice", "Voice file, transcript and words.json (audio jobs)."],
  ["03_planning", "Shot list, timing, camera plan and storyboard notes."],
  ["04_assets", "Characters, props, set/reference assets and brand files."],
  ["05_project", "Working Remotion/source project for this production."],
  ["06_audio", "Music, SFX, stems, cues and final mix."],
  ["07_stills", "Look-check stills before animation renders."],
  ["08_versions", "v1_*.mp4, v2_*.mp4 ... never overwrite an older version."],
  ["09_qa", "QA reports, contact sheets and check JSON."],
];
fs.mkdirSync(dir, { recursive: true });
for (const [name, description] of folders) {
  fs.mkdirSync(path.join(dir, name), { recursive: true });
  fs.writeFileSync(path.join(dir, name, "README.txt"), `${name}\n\n${description}\n`);
}

// Optional source copies.
const scriptSrc = value("--script");
if (scriptSrc) {
  if (!fs.existsSync(scriptSrc)) throw new Error(`Script not found: ${scriptSrc}`);
  fs.copyFileSync(scriptSrc, path.join(dir, "01_script", "SCRIPT.md"));
}
const voiceSrc = value("--voice");
if (voiceSrc) {
  if (!fs.existsSync(voiceSrc)) throw new Error(`Voice file not found: ${voiceSrc}`);
  const ext = path.extname(voiceSrc) || ".wav";
  fs.copyFileSync(voiceSrc, path.join(dir, "02_voice", `voice${ext}`));
}

const requirements = `# Requirements — ${title}

- **Production:** \`${slug}\`
- **Animator (typed digital signature):** ${animator}
- **Sign-off time:** ${signedAt}
- **Production start:** ${localStarted} (local) · ${utcStarted} (UTC)
- **Status:** SIGNED — PRODUCTION MAY START
- **Script:** approved and locked for this version
- **Audio mode:** ${audioMode}
- **Size:** ${width} × ${height}, ${fps} fps
- **Runtime:** ${duration} s (${words ? `${words} words` : "animator/team supplied"})
- **Predicted frames:** ${frames}
- **Predicted production time:** ${predicted}
- **Estimated spoken runtime basis:** 3.7 words/s plus 0.5–1.5 s hold, unless a fixed duration was supplied
- **Brand:** white Rivenn R mark; no captions or labels unless explicitly changed
- **Deliverable:** real animated \`FINAL_${slug}.mp4\` in this production folder, with v1/v2 review versions and MAIN.md

## Booking notes

${notes || "_None supplied._"}

This typed-name sign-off is a workflow record, not a cryptographic or legal e-signature.
`;
fs.writeFileSync(path.join(dir, "00_requirements", "REQUIREMENTS.md"), requirements);

const main = `# MAIN — ${title}

**Status:** IN PRODUCTION — signed booking created

## Booking

- **Animator (typed digital signature):** ${animator}
- **Sign-off time:** ${signedAt}
- **Production started:** ${localStarted} (local) · ${utcStarted} (UTC)
- **Audio mode:** ${audioMode}
- **Script:** approved and locked
- **Size:** ${width} × ${height} @ ${fps} fps
- **Runtime:** ${duration} s
- **Predicted frames:** ${frames}
- **Predicted production time:** ${predicted}
- **Production folder:** \`${dir}\`
- **Approved final target:** \`FINAL_${slug}.mp4\` (root of this folder)

## Time log

- **Started:** ${localStarted}
- **Finished:** —
- **Total time taken:** —
- **Render attempts so far:** 0

## Attempts

| # | Version | Stage | Start | End | Duration | Frames / size | Result and notes |
|---:|---|---|---|---|---:|---|---|
| — | — | — | — | — | — | — | — |

## Versions and review

| Version | File | Opened in player | Animator feedback | Status |
|---|---|---|---|---|
| — | — | — | — | — |

## Final delivery

- **Folder link to share:** — (add after approval)
- **Final video:** — (copy approved version to \`FINAL_${slug}.mp4\`)
- **Approved version:** —
- **Total time taken:** —
- **Delivered at:** —

## Requirements snapshot

- **Audio mode:** ${audioMode}
- **Script:** approved
- **Size / fps / frames:** ${width}×${height} / ${fps} fps / ${frames} frames
- **Runtime:** ${duration} s
- **Predicted time:** ${predicted}
- **Brand:** white Rivenn R; no captions or labels unless explicitly changed
- **Not included / notes:** ${notes || "—"}

See [00_requirements/REQUIREMENTS.md](00_requirements/REQUIREMENTS.md) for the signed booking.

## Rules for this folder

- Never start work before the signed confirmation: this folder exists only after it.
- Keep every render in \`08_versions/\` as \`v1_${slug}.mp4\`, \`v2_${slug}.mp4\` … and log every attempt above.
- Open v1 in a player for the animator and say **“Version 1 done — please review.”**
- Fix issues and repeat in new versions until the animator confirms final.
- On approval, copy the approved video to \`FINAL_${slug}.mp4\` in this folder, fill in the final fields and share the folder link.
- A captioned stills slideshow is never the final video.
`;
fs.writeFileSync(path.join(dir, "MAIN.md"), main);

const guide = `# Folder guide — ${title}

${folders.map(([n, d]) => `- **${n}/** — ${d}`).join("\n")}

- **MAIN.md** — master production log (timings, attempts, reviews, links).
- **FINAL_${slug}.mp4** — final approved animated video (add on approval).
`;
fs.writeFileSync(path.join(dir, "FOLDER_GUIDE.md"), guide);

console.log(`Signed production created: ${dir}`);
console.log(`Slug: ${slug}`);
console.log(`Started: ${localStarted}`);
console.log(`Frames (predicted): ${frames}`);
console.log(`MAIN.md: ${path.join(dir, "MAIN.md")}`);
console.log(`Next: follow SKILL.md and PRODUCTION_PROTOCOL.md. Do not render until this booking is signed.`);
