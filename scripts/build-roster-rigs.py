"""Build the roster's cropped part atlases from the original transparent artwork.

Coordinates are tenths of the original canvas. Polygons follow visible overlap
edges. The holding hand stays on the same bone as its prop unless a prop can
move around a separate grip without leaving duplicate fingers or blade edges.
Requires Pillow, NumPy and SciPy. Run from the repository root.
"""

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt as distance

ART = Path("public/assets/characters/illustration")
OUTPUT = Path("public/assets/characters/roster-rigs")

# Part: bone, joint, visible outline. Draw order is back to front.
ROLES = {
    "warrior": ("warrior.webp", [
        ("head", (5.0, 2.0), [(3.9,0),(5.8,0),(6.0,1.71),(5.68,1.88),(5.43,2.0),(4.80,2.16),(4.42,2.05),(4.29,1.81),(3.92,1.72)]),
        ("armR", (6.15, 2.72), [
            (6.03,2.34),(6.51,2.21),(9.05,2.08),(9.05,4.75),
            (8.60,5.30),(8.25,6.50),(8.02,7.90),(7.82,9.35),(7.15,9.50),
            (6.95,9.10),(6.94,8.55),(7.06,7.60),(7.20,6.60),(7.32,5.60),
            (7.38,4.88),(6.86,4.35),(6.86,3.90),(6.68,3.88),(6.35,3.98),
            (6.10,3.71),(6.22,3.53),(6.01,3.10)
        ]),
    ]),
    "mage": ("Mage.png", [
        ("head", (5.05, 2.16), [(3.79,0),(6.22,0),(6.25,1.88),(5.63,2.27),(5.03,2.42),(4.47,2.28),(3.85,1.89)]),
        ("armL", (3.38, 3.27), [(0.9,1.18),(3.2,1.24),(3.70,2.88),(3.65,3.45),(3.50,3.91),(3.20,4.15),(2.68,4.98),(1.24,5.15)]),
        ("armR", (6.69, 3.14), [(6.88,1.29),(9.72,1.15),(9.7,5.31),(7.43,5.28),(7.09,4.55),(6.80,4.03),(6.49,3.31),(6.52,2.90)]),
    ]),
    "archer": ("Acher.png", [
        ("head", (5.06, 2.04), [(3.80,0),(6.31,0),(6.37,1.79),(5.75,2.04),(5.53,2.06),(4.85,1.96),(4.56,1.80),(4.05,1.71)]),
        ("armR", (6.25, 3.69), [(8.20,1.25),(9.85,1.25),(9.75,7.05),(6.35,6.80),(5.95,5.35),(6.85,4.95),(6.44,4.68),(6.05,4.08),(6.16,3.61),(6.42,3.72),(6.60,3.99),(6.90,4.39)]),
    ]),
    "assassin": ("Assassin.png", [
        ("head", (5.45, 2.03), [(4.13,0),(6.23,0),(6.31,2.00),(5.74,2.15),(5.39,2.24),(4.92,2.21),(4.57,2.05),(4.18,1.99)]),
        ("armL", (3.91, 3.74), [(3.58,2.94),(4.15,3.11),(4.02,4.17),(3.87,4.52),(3.81,5.02),(3.49,5.51),(2.80,5.55),(1.18,4.52),(1.17,3.91),(3.10,4.18)]),
    ]),
    "bard": ("Bard.png", [
        ("head", (5.08, 2.29), [(3.52,0),(6.89,0),(6.80,2.06),(5.96,2.31),(5.54,2.46),(5.14,2.56),(4.73,2.39),(4.72,2.30),(3.62,2.18)]),
        ("armL", (3.43, 3.51), [(2.54,3.12),(3.34,3.12),(3.75,3.43),(4.29,3.50),(4.52,3.64),(4.45,3.93),(4.18,4.04),(3.71,3.89),(3.45,4.38),(2.70,4.50)]),
    ]),
    "alchemist": ("Alchemist.png", [
        ("head", (5.20, 2.12), [(4.1,0),(6.20,0),(6.19,1.86),(5.67,2.15),(5.41,2.28),(4.96,2.20),(4.70,2.04),(4.22,1.83)]),
        ("armR", (6.37, 3.49), [(6.67,0.40),(8.5,0.35),(8.44,3.95),(7.13,4.10),(6.45,3.93),(6.34,3.64),(6.49,3.31),(6.72,3.27)]),
    ]),
    "druid": ("Druid.png", [
        ("head", (4.33, 2.35), [(2.51,0),(5.76,0),(5.95,2.35),(5.73,2.62),(5.02,2.44),(4.41,2.58),(3.91,2.60),(3.64,2.48),(3.34,2.64),(2.82,2.53)]),
        ("armR", (5.93, 4.15), [(5.62,3.53),(5.91,3.39),(6.27,3.73),(6.45,4.30),(6.49,4.61),(6.98,5.04),(7.17,5.34),(6.97,5.55),(6.64,5.45),(6.23,5.14),(6.03,4.78),(5.76,4.37)]),
    ]),
    "paladin": ("Paladin.png", [
        ("head", (5.1, 1.52), [(4.13, 0), (5.83, 0), (5.84, 1.32), (5.63, 1.46), (5.41, 1.55), (4.89, 1.55), (4.5, 1.44), (4.11, 1.38)]),
    ]),
    "gladiator": ("gladiator-roster.png", [
        ("head", (5.02, 2.3), [(4.15, 0), (5.8, 0), (5.82, 2.14), (5.56, 2.23), (5.33, 2.38), (5.0, 2.44), (4.62, 2.4), (4.39, 2.25), (4.24, 2.08)]),
    ]),
    "stargazer": ("Stargazer.png", [
        ("head", (4.98, 1.98), [(3.77, 0), (6.37, 0), (6.37, 1.78), (5.94, 1.93), (5.54, 2.03), (5.09, 2.1), (4.64, 2.05), (4.28, 1.96), (3.94, 1.98)]),
    ]),
    "dreamweaver": ("Dreamweaver.png", [
        ("head", (4.99, 2.71), [(3.54,0),(6.45,0),(6.68,2.83),(6.19,3.06),(5.81,2.92),(5.44,2.66),(4.82,2.68),(4.45,2.76),(3.94,2.92),(3.44,2.75)]),
        ("armR", (6.31, 4.03), [(5.13,3.00),(5.53,2.82),(6.45,3.29),(6.55,3.63),(6.76,4.00),(6.75,4.68),(6.16,4.71),(5.84,4.19),(5.59,3.82),(5.24,3.47)]),
        ("armL", (3.70, 3.69), [(3.35,2.45),(4.35,2.24),(4.81,2.40),(4.82,2.73),(4.56,3.03),(4.52,3.48),(4.21,3.94),(3.75,4.52),(3.34,4.40)]),
    ]),
    "samurai": ("Samurai.png", [
        ("head", (5.28, 2.28), [(5.02,0.45),(5.85,0.28),(7.15,0.45),(7.15,1.88),(6.20,1.98),(5.90,1.82),(5.68,2.14),(5.28,2.34),(5.02,2.18),(5.02,1.35)]),
    ]),
    "sage": ("Sage.png", [
        ("head", (5.20, 1.70), [(4.30, 0.25), (6.15, 0.25), (6.15, 1.18), (5.84, 1.32), (5.68, 1.42), (5.54, 1.60), (5.38, 1.74), (5.20, 1.79), (5.00, 1.75), (4.82, 1.63), (4.72, 1.46), (4.65, 1.34), (4.48, 1.28), (4.30, 1.10)]),
        ("armL", (3.44, 2.34), [(3.05, 1.25), (4.04, 1.25), (4.04, 1.78), (3.92, 1.96), (3.78, 2.12), (3.72, 2.32), (3.55, 2.41), (3.30, 2.39), (3.18, 2.26), (3.12, 2.04), (3.08, 1.72)]),
    ]),
    "augur": ("Augur.png", [
        ("head", (5.05, 2.42), [(3.42,0),(6.53,0),(6.89,2.24),(6.55,2.67),(5.87,2.52),(5.40,2.55),(4.65,2.54),(4.24,2.57),(3.45,2.69),(3.18,2.42)]),
        ("armR", (6.46, 3.84), [(5.63,2.83),(6.38,2.97),(6.92,3.25),(7.11,3.86),(7.06,4.28),(6.44,4.33),(6.17,3.90),(5.80,3.69),(5.46,3.34)]),
    ]),
    "onmyoji": ("Onmyoji.png", [
        ("head", (5.34, 1.58), [(4.1, 0), (6.02, 0), (6.02, 1.34), (5.76, 1.4), (5.54, 1.52), (5.22, 1.67), (4.95, 1.56), (4.59, 1.37), (4.23, 1.28)]),
        ("armL", (4.05, 2.77), [(1.56, 0.35), (4.29, 0.35), (4.35, 1.57), (4.38, 1.99), (4.16, 2.26), (4.04, 2.73), (3.91, 3.24), (3.76, 3.56), (3.7, 4.05), (3.42, 4.52), (3.21, 4.9), (2.6, 5.69), (1.91, 5.73)]),
    ]),
}


