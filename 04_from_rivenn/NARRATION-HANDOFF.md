# Rivenn narration handoff

Rivenn records the narration; the animation team aligns the animation to it.

## Order

1. **Lock the script.** No recording sessions against a draft script.
2. **Rivenn records the raw voice.**
3. **Rivenn sends the voice file + the exact final script** to the team.
4. The team/agent transcribes the voice with **word-level timestamps** (`words.json`).
5. Cuts, camera, expressions, gestures and sound hits are timed to those words. In the bridge style, reactions normally land 0–3 frames before their word.
6. The voice is mixed over the original music and SFX, then the animation is rendered and QA'd.

The style is **narrator voice-over**, not character lip-sync.

## How to record

- One narrator, steady natural tone, reading the locked script.
- Raw voice only: **no music, no SFX, no reverb, no compression**.
- Preferred file: WAV, 48 kHz, 24-bit, mono or stereo.
- A clean high-quality MP3 is acceptable if WAV is not possible.
- Quiet room, no echo; keep the microphone level steady; avoid clipping.
- Keep natural pauses. If matching an existing cut is required, read to that runtime; otherwise record naturally and the team retimes.
- Read only the script. Do not add extra lines or spoken directions.

## Send with the voice

- `voice.wav` (or `.mp3`)
- The exact final script used in the recording
- One note: **match the existing cut time** or **record naturally and retime**

Do not send a transcript-only file or a voice track with music already mixed in. The team needs the raw voice to time the animation.

## Team's job after receiving it

- Transcribe with word timestamps and copy the voice file into `02_voice/`; put the timing file at `02_voice/words.json`.
- Check the transcription against the locked script and hand-fix timing where needed.
- Keyboard/timing/voice-over changes happen **before** the final render; later voice changes mean a new version and re-render.
- No captions or labels unless Rivenn explicitly asks to change that rule.
