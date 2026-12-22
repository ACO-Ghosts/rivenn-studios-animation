// Render full-size PNG keyframes from the bundled bridge composition.
// usage: node scripts/render-stills.mjs <outPrefix> <frame,frame,...> [scale]
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

if (process.env.REMOTION_TMP) {
  fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP;
}

const [prefix, frames, scale = "1"] = process.argv.slice(2);
if (!prefix || !frames) {
  console.error("usage: node scripts/render-stills.mjs <outPrefix> <frame,frame,...> [scale]");
  process.exit(1);
}

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].filter(Boolean);
const browserExecutable = chromeCandidates.find((p) => fs.existsSync(p));
const chromiumOptions = { gl: "angle" };

const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  publicDir: path.resolve("public"),
});
const composition = await selectComposition({
  serveUrl,
  id: "BridgeShort",
  browserExecutable,
  chromiumOptions,
});
const seenLogs = new Set();
const onBrowserLog = (l) => {
  if (l.type !== "error" && l.type !== "warning") return;
  // The upstream repo ships no optional Kenney GLBs; these 404s are caught by loadKit().
  if (/Failed to load resource.*404/.test(l.text)) return;
  if (seenLogs.has(l.text)) return;
  seenLogs.add(l.text);
  console.log(`[${l.type}]`, l.text.slice(0, 300));
};

for (const f of frames.split(",").map(Number)) {
  const t0 = Date.now();
  await renderStill({
    composition,
    serveUrl,
    frame: f,
    output: `${prefix}${f}.png`,
    imageFormat: "png",
    scale: Number(scale),
    browserExecutable,
    chromiumOptions,
    timeoutInMilliseconds: 300000,
    onBrowserLog,
  });
  console.log("still", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
