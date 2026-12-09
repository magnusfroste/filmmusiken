#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Filmmusiken: mörkblå ruta med en gul cirkel och en
ljus play-triangel (filmduken), inga bokstäver, inga tunna streck."""
from PIL import Image, ImageDraw

BLUE = (47, 93, 124, 255)
DARK = (27, 40, 51, 255)
GOLD = (232, 181, 58, 255)
CREAM = (253, 248, 236, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=BLUE)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=BLUE)
    k = S * safe
    m = (S - k) / 2
    # filmduk: mörk rektangel med ljus play-triangel
    d.rounded_rectangle([m + k * 0.10, m + k * 0.18, m + k * 0.90, m + k * 0.82],
                        radius=int(k * 0.07), fill=DARK)
    d.rounded_rectangle([m + k * 0.15, m + k * 0.23, m + k * 0.85, m + k * 0.77],
                        radius=int(k * 0.04), fill=CREAM)
    # play-triangel
    d.polygon([(m + k * 0.42, m + k * 0.34), (m + k * 0.42, m + k * 0.66),
               (m + k * 0.68, m + k * 0.50)], fill=GOLD)
    # not-prick i hörnet, stor nog att synas i 48 px
    d.ellipse([m + k * 0.70, m + k * 0.66, m + k * 0.84, m + k * 0.80], fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


icon(512).save("public/icon-512.png")
icon(192).save("public/icon-192.png")
icon(180, full_bleed=True).save("public/apple-touch-icon.png")
icon(48).save("public/favicon-48.png")
icon(512, full_bleed=True, safe=0.8).save("public/icon-maskable-512.png")
icon(192, full_bleed=True, safe=0.8).save("public/icon-maskable-192.png")

# favicon.svg i samma stil
svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Filmmusiken">
<rect width="100" height="100" rx="22" fill="#2f5d7c"/>
<rect x="12" y="20" width="76" height="60" rx="7" fill="#1b2833"/>
<rect x="17" y="25" width="66" height="50" rx="4" fill="#fdf8ec"/>
<path d="M42 34 L42 66 L68 50 Z" fill="#e8b53a"/>
<circle cx="76" cy="72" r="7" fill="#e8b53a"/>
</svg>
"""
open("public/favicon.svg", "w", encoding="utf-8").write(svg)
print("ikoner skrivna")
