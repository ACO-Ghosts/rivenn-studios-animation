// Render the real animated BridgeShort composition with the original music/SFX and no voiceover.
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

if (process.env.REMOTION_TMP) {
  fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP;
}

const out = path.resolve(process.argv[2] ?? "output/animated/the-bridge-that-fell-for-a-song-animated-no-narration.mp4");
fs.mkdirSync(path.dirname(out), { recursive: true });
const audio = path.resolve("public/audio/bridge-full-nonarration.wav");
if (!fs.existsSync(audio)) throw new Error(`Missing audio bed: ${audio}. Run scripts/make-full-score.py first.`);

const browserExecutable = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].filter(Boolean).find((p) => fs.existsSync(p));
const chromiumOptions = { gl: "angle" };
// The three.js post stack is costly on small CPUs. Keep the delivered 1080x1920 frames,
// but let the R3F WebGL buffer render at half resolution (override supported by Bridge.tsx test props).
const dpr = Number(process.env.BRIDGE_DPR ?? "0.5");
const extraPost = process.env.POST_OPTS ? JSON.parse(process.env.POST_OPTS) : {};
const inputProps = Number.isFinite(dpr) && dpr > 0 ? { post: { dpr, ...extraPost } } : { post: extraPost };
const frameRange = process.env.FRAME_RANGE ? process.env.FRAME_RANGE.split(",").map(Number) : undefined;
const concurrency = Number(process.env.CONCURRENCY ?? "1");

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: "BridgeAnimated", browserExecutable, chromiumOptions, inputProps });
console.log(`Rendering BridgeAnimated: ${composition.width}x${composition.height}, ${composition.durationInFrames} frames at ${composition.fps} fps, WebGL dpr ${dpr}`);

const logTimes = new Set();
let lastPercent = -1;
await renderMedia({
  composition,
  serveUrl,
  inputProps,
  codec: "h264",
  audioCodec: "aac",
  audioBitrate: "192k",
  enforceAudioTrack: true,
  crf: 17,
  pixelFormat: "yuv420p",
  imageFormat: "jpeg",
  jpegQuality: 94,
  concurrency,
  browserExecutable,
  chromiumOptions,
  timeoutInMilliseconds: 600000,
  overwrite: true,
  outputLocation: out,
  ...(frameRange ? { frameRange } : {}),
  onProgress: ({ progress }) => {
    const percent = Math.floor(progress * 100);
    if (percent >= lastPercent + 10) {
      lastPercent = percent;
      console.log(`progress ${percent}%`);
    }
  },
});
console.log("wrote", out);