def polygon(size, points):
    mask = Image.new("1", size)
    ImageDraw.Draw(mask).polygon([(round(x * size[0] / 10), round(y * size[1] / 10))
                                  for x, y in points], fill=1)
    return np.asarray(mask)


def crop(pixels, mask):
    rgba = pixels.copy()
    rgba[~mask] = 0
    image = Image.fromarray(rgba)
    bounds = image.getbbox()
    return image.crop(bounds), list(bounds[:2])


def build(role, source, definitions):
    image = Image.open(ART / source).convert("RGBA")
    image.thumbnail((1080, 1440), Image.Resampling.LANCZOS)
    width, height = image.size
    rgba = np.asarray(image)
    visible = rgba[:, :, 3] != 0
    remaining = visible.copy()
    parts = []
    for bone, joint, outline in reversed(definitions):
        mask = remaining & polygon(image.size, outline)
        assert mask.any(), (role, bone)
        parts.append((bone, joint, *crop(rgba, mask)))
        remaining &= ~mask

    # Generate the paint hidden just inside each overlap from nearby visible
    # body pixels. Limit its reach to interior joints and retain original alpha
    # along the exterior silhouette. At rest the authored cuts own every pixel.
    depth = distance(visible)
    gap_mask = visible & ~remaining
    spread, nearest = distance(~remaining, return_indices=True)
    # Only fill underpaint near actual body contact (nearest remaining pixel must be close),
    # never along freestanding detached weapons like the warrior's greatsword blade.
    near_body = distance(~remaining) < 27
    if role == "warrior":
        # Keep freestanding blade void transparent below the hand/wrist (y > 41% of canvas)
        yy = np.arange(height)[:, None]
        xx = np.arange(width)[None, :]
        sword_void = (yy > height * 0.41) & (xx > width * 0.66)
        underpaint = gap_mask & near_body & (depth > 6) & (rgba[:, :, 3] == 255) & ~sword_void
    else:
        underpaint = gap_mask & near_body & (depth > 6) & (rgba[:, :, 3] == 255)
    body = rgba.copy()
    body[underpaint, :3] = rgba[nearest[0][underpaint], nearest[1][underpaint], :3]
    parts.append(("body", (5, 7.8), *crop(body, remaining | underpaint)))

    # The width of each shelf is bounded to keep texture decoding predictable.
    regions = []
    x = y = row_height = atlas_width = 0
    for bone, joint, texture, offset in reversed(parts):
        w, h = texture.size
        if x + w > 1664:
            x, y, row_height = 0, y + row_height + 4, 0
        regions.append((texture, {
            "bone": bone,
            "pivot": [round(joint[0] * width / 10), round(joint[1] * height / 10)],
            "offset": offset,
            "rect": [x, y, w, h],
        }))
        row_height = max(row_height, h)
        atlas_width = max(atlas_width, x + w)
        x += w + 4

    atlas = Image.new("RGBA", (atlas_width, y + row_height))
    rest = Image.new("RGBA", image.size)
    for texture, part in regions:
        atlas.paste(texture, tuple(part["rect"][:2]))
        rest.alpha_composite(texture, tuple(part["offset"]))
    assert np.array_equal(np.asarray(rest)[visible], rgba[visible]), f"{role}: rest mismatch"
    atlas.save(OUTPUT / f"{role}.webp", lossless=True, method=3)
    return {"size": [width, height], "parts": [part for _, part in regions]}


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    manifests = {role: build(role, *data) for role, data in ROLES.items()}
    # Classic script also supports opening the showcase directly from disk.
    metadata = json.dumps(manifests, separators=(",", ": "), ensure_ascii=True)
    (OUTPUT / "parts.js").write_text(
        "// Generated by scripts/build-roster-rigs.py.\n"
        f"window.DUNGEON_ROSTER_PARTS = {metadata};\n",
        encoding="utf-8",
    )
    print(f"Built and verified neutral pose for {len(manifests)} rigs.")

