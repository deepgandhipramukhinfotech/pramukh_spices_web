"""
Cut single spice drawings out of the four licensed vector sheets (their JPG
previews) into transparent ink masks used by generate-placeholder-packs.py.

Usage:
  python scripts/extract-spice-art.py <Downloads folder>
Writes scripts/spice-art/<name>.png: greyscale, white = ink, black = empty.
"""
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

DL = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), "spice-art")
SHEETS = {
    # sheet: (jpg, red-channel ink threshold, paper red value, ink red value)
    "O": ("organic-spices-herbs-collection/37926.jpg", 150, 255, 95),
    "H": ("hand-drawn-herbs-spices-set/6472.jpg", 175, 255, 115),
    "V": ("vintage-spices-collection-with-cumin-nutmeg-star-anise-cardamom-fennel-cinnamon-powder-rosemary-ging/39170.jpg", 200, 255, 60),
    "N": ("natural-spices-herbs-collection/37966.jpg", 140, 212, 95),
}
# name: (sheet, x0, y0, x1, y1) in the sheet's own pixels
ART = {
    "tamarind": ("O", 604, 712, 1128, 1184),
    "mustard": ("O", 1448, 680, 2000, 1200),
    "turmeric": ("O", 2264, 660, 2932, 1216),
    "hing": ("O", 3248, 664, 3732, 1208),
    "caraway": ("O", 4044, 688, 4680, 1188),
    "clove": ("O", 596, 1604, 1088, 2136),
    "nutmeg": ("O", 1460, 1604, 1988, 2128),
    "coriander": ("O", 2376, 1536, 2848, 2156),
    "cinnamon": ("O", 3192, 1632, 3768, 2108),
    "star-anise": ("O", 4112, 1556, 4600, 2096),
    "ginger": ("O", 516, 2536, 1120, 3008),
    "cumin-plant": ("O", 1488, 2544, 1984, 2988),
    "chilli": ("O", 2324, 2464, 2888, 3036),
    "sesame": ("O", 3232, 2520, 3716, 2988),
    "paprika": ("O", 4088, 2524, 4596, 3012),
    "cardamom": ("O", 600, 3460, 1128, 3948),
    "black-pepper": ("O", 1524, 3448, 1972, 3928),
    "rosemary": ("O", 2352, 3456, 2844, 3924),
    "saffron": ("O", 3216, 3444, 3720, 3964),
    "garlic": ("H", 208, 320, 1504, 1448),
    "ginger-root": ("H", 1472, 488, 2852, 1176),
    "parsley": ("H", 2952, 308, 4232, 1612),
    "chilli-long": ("H", 1612, 1364, 2948, 2696),
    "star-anise-seeds": ("H", 3056, 1656, 4292, 2564),
    "cinnamon-sticks": ("H", 224, 1800, 1896, 2504),
    "basil": ("H", 300, 2832, 1720, 4216),
    "fennel-bulb": ("H", 3044, 2768, 4220, 4248),
    "cardamom-pods": ("V", 120, 120, 1396, 1272),
    "juniper": ("V", 1292, 124, 2708, 2184),
    "nutmeg-mace": ("V", 120, 1308, 1260, 2252),
    "powder-heap": ("V", 132, 2132, 2252, 3064),
    "dry-root": ("V", 184, 3072, 1792, 3660),
    "coriander-seeds": ("V", 120, 3660, 1068, 4372),
    "cloves": ("V", 1116, 3676, 2520, 4376),
    "cumin-seeds": ("V", 2560, 3708, 4380, 4380),
    "chips": ("N", 1680, 2300, 2240, 2800),
    "powder": ("N", 928, 2980, 1400, 3400),
    "flakes": ("N", 1500, 3080, 2260, 3400),
    "pods": ("N", 232, 3700, 920, 4240),
    "seed-pile": ("N", 1568, 3600, 2208, 4248),
    "rings": ("N", 2340, 3760, 2840, 4200),
    "block": ("N", 2900, 3740, 3480, 4240),
    "chilli-single": ("N", 3680, 2280, 4300, 2740),
}
PAD, GROW, MAX = 120, 10, 900

os.makedirs(OUT, exist_ok=True)
sheets = {}
for key, (path, thr, paper, ink) in SHEETS.items():
    red = np.asarray(Image.open(os.path.join(DL, path)).convert("RGB"))[..., 0].astype(np.float32)
    lab, n = ndimage.label(ndimage.binary_dilation(red < thr, iterations=GROW))
    idx = range(1, n + 1)
    com = ndimage.center_of_mass(red < thr, lab, idx)
    size = ndimage.sum(red < thr, lab, idx)
    sheets[key] = (red, lab, np.array([(0, 0)] + list(com)), np.concatenate([[0], size]), paper, ink)

for name, (sheet, x0, y0, x1, y1) in ART.items():
    red, lab, com, size, paper, ink = sheets[sheet]
    inside = (com[:, 1] >= x0) & (com[:, 1] <= x1) & (com[:, 0] >= y0) & (com[:, 0] <= y1)
    inside[0] = False
    # drop stray bits (frame corners, paper specks) far smaller than the drawing
    inside &= size >= 0.02 * size[inside].max()
    ids = np.where(inside)[0]
    sl = ndimage.find_objects(lab)
    Y0 = min(sl[i - 1][0].start for i in ids)
    Y1 = max(sl[i - 1][0].stop for i in ids)
    X0 = min(sl[i - 1][1].start for i in ids)
    X1 = max(sl[i - 1][1].stop for i in ids)
    r, l = red[Y0:Y1, X0:X1], lab[Y0:Y1, X0:X1]
    alpha = np.clip((paper - r) / (paper - ink), 0, 1) * inside[l]
    if sheet == "N":  # drop the paper texture specks
        alpha = np.clip((alpha - 0.25) / 0.75, 0, 1)
    ys, xs = np.where(alpha > 0.05)
    im = Image.fromarray((alpha[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1] * 255).astype(np.uint8))
    im.thumbnail((MAX, MAX), Image.LANCZOS)
    im.save(os.path.join(OUT, f"{name}.png"), optimize=True)
    print(name, im.size)
