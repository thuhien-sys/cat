"""Generate the sound effects: a soft clock tick/tock and a reveal chime for quizzes, a
camera-style snap and a whoosh for the opening photo montage, and an impact boom, a word pop
and a riser for the opening hooks, a paper tear for the calendar hook, and a phone buzz and a
plain ringtone for the notification hook.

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


def boom() -> np.ndarray:
    """An impact: a pitch-dropping sub thump with a short burst of filtered noise on top."""
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    freq = 40 + 110 * np.exp(-t * 18)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    out = np.sin(phase) * np.exp(-t * 5.5)
    noise = np.random.default_rng(5).standard_normal(n)
    lp = np.zeros(n)
    y = 0.0
    for i in range(n):
        y += 0.12 * (noise[i] - y)
        lp[i] = y
    out += 1.6 * lp * np.exp(-t * 28)
    out *= np.minimum(1, t / 0.002)
    out = np.tanh(out * 1.6)
    return out / np.abs(out).max() * 0.85


def pop() -> np.ndarray:
    """A short bubbly pop for words appearing: a fast upward sine sweep."""
    n = int(0.07 * SR)
    t = np.arange(n) / SR
    freq = 380 + 900 * t / t[-1]
    out = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 55)
    out *= np.minimum(1, t / 0.002)
    return out / np.abs(out).max() * 0.6


def riser() -> np.ndarray:
    """Tension building up: noise and a tone that both rise over a second and stop dead."""
    n = int(1.1 * SR)
    t = np.arange(n) / SR
    env = (t / t[-1]) ** 2
    freq = 220 + 900 * (t / t[-1]) ** 2
    tone = np.sin(2 * np.pi * np.cumsum(freq) / SR)
    noise = np.random.default_rng(13).standard_normal(n)
    hp = np.diff(noise, prepend=0)
    out = (0.5 * tone + 0.35 * hp) * env
    out[-int(0.01 * SR):] *= np.linspace(1, 0, int(0.01 * SR))
    return out / np.abs(out).max() * 0.6


def tear() -> np.ndarray:
    """A calendar page torn off: a fast run of paper crackles that swells and fades."""
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(17)
    noise = np.diff(rng.standard_normal(n), prepend=0)  # bright, papery
    grains = np.zeros(n)
    for start in np.sort(rng.uniform(0, 0.28, 46)):
        i = int(start * SR)
        m = min(n - i, int(0.006 * SR))
        grains[i:i + m] += rng.uniform(0.4, 1.0) * np.exp(-np.arange(m) / (0.0015 * SR))
    env = np.sin(np.pi * np.clip(t / 0.3, 0, 1)) ** 0.6
    out = noise * (0.25 + grains) * env
    return out / np.abs(out).max() * 0.6


def buzz() -> np.ndarray:
    """A phone vibrating on a table: two short low buzzes."""
    t = np.arange(int(0.75 * SR)) / SR
    hum = np.sign(np.sin(2 * np.pi * 165 * t)) * 0.5 + np.sin(2 * np.pi * 330 * t) * 0.5
    gate = ((t < 0.22) | ((t > 0.34) & (t < 0.56))).astype(float)
    soft = np.convolve(gate, np.ones(240) / 240, mode="same")  # no clicks at the edges
    rattle = 1 + 0.3 * np.sin(2 * np.pi * 31 * t)
    out = hum * soft * rattle
    return out / np.abs(out).max() * 0.5


def ring() -> np.ndarray:
    """A plain ringtone, not any phone maker's: three soft bell notes going up, played twice."""
    t = np.arange(int(1.9 * SR)) / SR
    out = np.zeros_like(t)
    notes = (1046.5, 1318.5, 1568.0)  # C6, E6, G6
    for rep in range(2):
        for k, f in enumerate(notes):
            start = rep * 0.9 + k * 0.14
            tt = t - start
            on = tt >= 0
            env = np.where(on, np.exp(-np.clip(tt, 0, None) * 6) * np.minimum(1, np.clip(tt, 0, None) / 0.005), 0)
            out += env * (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt))
    return out / np.abs(out).max() * 0.6


def main(out_dir: str) -> None:
    os.makedirs(out_dir, exist_ok=True)
    sf.write(os.path.join(out_dir, "tick.wav"), tick(2100).astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "tock.wav"), tick(1500).astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "chime.wav"), chime().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "snap.wav"), snap().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "whoosh.wav"), whoosh().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "boom.wav"), boom().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "pop.wav"), pop().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "riser.wav"), riser().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "tear.wav"), tear().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "buzz.wav"), buzz().astype(np.float32), SR)
    sf.write(os.path.join(out_dir, "ring.wav"), ring().astype(np.float32), SR)


if __name__ == "__main__":
    main(sys.argv[1])
