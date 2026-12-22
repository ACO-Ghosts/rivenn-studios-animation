// Render the full 67.5 s BridgeAnimated composition in resumable chunks, then concat + mux the no-narration score.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

if (process.env.REMOTION_TMP) {
  fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP;
}

const root = path.resolve(import.meta.dirname, "..");
const chunksDir = path.join(root, "output", "animated", "chunks");
const finalOut = path.join(root, "output", "animated", "the-bridge-that-fell-for-a-song-animated-no-narration.mp4");
const audio = path.join(root, "public", "audio", "bridge-full-nonarration.wav");
const CHUNK = 405;
const inputProps = { post: { dpr: 1 } };
fs.mkdirSync(chunksDir, { recursive: true });
if (!fs.existsSync(audio)) throw new Error(`Missing audio bed: ${audio}`);

const browserExecutable = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].filter(Boolean).find((p) => fs.existsSync(p));
const chromiumOptions = { gl: "angle" };

const log = (...args) => console.log(`[${new Date().toLocaleTimeString("en-GB", { hour12: false })}]`, ...args);
const run = (cmd, args, options = {}) => {
  const r = spawnSync(cmd, args, { encoding: "utf8", ...options });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed (${r.status})\n${r.stderr || ""}`);
  return r.stdout;
};

function frameCount(file) {
  if (!fs.existsSync(file)) return 0;
  try {
    const out = run("ffprobe", ["-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "default=nw=1:nk=1", file]);
    return Number(out.trim());
  } catch {
    return 0;
  }
}

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts"), publicDir: path.join(root, "public") });
const composition = await selectComposition({ serveUrl, id: "BridgeAnimated", browserExecutable, chromiumOptions, inputProps });
const total = composition.durationInFrames;
log(`BridgeAnimated ${composition.width}x${composition.height} @ ${composition.fps}fps — ${total} frames, chunks of ${CHUNK}`);

const chunkFiles = [];
for (let start = 0; start < total; start += CHUNK) {
  const end = Math.min(total - 1, start + CHUNK - 1);
  const expected = end - start + 1;
  const name = `chunk_${String(start).padStart(4, "0")}_${String(end).padStart(4, "0")}.mp4`;
  const file = path.join(chunksDir, name);
  const have = frameCount(file);
  if (have !== expected) {
    log(`Rendering ${name} (${expected} frames)...`);
    const t0 = Date.now();
    let lastPct = -1;
    await renderMedia({
      composition,
      serveUrl,
      inputProps,
      codec: "h264",
      crf: 17,
      pixelFormat: "yuv420p",
      imageFormat: "jpeg",
      jpegQuality: 94,
      concurrency: 1,
      muted: true,
      browserExecutable,
      chromiumOptions,
      timeoutInMilliseconds: 600000,
      overwrite: true,
      frameRange: [start, end],
      outputLocation: file,
      onProgress: ({ progress }) => {
        const pct = Math.floor(progress * 100);
        if (pct >= lastPct + 20) {
          lastPct = pct;
          log(`  ${name}: ${pct}%`);
        }
      },
    });
    const result = frameCount(file);
    if (result !== expected) throw new Error(`${name} has ${result} frames, expected ${expected}`);
    log(`Finished ${name} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  } else {
    log(`Skipping existing ${name} (${have} frames)`);
  }
  chunkFiles.push(name);
}

fs.writeFileSync(path.join(chunksDir, "concat.txt"), chunkFiles.map((f) => `file '${f}'`).join("\n") + "\n");
const concatFile = path.join(chunksDir, "video_noaudio.mp4");
log("Concatenating video chunks...");
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "concat.txt", "-c", "copy", "video_noaudio.mp4"], { cwd: chunksDir });

log("Muxing the no-narration score...");
run("ffmpeg", [
  "-y", "-hide_banner", "-loglevel", "error",
  "-i", concatFile,
  "-i", audio,
  "-map", "0:v:0", "-map", "1:a:0",
  "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
  "-shortest", "-movflags", "+faststart",
  finalOut,
]);
log("Wrote", finalOut);
console.log(JSON.stringify({ total, frames: frameCount(finalOut), out: finalOut }));
