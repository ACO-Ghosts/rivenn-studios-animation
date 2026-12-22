#!/usr/bin/env node
// Rivenn Studios — first-run workstation setup for the cartoon-3d-short skill.
// Prints the welcome -> setting up -> success flow and writes ~/.rivenn-studios/setup-report.json.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const flagValue = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const skillRoot = path.resolve(import.meta.dirname, "..");
const starter = path.join(skillRoot, "starter");
const target = path.resolve(flagValue("--dir") ?? path.join(os.homedir(), "RivennStudios", "Starter"));
const skipInstall = args.includes("--skip-install");
const useColor = Boolean(process.stdout.isTTY) && !args.includes("--no-color");
const c = (code, text) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text);
const bold = (text) => c("1", text);
const green = (text) => c("32", text);
const red = (text) => c("31", text);
const amber = (text) => c("33", text);
const dim = (text) => c("2", text);
const reportDir = path.join(os.homedir(), ".rivenn-studios");
const reportPath = path.join(reportDir, "setup-report.json");
const timestamp = new Date().toISOString();
const checks = [];

const rule = "=".repeat(64);
console.log(`\n${rule}\n${bold("                 WELCOME TO RIVENN STUDIOS")}\n           AI Animation Crew - First-Run Setup\n${rule}\n`);
console.log("Welcome to Rivenn Studios.");
console.log("Setting up your animation workstation...\n");
console.log("Checking your PC:");

function record(name, ok, detail, level = "required") {
  const status = ok ? green("[OK]") : level === "optional" ? amber("[WARN]") : red("[FAIL]");
  console.log(`  ${status} ${name}${detail ? " — " + detail : ""}`);
  checks.push({ name, ok, detail, level });
  return ok;
}

function run(cmd, cmdArgs = [], options = {}) {
  return spawnSync(cmd, cmdArgs, {
    encoding: "utf8",
    ...options,
  });
}

function firstVersion(cmd, cmdArgs, options = {}) {
  const r = run(cmd, cmdArgs, options);
  if (r.status !== 0) return null;
  return (r.stdout || r.stderr || "").split(/\r?\n/).find((l) => l.trim())?.trim() ?? null;
}

// Prefer npm's JS entry point so Windows users do not hit shell-quoting or Node shell warnings.
const npmCliPath = [
  path.join(path.dirname(process.execPath), "node_modules", "npm", "bin", "npm-cli.js"),
  path.join(path.dirname(process.execPath), "..", "lib", "node_modules", "npm", "bin", "npm-cli.js"),
  "/usr/lib/node_modules/npm/bin/npm-cli.js",
  "/usr/local/lib/node_modules/npm/bin/npm-cli.js",
].find((p) => fs.existsSync(p));

// Node
const nodeMajor = Number(process.versions.node.split(".")[0]);
record("Node.js 20+", nodeMajor >= 20, `v${process.versions.node}`);

// npm
const npmVersion = npmCliPath
  ? firstVersion(process.execPath, [npmCliPath, "--version"])
  : firstVersion("npm", ["--version"], { shell: process.platform === "win32" });
record("npm", Boolean(npmVersion), npmVersion ?? "not found on PATH");

// ffmpeg + ffprobe
const ffmpegVersion = firstVersion("ffmpeg", ["-version"]);
const ffprobeVersion = firstVersion("ffprobe", ["-version"]);
record("ffmpeg", Boolean(ffmpegVersion), ffmpegVersion ? ffmpegVersion.replace(/^ffmpeg version\s*/, "").split(" ")[0] : "not found on PATH");
record("ffprobe", Boolean(ffprobeVersion), ffprobeVersion ? "available" : "not found on PATH");

// Chrome / Edge
const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  path.join(os.homedir(), "AppData", "Local", "Google", "Chrome", "Application", "chrome.exe"),
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const chromePath = chromeCandidates.find((p) => fs.existsSync(p));
record("Chrome or Edge", Boolean(chromePath), chromePath ?? "not found — install Google Chrome");
if (chromePath && !/chrome\.exe$|Google Chrome$|google-chrome$|chromium/i.test(chromePath)) {
  console.log(`         ${dim("Tip: set CHROME_PATH to the executable above before rendering.")}`);
}

// Python + numpy + scipy (+ optional Pillow)
const pythonCandidates = [
  { cmd: process.env.RIVENN_PYTHON, prefix: [] },
  { cmd: "python", prefix: [] },
  { cmd: "python3", prefix: [] },
  { cmd: "C:/Python314/python.exe", prefix: [] },
  { cmd: "C:/Python313/python.exe", prefix: [] },
  { cmd: "C:/Python312/python.exe", prefix: [] },
  { cmd: path.join(os.homedir(), "AppData", "Local", "Programs", "Python", "Python314", "python.exe"), prefix: [] },
  { cmd: path.join(os.homedir(), "AppData", "Local", "Programs", "Python", "Python313", "python.exe"), prefix: [] },
  { cmd: path.join(os.homedir(), "AppData", "Local", "Programs", "Python", "Python312", "python.exe"), prefix: [] },
].filter((p) => p.cmd);
let python = null;
let pillow = false;
const pyProbe = "import sys, importlib.util as u; print(sys.version.split()[0], bool(u.find_spec('numpy')), bool(u.find_spec('scipy')), bool(u.find_spec('PIL')))";
for (const candidate of pythonCandidates) {
  const [cmd, prefix] = [candidate.cmd, candidate.prefix];
  if (prefix === undefined) continue;
  const r = run(cmd, ["-c", pyProbe]);
  if (r.status !== 0) continue;
  const parts = (r.stdout || "").trim().split(/\s+/);
  if (parts.length !== 4 || parts[1] !== "True" || parts[2] !== "True") continue;
  python = { path: cmd, version: parts[0], pillow: parts[3] === "True" };
  pillow = python.pillow;
  break;
}
record("Python 3 with NumPy + SciPy", Boolean(python), python ? `${python.version} (${python.path})` : "not found — install Python 3.11+ and run: pip install numpy scipy pillow");
record("Pillow (optional, for QA sheets)", pillow, pillow ? "installed" : "not installed — pip install pillow", "optional");

