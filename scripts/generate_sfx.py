"""Generate the sound effects: a soft clock tick/tock and a reveal chime for quizzes, and a
camera-style snap and a whoosh for the opening photo montage.

Everything is synthesized here, so the sounds can be used without any licence concerns.

Usage: python scripts/generate_sfx.py OUTPUT_DIR
"""

import os
import sys

import numpy as np
import soundfile as sf

SR = 48000


def tick(pitch: float) -> np.ndarray:
    t = np.arange(int(0.09 * SR)) / SR
    rng = np.random.default_rng(int(pitch))
    click = np.sin(2 * np.pi * pitch * t) * np.exp(-t * 90)
    click += 0.35 * rng.standard_normal(len(t)) * np.exp(-t * 400)
    return click / np.abs(click).max() * 0.8


def chime() -> np.ndarray:
    t = np.arange(int(1.6 * SR)) / SR
    out = np.zeros_like(t)
    # A bright major-sixth "ting": E6 and C#7 with inharmonic overtones, as on a small bell.
    for f, gain, decay in ((1318.5, 1.0, 2.6), (2217.5, 0.6, 3.2), (3520.0, 0.25, 5.0), (5274.0, 0.12, 7.0)):
        out += gain * np.sin(2 * np.pi * f * t) * np.exp(-t * decay)
    out *= np.minimum(1, t / 0.004)  # soften the attack
    return out / np.abs(out).max() * 0.8


def snap() -> np.ndarray:
    """A camera shutter: two short clicks with a soft low thump under the first."""
    t = np.arange(int(0.16 * SR)) / SR
    rng = np.random.default_rng(7)
    noise = rng.standard_normal(len(t))
    # Brighten the noise (first difference) so the clicks sound crisp rather than hissy.
    noise = np.diff(noise, prepend=0)
    out = noise * np.exp(-t * 260)
    second = int(0.045 * SR)
    out[second:] += 0.7 * noise[: len(t) - second] * np.exp(-t[: len(t) - second] * 320)
    out += 0.9 * np.sin(2 * np.pi * 110 * t) * np.exp(-t * 45)
    return out / np.abs(out).max() * 0.8


def whoosh() -> np.ndarray:
    """Air rushing past: noise through a low-pass filter that opens and closes."""
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    noise = np.random.default_rng(11).standard_normal(n)
    env = np.sin(np.pi * np.clip(t / 0.5, 0, 1)) ** 2
    cutoff = 300 + 3800 * env
    alpha = 1 - np.exp(-2 * np.pi * cutoff / SR)
    out = np.zeros(n)
    y = 0.0
    for i in range(n):
        y += alpha[i] * (noise[i] - y)
        out[i] = y
    out *= env
    return out / np.abs(out).max() * 0.7


def main(out_dir: str) -> None:
    os.makedirs(out_dir, exist_ok=True)
    sf.write(os.path.join(out_dir, "tick.wav"), tick(2100).astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "tock.wav"), tick(1500).astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "chime.wav"), chime().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "snap.wav"), snap().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "whoosh.wav"), whoosh().astype(np.float32), SR)


if __name__ == "__main__":
    main(sys.argv[1])
