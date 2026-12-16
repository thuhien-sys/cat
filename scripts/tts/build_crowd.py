"""build_crowd.py OUT_WAV [SECONDS]

A press-room bed for hooks: the murmur of a crowd and a few photographers calling out, as at a
signing or a handshake. Every voice is a stock Kokoro speaker reading made-up lines, mixed
low, muffled and in a reverberant room, so the sound has no licence concerns and no real
person's words in it.

Needs the same models as build_narration.py ($TTS_MODELS/kokoro-multi-lang-v1_0). Writes
mono 48 kHz.
"""
import os, sys
from pathlib import Path
import numpy as np, sherpa_onnx, soundfile as sf

out_wav = Path(sys.argv[1])
seconds = float(sys.argv[2]) if len(sys.argv) > 2 else 5.0
K = Path(os.environ.get("TTS_MODELS", "models")).resolve() / "kokoro-multi-lang-v1_0"
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=str(K / "model.onnx"), voices=str(K / "voices.bin"),
        tokens=str(K / "tokens.txt"), lexicon=str(K / "lexicon-us-en.txt"), lang="en-us"),
    num_threads=4, provider="cpu")))
TTS_SR, SR = 24000, 48000
rng = np.random.default_rng(16)

# Background chatter: long enough to overlap, never heard clearly.
MURMUR = [
    "I think they will start in a minute, the room is almost full now.",
    "Did you get the schedule for the afternoon session yet?",
    "We should move closer to the front, the light is better there.",
    "They said the statement would be ready right after the meeting.",
    "My editor wants the pictures in the next twenty minutes.",
    "It is much bigger than the last time we were here.",
    "Can you hear anything from the back of the room?",
    "I have been waiting here since early this morning.",
    "The car was late again, so I almost missed the start.",
    "Let me check the battery before they come in.",
    "Everyone is talking about the numbers from last month.",
    "This is going to be on every front page tomorrow.",
    "We need one good picture and then we can go.",
    "The other room was closed, so they moved everyone here.",
]
# Photographers calling out, a little closer.
SHOUTS = ["Over here, please!", "One more!", "Look this way!", "Hold it right there!", "Right here, thank you!"]


def speak(text, sid, speed):
    cfg = sherpa_onnx.GenerationConfig()
    cfg.sid = sid
    cfg.speed = speed
    audio = tts.generate(text, cfg)
    x = np.asarray(audio.samples, dtype=np.float32)
    # Resample to 48 kHz with a random pitch shift, so the same speaker never sounds twice alike.
    shift = rng.uniform(0.92, 1.08)
    n = int(len(x) * SR / TTS_SR / shift)
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)


def lowpass(x, cutoff):
    a = 1 - np.exp(-2 * np.pi * cutoff / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


def fft_convolve(x, h):
    n = len(x) + len(h) - 1
    size = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(h, size), size)[:n]


def room(x, seconds=0.7, wet=0.45):
    t = np.arange(int(seconds * SR)) / SR
    ir = rng.standard_normal(len(t)) * np.exp(-t * 7)
    ir[0] = 0
    ir /= np.sqrt((ir ** 2).sum())
    return (1 - wet) * x + wet * fft_convolve(x, ir)[: len(x)]


n = int(seconds * SR)
murmur = np.zeros(n + SR * 6)
english_speakers = list(range(0, 28))
for i, line in enumerate(MURMUR):
    v = speak(line, int(rng.choice(english_speakers)), rng.uniform(1.0, 1.3))
    start = int(rng.uniform(-1.5, seconds - 0.5) * SR)
    a, b = max(0, start), start + len(v)
    murmur[a:b] += v[a - start :] * rng.uniform(0.5, 1.0)
    print(f"  murmur {i + 1}/{len(MURMUR)}", flush=True)
murmur = lowpass(murmur[:n], 1800)

shouts = np.zeros(n + SR * 3)
for i, line in enumerate(SHOUTS):
    v = speak(line, int(rng.choice(english_speakers)), rng.uniform(1.1, 1.3))
    start = int((0.15 + i * (seconds - 1.2) / len(SHOUTS) + rng.uniform(-0.15, 0.15)) * SR)
    shouts[start : start + len(v)] += v * rng.uniform(0.6, 0.9)
    print(f"  shout {i + 1}/{len(SHOUTS)}", flush=True)
shouts = lowpass(shouts[:n], 3500)

# Room tone: soft low rumble of air conditioning and shuffling.
tone = lowpass(rng.standard_normal(n), 400) * 0.6

mix = room(0.55 * murmur / (np.abs(murmur).max() + 1e-9) + 0.45 * shouts / (np.abs(shouts).max() + 1e-9) + tone * 0.15)
t = np.arange(n) / SR
mix *= np.minimum(1, t / 0.08) * np.clip((seconds - t) / 1.2, 0, 1)
mix = mix / np.abs(mix).max() * 0.8
out_wav.parent.mkdir(parents=True, exist_ok=True)
sf.write(out_wav, mix.astype(np.float32), SR)
print(f"wrote {out_wav} ({seconds:.1f} s)")
