#!/usr/bin/env python3
"""Erzeugt die PNG-App-Icons (Pfoten-Logo) nur mit der Python-Standardbibliothek.

Aufruf:  python3 tools/generate_icons.py
Schreibt: icons/icon-192.png, icons/icon-512.png,
          icons/icon-maskable-512.png, icons/apple-touch-icon.png
"""

import math
import os
import struct
import zlib

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "icons")

# Farben (RGB)
BG_TOP = (26, 13, 8)        # dunkles Braun
BG_BOTTOM = (69, 16, 16)    # dunkles Rot
PAW_DARK = (217, 119, 6)    # Bernstein
PAW_LIGHT = (253, 230, 138) # helles Gold
DOT = (239, 68, 68)         # roter Akzentpunkt


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def render(size, rounded, supersample=2):
    """Rendert das Icon als RGBA-Pixelliste. rounded=False -> volle Fläche
    (für maskable / Apple-Touch-Icon)."""
    s = size * supersample
    half = s / 2.0
    corner = s * 0.22 if rounded else 0.0

    # Pfotengeometrie: großer Ballen + 4 Zehen
    pad_cx, pad_cy = 0.50 * s, 0.64 * s
    pad_rx, pad_ry = 0.18 * s, 0.149 * s
    toes = [
        (0.285 * s, 0.425 * s, 0.070 * s),
        (0.428 * s, 0.336 * s, 0.076 * s),
        (0.572 * s, 0.336 * s, 0.076 * s),
        (0.715 * s, 0.425 * s, 0.070 * s),
    ]
    paw_top, paw_bottom = 0.26 * s, 0.79 * s
    dot_cx, dot_cy, dot_r = 0.79 * s, 0.21 * s, 0.043 * s

    def in_paw(x, y):
        if ((x - pad_cx) / pad_rx) ** 2 + ((y - pad_cy) / pad_ry) ** 2 <= 1.0:
            return True
        for tx, ty, tr in toes:
            if math.hypot(x - tx, y - ty) <= tr:
                return True
        return False

    pixels = bytearray()
    for py in range(size):
        for px in range(size):
            r = g = b = a = 0.0
            for sy in range(supersample):
                for sx in range(supersample):
                    x = px * supersample + sx + 0.5
                    y = py * supersample + sy + 0.5

                    # Abgerundetes Rechteck (Alpha)
                    if rounded:
                        qx = max(abs(x - half) - (half - corner), 0.0)
                        qy = max(abs(y - half) - (half - corner), 0.0)
                        if math.hypot(qx, qy) > corner:
                            continue  # transparent

                    # Hintergrund-Verlauf (diagonal)
                    t = (x + y) / (2.0 * s)
                    cr, cg, cb = lerp(BG_TOP, BG_BOTTOM, t)

                    # Roter Akzentpunkt
                    if math.hypot(x - dot_cx, y - dot_cy) < dot_r:
                        cr, cg, cb = DOT

                    # Pfote (Verlauf von Gold oben zu Bernstein unten)
                    if in_paw(x, y):
                        tt = (y - paw_top) / (paw_bottom - paw_top)
                        tt = min(max(tt, 0.0), 1.0)
                        cr, cg, cb = lerp(PAW_LIGHT, PAW_DARK, tt)

                    r += cr
                    g += cg
                    b += cb
                    a += 255.0

            n = supersample * supersample
            cov = a / (255.0 * n)  # Deckungsgrad fuer Kantenglaettung
            if cov > 0:
                pixels += bytes((int(r / (n * cov)), int(g / (n * cov)),
                                 int(b / (n * cov)), int(255 * cov)))
            else:
                pixels += b"\x00\x00\x00\x00"
    return bytes(pixels)


def write_png(path, size, rgba):
    def chunk(tag, data):
        block = tag + data
        return (struct.pack(">I", len(data)) + block +
                struct.pack(">I", zlib.crc32(block)))

    stride = size * 4
    raw = b"".join(b"\x00" + rgba[y * stride:(y + 1) * stride]
                   for y in range(size))
    png = (b"\x89PNG\r\n\x1a\n" +
           chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)) +
           chunk(b"IDAT", zlib.compress(raw, 9)) +
           chunk(b"IEND", b""))
    with open(path, "wb") as f:
        f.write(png)
    print(f"  {os.path.relpath(path)} ({size}x{size})")


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    print("Erzeuge Icons …")
    write_png(os.path.join(OUT_DIR, "icon-192.png"), 192, render(192, rounded=True))
    write_png(os.path.join(OUT_DIR, "icon-512.png"), 512, render(512, rounded=True))
    write_png(os.path.join(OUT_DIR, "icon-maskable-512.png"), 512,
              render(512, rounded=False))
    write_png(os.path.join(OUT_DIR, "apple-touch-icon.png"), 180,
              render(180, rounded=False))
    print("Fertig.")


if __name__ == "__main__":
    main()
