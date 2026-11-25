#!/usr/bin/env python3
"""Generate the Aceffut navigation crest and browser icons from the original JPEG."""

from math import hypot
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / "public/images/brand"
FAVICON = ROOT / "public/favicon"


def main():
    with Image.open(BRAND / "icon-acefut.jpg") as source:
        crest = source.convert("RGBA")

    # The measured edge separates the original round crest from its white glow.
    center_x, center_y, radius = 75.15, 72.9, 66.55
    alpha = Image.new("L", crest.size)
    alpha.putdata([
        round(255 * max(0, min(1, radius + 0.5 - hypot(
            x + 0.5 - center_x, y + 0.5 - center_y
        ))))
        for y in range(crest.height)
        for x in range(crest.width)
    ])
    crest.putalpha(alpha)
    crest = crest.crop((7, 5, 143, 141))
    crest.save(BRAND / "aceff-crest-v2.webp", lossless=True, method=6)

    FAVICON.mkdir(exist_ok=True)
    crest.save(
        FAVICON / "aceff-crest-v2.ico",
        sizes=[(16, 16), (32, 32), (48, 48)]
    )
    crest.resize((32, 32), Image.Resampling.LANCZOS).save(
        FAVICON / "aceff-crest-32-v2.png", optimize=True
    )

    # Apple home-screen icons use an opaque background and platform masking.
    touch_icon = Image.new("RGB", (180, 180), "#f2efec")
    inset_crest = crest.resize((148, 148), Image.Resampling.LANCZOS)
    touch_icon.paste(inset_crest, (16, 16), inset_crest)
    touch_icon.save(FAVICON / "aceff-apple-touch-v2.png", optimize=True)


if __name__ == "__main__":
    main()
