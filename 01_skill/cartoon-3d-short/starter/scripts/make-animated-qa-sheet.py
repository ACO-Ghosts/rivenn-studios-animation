"""Extract a 16-panel contact sheet from the finished real animated MP4."""
from __future__ import annotations

import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
VIDEO = ROOT / "output" / "animated" / "the-bridge-that-fell-for-a-song-animated-no-narration.mp4"
QA_DIR = ROOT / "output" / "animated" / "qa"
OUT = QA_DIR / "animated-contact-sheet.jpg"

BEATS = [
    (1.5, "HOOK"),
    (6.5, "THE TOWN"),
    (11.5, "IN STEP"),
    (16.0, "BOUNCE"),
    (19.5, "LAUGHTER"),
    (23.0, "WHISTLE"),
    (29.5, "CHAINS"),
    (34.0, "THE SNAP"),
    (36.0, "THE DROP"),
    (40.0, "TWO FEET DEEP"),
    (45.0, "THE RHYTHM"),
    (51.0, "THE SWING"),
    (55.5, "MARCH AGAIN"),
    (60.0, "THE RULE"),
    (61.5, "THE SIGN"),
    (65.5, "TOURISTS"),
]

INK = (11, 19, 36)
WHITE = (255, 255, 255)
MUTED = (144, 163, 188)
EMBER = (255, 106, 61)
COLS, ROWS = 4, 4
TW, TH = 270, 480
GAP, MARGIN, TOP = 14, 20, 104


def main() -> None:
    QA_DIR.mkdir(parents=True, exist_ok=True)
    frames = []
    for i, (when, label) in enumerate(BEATS):
        out = QA_DIR / f"final_{i:02d}.jpg"
        subprocess.run(
            ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", str(when), "-i", str(VIDEO), "-frames:v", "1", "-q:v", "2", str(out)],
            check=True,
        )
        frames.append((out, when, label))

    sheet_w = MARGIN * 2 + COLS * TW + (COLS - 1) * GAP
    sheet_h = TOP + ROWS * (TH + 34) + (ROWS - 1) * GAP + 42
    sheet = Image.new("RGB", (sheet_w, sheet_h), INK)
    draw = ImageDraw.Draw(sheet)
    title_font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 34)
    sub_font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 17)
    label_font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 15)
    time_font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 15)

    draw.rectangle((MARGIN, 38, MARGIN + 56, 44), fill=EMBER)
    draw.text((MARGIN, 52), "THE BRIDGE THAT FELL FOR A SONG", font=title_font, fill=WHITE)
    draw.text((MARGIN, 99), "Real animated short  ·  1080 × 1920  ·  30 fps  ·  67.5 s  ·  no narration", font=sub_font, fill=MUTED)

    for i, (path, when, label) in enumerate(frames):
        row, col = divmod(i, COLS)
        x = MARGIN + col * (TW + GAP)
        y = TOP + row * (TH + 34 + GAP)
        sheet.paste(Image.open(path).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS), (x, y))
        draw.rectangle((x, y, x + TW - 1, y + TH - 1), outline=(42, 58, 86), width=2)
        draw.text((x, y + TH + 7), label, font=label_font, fill=WHITE)
        tc = f"{int(when // 60)}:{when % 60:04.1f}"
        draw.text((x + TW - draw.textlength(tc, font=time_font), y + TH + 7), tc, font=time_font, fill=EMBER)

    draw.text((MARGIN, sheet_h - 32), "Actual frames from the rendered BridgeAnimated MP4: Canvas2D characters, three.js world, camera moves, physics and post effects.", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 13), fill=(95, 117, 146))
    sheet.save(OUT, quality=92)
    print("wrote", OUT, sheet.size)


if __name__ == "__main__":
    main()