// Starter files
const requiredStarter = [
  "package.json", "src/index.ts", "src/Root.tsx", "src/Animated.tsx",
  "src/videos/bridge/Bridge.tsx", "src/videos/bridge/world.ts", "src/videos/bridge/cast.ts",
  "public/audio/bridge-full-nonarration.wav", "scripts/render-animated-chunks.mjs",
  ".rivenn-starter",
];
const missingStarter = requiredStarter.filter((f) => !fs.existsSync(path.join(starter, f)));
record("Skill starter files", missingStarter.length === 0, missingStarter.length ? `missing: ${missingStarter.join(", ")}` : "complete");

const requiredOk = checks.filter((x) => x.level === "required").every((x) => x.ok);
const tools = {
  node: process.versions.node, npm: npmVersion ?? null, ffmpeg: ffmpegVersion ?? null,
  ffprobe: ffprobeVersion ?? null, chromePath: chromePath ?? null,
  python: python?.path ?? null, pythonVersion: python?.version ?? null, pillow,
};
const writeReport = (success, extra = {}) => {
  fs.mkdirSync(reportDir, { recursive: true });
  const report = {
    success, timestamp, platform: process.platform, arch: process.arch,
    skillRoot, starter, target, tools, checks, ...extra,
  };
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + "\n");
  return reportPath;
};

if (!requiredOk) {
  const missing = checks.filter((x) => x.level === "required" && !x.ok).map((x) => x.name);
  writeReport(false, { blockedBy: missing });
  console.log(`\n${red("SETUP BLOCKED - missing requirements:")} ${missing.join(", ")}`);
  console.log(`Read ${path.join(skillRoot, "SETUP.md")} for install commands, then run this setup again.`);
  console.log(`Report: ${reportPath}\n`);
  process.exit(1);
}

console.log("\nSetting up your workstation...");

// Scaffold the starter (never overwrite an existing unrelated folder).
let scaffolded = false;
const marker = path.join(target, ".rivenn-starter");
if (fs.existsSync(target)) {
  const entries = fs.readdirSync(target);
  if (fs.existsSync(marker)) {
    console.log(`  ${green("[OK]")} Starter already exists — leaving your project untouched: ${target}`);
  } else if (entries.length === 0) {
    fs.cpSync(starter, target, { recursive: true });
    scaffolded = true;
    console.log(`  ${green("[OK]")} Starter copied to ${target}`);
  } else {
    writeReport(false, { blockedBy: ["target exists and is not a Rivenn starter"] });
    console.log(`  ${red("[FAIL]")} ${target} exists and is not a Rivenn starter. Choose another --dir.`);
    process.exit(1);
  }
} else {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(starter, target, { recursive: true });
  scaffolded = true;
  console.log(`  ${green("[OK]")} Starter copied to ${target}`);
}

// Dependencies.
let installState = "already-installed";
if (skipInstall) {
  installState = "skipped";
  console.log(`  ${amber("[WARN]")} Dependency install skipped (--skip-install)`);
} else if (!fs.existsSync(path.join(target, "node_modules"))) {
  console.log("  Installing project dependencies with npm (first run may take a few minutes)...");
  const npmArgs = ["install", "--legacy-peer-deps", "--no-audit", "--no-fund", "--loglevel=error"];
  const r = npmCliPath
    ? spawnSync(process.execPath, [npmCliPath, ...npmArgs], { cwd: target, stdio: "inherit" })
    : spawnSync("npm", npmArgs, { cwd: target, stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) {
    writeReport(false, { blockedBy: ["npm install failed"] });
    console.log(`\n${red("SETUP FAILED")} - npm install did not complete. Run it manually in ${target}.`);
    process.exit(1);
  }
  installState = "installed";
  console.log(`  ${green("[OK]")} Dependencies installed`);
} else {
  console.log(`  ${green("[OK]")} Dependencies already installed`);
}

// TypeScript check (only when dependencies exist).
let typecheck = "skipped";
if (!skipInstall && fs.existsSync(path.join(target, "node_modules", "typescript", "bin", "tsc"))) {
  const r = run(process.execPath, [path.join(target, "node_modules", "typescript", "bin", "tsc"), "--noEmit"], { cwd: target });
  typecheck = r.status === 0 ? "passed" : "failed";
  if (typecheck !== "passed") {
    writeReport(false, { blockedBy: ["TypeScript check failed"], installState, typecheck });
    console.log(`  ${red("[FAIL]")} TypeScript check failed:\n${(r.stdout || "") + (r.stderr || "")}`);
    process.exit(1);
  }
  console.log(`  ${green("[OK]")} TypeScript check passed`);
}

writeReport(true, { scaffolded, installState, typecheck });

console.log(`\n${rule}`);
console.log(bold(green("     SETUP COMPLETE - WELCOME TO RIVENN STUDIOS")));
console.log(`${rule}`);
console.log(`Your workstation: ${target}`);
console.log(`Next: read ${path.join(target, "README.md")}`);
console.log(`Skill guide: ${path.join(skillRoot, "AI_ANIMATION_ONBOARDING.md")}`);
console.log(`Booking + sign-off flow: ${path.join(skillRoot, "PRODUCTION_PROTOCOL.md")}`);
console.log(`Setup report: ${reportPath}`);
console.log(`\nEverything is ready. Your animation crew can start with a script or a voice file.\n`);
