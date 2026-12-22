// Validate the delivered real BridgeShort animation: streams, frame count, loudness, black/freeze/silence spans.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const file = path.resolve(process.argv[2] ?? "output/animated/the-bridge-that-fell-for-a-song-animated-no-narration.mp4");
if (!fs.existsSync(file)) throw new Error(`Missing ${file}`);
const outDir = path.resolve("output/animated/qa");
fs.mkdirSync(outDir, { recursive: true });

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: "utf8" });
  return { status: r.status, stdout: r.stdout ?? "", stderr: r.stderr ?? "" };
};
const probe = run("ffprobe", ["-v", "error", "-count_frames", "-show_entries", "format=duration,size,bit_rate:stream=index,codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,nb_read_frames,sample_rate,channels", "-of", "json", file]);
if (probe.status !== 0) throw new Error(probe.stderr);
const meta = JSON.parse(probe.stdout);
const video = meta.streams.find((s) => s.codec_type === "video");
const audio = meta.streams.find((s) => s.codec_type === "audio");
const black = run("ffmpeg", ["-hide_banner", "-i", file, "-vf", "blackdetect=d=0.5:pix_th=0.10", "-an", "-f", "null", "-"]);
const freeze = run("ffmpeg", ["-hide_banner", "-i", file, "-vf", "freezedetect=n=-60dB:d=1.0", "-an", "-f", "null", "-"]);
const silence = run("ffmpeg", ["-hide_banner", "-i", file, "-vn", "-af", "silencedetect=noise=-45dB:d=0.7", "-f", "null", "-"]);
const loud = run("ffmpeg", ["-hide_banner", "-i", file, "-vn", "-filter_complex", "ebur128=framelog=quiet", "-f", "null", "-"]);
const lines = (text) => text.split(/\r?\n/);
const blackStarts = lines(black.stderr).filter((l) => l.includes("black_start"));
const freezeStarts = lines(freeze.stderr).filter((l) => l.includes("freeze_start"));
const silenceStarts = lines(silence.stderr).filter((l) => l.includes("silence_start"));
const lufsLine = lines(loud.stderr).filter((l) => /I:\s*-?[0-9.]+ LUFS/.test(l)).pop() ?? "";
const lraLine = lines(loud.stderr).filter((l) => /LRA:\s*[0-9.]+ LU/.test(l)).pop() ?? "";
const peakLine = lines(loud.stderr).filter((l) => /Peak:\s*-?[0-9.]+ dBFS/.test(l)).pop() ?? "";

const report = {
  file,
  sizeMB: Number((fs.statSync(file).size / 1048576).toFixed(2)),
  durationSec: Number(meta.format.duration),
  bitrate: meta.format.bit_rate,
  video: {
    codec: video.codec_name, width: video.width, height: video.height,
    fps: video.r_frame_rate, frames: Number(video.nb_read_frames),
  },
  audio: { codec: audio.codec_name, sampleRate: audio.sample_rate, channels: audio.channels },
  loudness: { integrated: lufsLine.trim(), lra: lraLine.trim(), truePeak: peakLine.trim() },
  blackSpans: blackStarts,
  freezeSpans: freezeStarts,
  silenceSpans: silenceStarts,
};
fs.writeFileSync(path.join(outDir, "animated-qa.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));

const checks = [
  ["1080x1920", video.width === 1080 && video.height === 1920],
  ["30 fps", video.r_frame_rate === "30/1"],
  ["2025 frames", Number(video.nb_read_frames) === 2025],
  ["67.5 s", Math.abs(Number(meta.format.duration) - 67.5) < 0.15],
  ["h264 + aac stereo 48k", video.codec_name === "h264" && audio.codec_name === "aac" && Number(audio.sample_rate) === 48000 && audio.channels === 2],
  ["no black spans", blackStarts.length === 0],
  ["no freeze spans >= 1 s", freezeStarts.length === 0],
  ["no silence spans >= 0.7 s", silenceStarts.length === 0],
];
for (const [name, ok] of checks) console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
if (checks.some(([, ok]) => !ok)) process.exit(1);
