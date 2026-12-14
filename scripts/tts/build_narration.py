"""build_narration.py VOICE SPEC.json SPEED OUT_WAV OUT_TIMING_TS [CACHE_DIR]

VOICE is either a reference recording (cloned with PocketTTS) or "kokoro:<speaker id>" for a
stock Kokoro voice. Speaks every sentence of SPEC in that voice, joins them scene by scene,
speeds the whole narration up by SPEED (pitch kept) and writes a TypeScript timing module:
per scene its length and narration slice, and cue times (seconds into the scene) estimated
from where each cue phrase sits in its sentence. A sentence "<pause 1.2>" is 1.2 s of silence.

Needs `pip install sherpa-onnx soundfile numpy` and, in $TTS_MODELS (default ./models), the
sherpa-onnx model archives kokoro-multi-lang-v1_0 and/or sherpa-onnx-pocket-tts-int8-2026-01-26
from https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models. Run it from the repo root
(it calls `npx remotion ffmpeg`). Words missing from Kokoro's dictionary go in
kokoro-extra-lexicon.txt; the log lists any that were skipped ("OOV word skipped").
"""
import json, os, subprocess, sys
from pathlib import Path
import numpy as np, sherpa_onnx, soundfile as sf

ref_path, spec_path, speed, out_wav, out_ts = sys.argv[1], sys.argv[2], float(sys.argv[3]), Path(sys.argv[4]), Path(sys.argv[5])
cache = Path(sys.argv[6]) if len(sys.argv) > 6 else Path(out_wav).with_suffix("") .parent / "tts-cache"
cache.mkdir(parents=True, exist_ok=True)
spec = json.loads(Path(spec_path).read_text())
MODELS = Path(os.environ.get("TTS_MODELS", "models")).resolve()
KOKORO = ref_path.startswith("kokoro:")
if KOKORO:
    K = MODELS / "kokoro-multi-lang-v1_0"
    extra = Path(__file__).resolve().parent / "kokoro-extra-lexicon.txt"
    tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
        kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=str(K / "model.onnx"), voices=str(K / "voices.bin"),
            tokens=str(K / "tokens.txt"), lexicon=f"{extra},{K / 'lexicon-us-en.txt'}", lang="en-us"),
        num_threads=4, provider="cpu")))
    sid = int(ref_path.split(":")[1])
else:
    M = MODELS / "sherpa-onnx-pocket-tts-int8-2026-01-26"
    tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
        pocket=sherpa_onnx.OfflineTtsPocketModelConfig(
            lm_flow=str(M / "lm_flow.int8.onnx"), lm_main=str(M / "lm_main.int8.onnx"), encoder=str(M / "encoder.onnx"),
            decoder=str(M / "decoder.int8.onnx"), text_conditioner=str(M / "text_conditioner.onnx"),
            vocab_json=str(M / "vocab.json"), token_scores_json=str(M / "token_scores.json")),
        num_threads=4, provider="cpu")))
    ref, ref_sr = sf.read(ref_path, dtype="float32")
    if ref.ndim > 1: ref = ref.mean(axis=1)

# Spoken forms for the stock voice's dictionary: years and numbers as words.
SPOKEN = {"2024": "twenty twenty-four", "2025": "twenty twenty-five", "2026": "twenty twenty-six", "Grok 3": "Grok three"}
def spoken(text):
    if not KOKORO: return text
    for k, v in SPOKEN.items(): text = text.replace(k, v)
    return text

SR = 24000; GAP = 0.3; SCENE_GAP = 0.6

def trim(x, thr=0.01, pad=0.04):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    a, b = max(0, idx[0] - int(pad * SR)), min(len(x), idx[-1] + int(pad * SR))
    return x[a:b]

def speak(text, key):
    # "<pause 1.2>" is silence (before the speed-up), e.g. time to recall a word on a flashcard.
    if text.startswith("<pause"):
        return np.zeros(int(float(text[6:-1]) * SR), np.float32)
    f = cache / f"{key}.wav"
    if not f.exists():
        cfg = sherpa_onnx.GenerationConfig()
        if KOKORO: cfg.sid = sid; cfg.speed = 1.0
        else: cfg.reference_audio = ref; cfg.reference_sample_rate = ref_sr; cfg.num_steps = 8
        audio = tts.generate(spoken(text), cfg)
        assert audio.sample_rate == SR, audio.sample_rate
        sf.write(f, trim(np.asarray(audio.samples, dtype=np.float32)), SR, subtype="FLOAT")
        print(f"  spoke {key}: {text[:60]}", flush=True)
    return sf.read(f, dtype="float32")[0]

def cue_offset(sentence, dur, phrase):
    if phrase == "@end": return dur
    i = sentence.find(phrase)
    assert i >= 0, (phrase, sentence)
    return dur * i / len(sentence)

chunks, timing, pos = [], {}, 0.0
for scene in spec["scenes"]:
    parts, starts, t = [], [], 0.0
    for k, sentence in enumerate(scene["sentences"]):
        a = speak(sentence, f"{scene['id']}-{k}")
        if parts: parts.append(np.zeros(int(GAP * SR), np.float32)); t += GAP
        starts.append((t, len(a) / SR)); parts.append(a); t += len(a) / SR
    voice = np.concatenate(parts)
    cues = {name: starts[k][0] + cue_offset(scene["sentences"][k], starts[k][1], phrase) for name, (k, phrase) in scene.get("cues", {}).items()}
    dur = len(voice) / SR
    timing[scene["id"]] = {"from": pos, "to": pos + dur, "cues": cues, "lead": scene["lead"], "tail": scene["tail"]}
    chunks += [voice, np.zeros(int(SCENE_GAP * SR), np.float32)]; pos += dur + SCENE_GAP

full = np.concatenate(chunks); full *= 0.89 / max(1e-6, np.abs(full).max())
raw = out_wav.with_suffix(".raw.wav"); sf.write(raw, full, SR, subtype="PCM_16")
subprocess.run(["npx", "remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", f"atempo={speed}", "-ar", "48000", str(out_wav)], check=True)
raw.unlink()

r = lambda x: round(x, 2)
lines = ["// Generated by build_narration.py with the narration: do not edit by hand.",
         f"// Narration sped up {speed}x. Times are seconds; cues are seconds into their scene.",
         "export const TIMING = {"]
for sid, s in timing.items():
    f, to = s["from"] / speed, s["to"] / speed
    cues = ", ".join(f'"{k}": {r(s["lead"] + v / speed)}' for k, v in s["cues"].items())
    lines.append(f'  "{sid}": {{ seconds: {r(s["lead"] + to - f + s["tail"])}, voice: {{ from: {r(f)}, to: {r(to)}, at: {s["lead"]} }}, cues: {{ {cues} }} }},')
lines.append("} as const;\n")
out_ts.write_text("\n".join(lines))
total = sum(s["lead"] + (s["to"] - s["from"]) / speed + s["tail"] for s in timing.values())
print(f"narration {len(full)/SR/speed:.1f}s, video {total:.1f}s -> {out_wav}, {out_ts}")
