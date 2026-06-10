#!/usr/bin/env python3
"""Erzeugt die PNG-App-Icons (Blatt-Logo) nur mit der Python-Standardbibliothek.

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
BG_TOP = (14, 26, 46)      # dunkles Blau
BG_BOTTOM = (16, 51, 31)   # dunkles Grün
LEAF_DARK = (22, 163, 74)
LEAF_LIGHT = (134, 239, 172)
RIB = (11, 18, 32)
SUN = (251, 191, 36)


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def render(size, rounded, supersample=2):
    """Rendert das Icon als RGBA-Pixelliste. rounded=False -> volle Fläche
    (für maskable / Apple-Touch-Icon)."""
    s = size * supersample
    half = s / 2.0
    corner = s * 0.22 if rounded else 0.0

    # Blattgeometrie (im gedrehten Koordinatensystem, 45 Grad)
    angle = math.radians(45)
    cos_a, sin_a = math.cos(angle), math.sin(angle)
    leaf_len = s * 0.62          # Länge der Blattachse
    leaf_width = s * 0.20        # halbe maximale Breite
    rib_w = s * 0.009
    sun_cx, sun_cy, sun_r = s * 0.77, s * 0.23, s * 0.052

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

                    # Sonne
                    if math.hypot(x - sun_cx, y - sun_cy) < sun_r:
                        cr, cg, cb = SUN

                    # In Blatt-Koordinaten drehen (u = Achse, v = quer)
                    dx, dy = x - half, y - half
                    u = dx * sin_a + dy * cos_a   # entlang der Achse
                    v = dx * cos_a - dy * sin_a   # quer zur Achse

                    if abs(u) <= leaf_len / 2.0:
                        un = 2.0 * u / leaf_len           # -1 .. 1
                        edge = leaf_width * (1.0 - un * un)
                        if abs(v) <= edge:
                            tt = (un + 1.0) / 2.0
                            cr, cg, cb = lerp(LEAF_DARK, LEAF_LIGHT, tt)
                            # Mittelrippe
                            if abs(v) <= rib_w and abs(un) < 0.82:
                                cr, cg, cb = RIB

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
