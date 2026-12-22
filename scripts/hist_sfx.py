"""Background sound for the history series, made from scratch (no downloaded audio).

Usage: python scripts/hist_sfx.py [out_dir]   (default public/history/sfx)
Writes night.wav (night forest drone + crickets), tanpura.wav (tanpura-style drone),
whoosh.wav (tiger leap) and hit.wav (impact under the white flash).
"""
import sys, wave, pathlib
import numpy as np

SR = 22050
rs = np.random.default_rng(7)


def save(path, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def lowpass(x, a):
    # one-pole low-pass; a in (0,1], smaller = darker
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


def fade(x, fi=1.5, fo=2.0):
    n = len(x)
    e = np.ones(n)
    a, b = int(fi * SR), int(fo * SR)
    e[:a] = np.linspace(0, 1, a)
    e[-b:] = np.linspace(1, 0, b)
    return x * e


def night(sec=45):
    t = np.arange(int(sec * SR)) / SR
    lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t)
    drone = (np.sin(2 * np.pi * 55 * t) + 0.6 * np.sin(2 * np.pi * 82.4 * t) + 0.35 * np.sin(2 * np.pi * 110.3 * t)) * lfo
    wind = lowpass(rs.standard_normal(len(t)), 0.02) * 6 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.05 * t + 1))
    crick = np.zeros(len(t))
    pos = 0.3
    while pos < sec - 1:
        n = int(0.18 * SR)
        s = int(pos * SR)
        tt = np.arange(n) / SR
        burst = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 32 * tt) > 0.2) * np.hanning(n)
        crick[s : s + n] += burst * (0.5 + 0.5 * rs.random())
        pos += 0.55 + rs.random() * 0.9
    return fade(0.55 * drone + 0.5 * wind + 0.06 * crick)


def pluck(freq, dur, decay=0.9965):
    n = int(dur * SR)
    p = int(SR / freq)
    buf = rs.uniform(-1, 1, p)
    out = np.empty(n)
    for i in range(n):
        j = i % p
        v = buf[j]
        out[i] = v
        buf[j] = decay * 0.5 * (v + buf[(j + 1) % p])
    return np.tanh(2.2 * out)  # a little buzz, like the tanpura's jawari


def tanpura(sec=100):
    n = int(sec * SR)
    out = np.zeros(n)
    notes = [98.0, 130.81, 130.81, 65.41]  # Pa, Sa, Sa, lower Sa
    cache = {f: pluck(f, 4.0) for f in set(notes)}
    pos, k = 0.0, 0
    while pos < sec - 0.5:
        s = int(pos * SR)
        x = cache[notes[k % 4]]
        e = min(len(x), n - s)
        out[s : s + e] += x[:e] * (0.8 + 0.2 * rs.random())
        pos += 1.05
        k += 1
    return fade(lowpass(out, 0.35), 2.0, 2.5)


def whoosh(sec=1.4):
    n = int(sec * SR)
    noise = rs.standard_normal(n)
    env = np.sin(np.linspace(0, np.pi, n)) ** 2
    y = np.zeros(n)
    acc = 0.0
    for i in range(n):
        a = 0.02 + 0.25 * (i / n)
        acc += a * (noise[i] - acc)
        y[i] = acc
    return y * env


def hit(sec=2.5):
    t = np.arange(int(sec * SR)) / SR
    f = 38 + 40 * np.exp(-t * 8)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    snap = lowpass(rs.standard_normal(len(t)), 0.3) * np.exp(-t * 18)
    return body + 0.6 * snap


if __name__ == "__main__":
    out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "public/history/sfx")
    out.mkdir(parents=True, exist_ok=True)
    for name, fn in [("night", night), ("tanpura", tanpura), ("whoosh", whoosh), ("hit", hit)]:
        save(out / f"{name}.wav", fn())
        print("wrote", out / f"{name}.wav")
