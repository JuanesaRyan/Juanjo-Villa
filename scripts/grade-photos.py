"""Colour-grade the villa photos into one consistent warm-tropical look.

    py -3 scripts/grade-photos.py            (Windows)   python3 scripts/grade-photos.py

Reads assets/photos-original/*.webp, writes public/images/villa/*.webp.
Only tonal edits (exposure, contrast, warmth, vibrance, sharpening) —
nothing is added to or removed from the scenes. Requires Pillow.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageOps, ImageStat

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "assets/photos-original", ROOT / "public/images/villa"

# Per-photo tweaks on top of the shared grade.
#   exposure: multiplier after balancing; warmth: 0 = neutral, 1 = full golden cast;
#   balance: pull mean luminance towards TARGET_MEAN; highlights: compress bright areas.
TWEAKS = {
    "bathroom-1": dict(exposure=0.94, balance=False, highlights=True, warmth=0.6),
    "bedroom-1": dict(warmth=0.2),  # timber wall is already warm
    "pool-2": dict(exposure=1.05),  # dusk shot: lift shadows slightly
}
TARGET_MEAN = 132  # mid-tone target for luminance
VIGNETTE = 0.16  # darkening at the corners, for depth


def grade(img: Image.Image, name: str) -> Image.Image:
    img = img.convert("RGB")
    t = {"exposure": 1.0, "balance": True, "highlights": False, "warmth": 1.0, **TWEAKS.get(name, {})}

    # 1. Gentle levels: stretch the histogram without shifting hue.
    img = ImageOps.autocontrast(img, cutoff=(0.4, 0.6), preserve_tone=True)

    # 2. Balance exposure towards a common mid-tone, clamped so no photo is pushed hard.
    factor = 1.0
    if t["balance"]:
        mean = ImageStat.Stat(img.convert("L")).mean[0]
        factor = max(0.9, min(1.12, TARGET_MEAN / mean))
    img = ImageEnhance.Brightness(img).enhance(factor * t["exposure"])
    if t["highlights"]:  # roll off blown window light instead of clipping it
        img = img.point(lambda v: v if v < 185 else int(185 + (v - 185) * 0.55))

    # 3. Warm, golden-hour cast: a touch more red, a touch less blue.
    r, g, b = img.split()
    w = t["warmth"]
    r = r.point(lambda v: min(255, int(v * (1 + 0.035 * w) + 2 * w)))
    b = b.point(lambda v: int(v * (1 - 0.05 * w)))
    img = Image.merge("RGB", (r, g, b))

    # 4. Richer greens and water, a little more depth, crisp detail.
    img = ImageEnhance.Color(img).enhance(1.14)
    img = ImageEnhance.Contrast(img).enhance(1.05)
    img = img.filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=3))

    # 5. Soft vignette: radial mask, dark at the corners only.
    mask = Image.radial_gradient("L").resize(img.size).point(lambda v: int(max(0, v - 90) * 255 / 165 * VIGNETTE))
    return Image.composite(Image.new("RGB", img.size, (30, 22, 16)), img, mask)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for src in sorted(SRC.glob("*.webp")):
        out = grade(Image.open(src), src.stem)
        out.save(OUT / src.name, "WEBP", quality=86, method=6)
        print(f"graded {src.name}")
