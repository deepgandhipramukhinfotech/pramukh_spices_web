"""
Blank placeholder pouches for products that do not have real artwork yet.

Starts from the real Pramukh TURMERIC POWDER 1 KG zipper mockup, so the pouch
shape, zip, lighting, logo, veg mark, claims ribbon, premium seal and
"PRODUCT OF BHARAT" tag are exactly the real pack. Then:
  - the background is recoloured to the product's swatch colour
  - the title and net quantity are erased (the website prints them, so the
    Hindi is shaped correctly by the browser)
  - the bowl / turmeric photo at the bottom is removed and replaced by the
    pack colour, continuing the pouch lighting
  - hand-drawn spice illustrations (scripts/spice-art, cut from the licensed
    vector sheets by scripts/extract-spice-art.py) are printed tone-on-tone in
    the empty lower half, chosen per product (ART below); products with no
    matching drawing get their category's common combo (FALLBACK)
These are NOT final pack designs. Replace each one when the real artwork exists.

Usage:
  python scripts/generate-placeholder-packs.py <mockup folder> <products.json> [slug ...]
Writes public/products/<slug>/placeholder.webp (1000 x 1407, transparent).
"""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT, PRODUCTS = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
W = 1000

TITLE = (150, 466, 850, 606)  # printed title + Hindi/French line
PHOTO_TOP = 715  # bowl photo starts just under the ribbon
SEAL = (196, 1135, 74)  # premium quality roundel: cx, cy, r
TAG = (116, 1195, 276, 1225)  # PRODUCT OF BHARAT box
PROFILE_ROW = 461  # clean background row between logo and title


def load_template():
    folder = os.path.join(ROOT, "TURMERIC POWDER")
    png = [f for f in os.listdir(folder) if f.upper().endswith("ZIPPER MOCK UP FRONT.PNG")][0]
    im = Image.open(os.path.join(folder, png)).convert("RGBA")
    im = im.crop(im.getchannel("A").point(lambda q: 255 if q > 10 else 0).getbbox())
    return im.resize((W, round(W * im.height / im.width)), Image.LANCZOS)


TPL = load_template()
H = TPL.height
ORIG = np.asarray(TPL.convert("RGB")).astype(np.float32) / 255
ALPHA = np.asarray(TPL.getchannel("A")).astype(np.float32) / 255
LUMA = np.array([0.299, 0.587, 0.114], np.float32)


def base_layer():
    """Template with the title erased and the bottom photo replaced by plain pack lighting."""
    a = ORIG.copy()
    x0, y0, x1, y1 = TITLE
    t = np.linspace(0, 1, x1 - x0)[:, None]
    for y in range(y0, y1):
        a[y, x0:x1] = a[y, x0 - 8 : x0 - 2].mean(0) * (1 - t) + a[y, x1 + 2 : x1 + 8].mean(0) * t

    # Horizontal lighting from a clean row; slight darkening towards the bottom.
    profile = a[PROFILE_ROW].copy()
    valid = np.where(ALPHA[PROFILE_ROW] > 0.95)[0]
    profile[: valid[0]] = profile[valid[0] + 3]
    profile[valid[-1] + 1 :] = profile[valid[-1] - 3]
    plain = np.empty_like(a)
    for y in range(H):
        plain[y] = profile * (1 - 0.25 * max(0, y - PHOTO_TOP) / (H - PHOTO_TOP))
    # keep the bottom seal's crimp detail (luminance high-pass of the original)
    blur = np.asarray(TPL.convert("L").filter(ImageFilter.GaussianBlur(6))).astype(np.float32) / 255
    detail = (ORIG @ LUMA - blur)[..., None]
    seal_zone = (np.arange(H) > H - 70)[:, None, None]
    plain = plain + detail * seal_zone * 0.8

    fade = np.clip((np.arange(H) - (PHOTO_TOP - 25)) / 25, 0, 1)[:, None, None]
    a = a * (1 - fade) + plain * fade

    # put the premium seal and the PRODUCT OF BHARAT tag back
    keep = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(keep)
    cx, cy, r = SEAL
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=255)
    d.rectangle(TAG, fill=255)
    k = (np.asarray(keep.filter(ImageFilter.GaussianBlur(1))).astype(np.float32) / 255)[..., None]
    return a * (1 - k) + ORIG * k, k[..., 0]


BASE, KEEP = base_layer()
# Background = the turmeric yellow/orange; logo red, whites, ribbon red and the seal are not.
_mx, _mn = BASE.max(-1), BASE.min(-1)
_d = np.maximum(_mx - _mn, 1e-6)
_r, _g, _b = BASE[..., 0], BASE[..., 1], BASE[..., 2]
_h = np.where(_mx == _r, ((_g - _b) / _d) % 6, np.where(_mx == _g, (_b - _r) / _d + 2, (_r - _g) / _d + 4)) * 60
_s = (_mx - _mn) / np.maximum(_mx, 1e-6)
_hue = np.clip((_h - 24) / 6, 0, 1) * np.clip((70 - _h) / 6, 0, 1) * np.clip((_s - 0.35) / 0.15, 0, 1)
_hue = np.asarray(Image.fromarray((_hue * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255
BG_MASK = _hue * (1 - KEEP)
BG_MASK[PHOTO_TOP:] = np.maximum(BG_MASK[PHOTO_TOP:], 1 - KEEP[PHOTO_TOP:])
import colorsys

# Lighting = the template's own shading, separated from its colour gradient.
_L = BASE @ LUMA
_big = np.asarray(Image.fromarray((_L * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(45))).astype(np.float32) / 255
_row = np.array([_big[y][ALPHA[y] > 0.9].mean() if (ALPHA[y] > 0.9).any() else 1 for y in range(H)], np.float32)
DETAIL = _L / np.maximum(_big, 1e-3)  # creases and sheen
EDGE = _big / np.maximum(_row[:, None], 1e-3)  # darker pouch sides
# below the old photo, reuse the lighting of the clean band under the logo
band = slice(PROFILE_ROW - 3, PROFILE_ROW + 3)
# Below the old photo, reuse the lighting of the clean band under the logo,
# stretched to each row's own pouch width so the edge shading follows the outline
# (the bottom of the pouch is wider than that band).
_ok = np.where(ALPHA[band].min(0) > 0.95)[0]
_det = np.clip(DETAIL[band].mean(0)[_ok[0] : _ok[-1] + 1], 0.85, 1.15)
_edg = np.clip(EDGE[band].mean(0)[_ok[0] : _ok[-1] + 1], 0.8, 1.2)
_src = np.linspace(0, 1, len(_det))
for y in range(PHOTO_TOP, H):
    xs = np.where(ALPHA[y] > 0.02)[0]
    if not len(xs):
        continue
    t = np.clip((np.arange(W) - xs[0]) / max(xs[-1] - xs[0], 1), 0, 1)
    DETAIL[y] = np.interp(t, _src, _det) * 0.6 + 0.4
    EDGE[y] = np.interp(t, _src, _edg)
fade = np.clip((np.arange(H) - (PHOTO_TOP - 40)) / 40, 0, 1)[:, None]
SHADE = np.clip(np.where(fade > 0, (_L / np.maximum(_big, 1e-3)) * (1 - fade) + DETAIL * fade, DETAIL) * EDGE, 0, 1.6)
TOP = np.argmax(ALPHA.max(1) > 0.5)
BOT = H - np.argmax(ALPHA.max(1)[::-1] > 0.5)


def palette(hexcol):
    """Deep / bright / base / dark tones from one swatch, like the printed packs."""
    r, g, b = (int(hexcol[i : i + 2], 16) / 255 for i in (1, 3, 5))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    s = min(1, s * 1.35 + 0.12) if s > 0.08 else s  # greys stay grey
    tone = lambda dl, ds=0, dh=0: np.array(colorsys.hls_to_rgb((h + dh) % 1, min(0.92, max(0.04, l + dl)), min(1, max(0, s + ds))), np.float32)
    return [
        (0.0, tone(-0.10, 0.05, -0.02)),  # deep top
        (0.36, tone(+0.16, 0.05, +0.03)),  # bright glow behind the title
        (0.58, tone(+0.02)),  # base colour
        (1.0, tone(-0.10, 0.0, -0.02)),  # slightly darker bottom
    ]


# ---------- spice illustrations in the lower half ----------
ART_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "spice-art")
P = "powder"
# slug: [centre, left, right, bottom]; None leaves that spot empty.
ART = {
    # ground
    "amchoor-powder": ["chips", None, None, P],
    "anardana-powder": ["seed-pile", None, None, P],
    "black-pepper-powder": ["black-pepper", None, None, P],
    "cardamom-powder": ["cardamom", None, None, P],
    "cinnamon-powder": ["cinnamon-sticks", None, None, P],
    "cloves-powder": ["cloves", None, None, P],
    "curry-powder-hot": ["chilli", "coriander", "cumin-plant", P],
    "curry-powder-mild": ["turmeric", "coriander", "cumin-plant", P],
    "fennel-powder": ["fennel-bulb", None, None, P],
    "fenugreek-powder": ["seed-pile", None, None, P],
    "garlic-granules": ["garlic", None, None, P],
    "ganthoda-powder": ["dry-root", None, None, P],
    "guntur-chilli-powder": ["chilli", None, None, P],
    "hing": ["hing", None, None, None],
    "hot-bird-eye-chilli-powder": ["chilli-long", None, None, P],
    "mace-powder": ["nutmeg-mace", None, None, P],
    "nutmeg-powder": ["nutmeg", None, None, P],
    "rajwadi-garam-masala": ["star-anise", "cardamom", "cinnamon", P],
    "white-pepper-powder": ["black-pepper", None, None, P],
    "yellow-chilli-powder": ["chilli-long", None, None, P],
    # blends: the signature spices of each masala
    "achar-masala": ["mustard", "chilli-single", "turmeric", P],
    "achar-masala-without-hing": ["mustard", "chilli-single", "turmeric", P],
    "batata-vada-masala": ["chilli", "garlic", "ginger", P],
    "bombay-biryani-masala": ["star-anise", "cardamom", "cinnamon", P],
    "chana-masala": ["coriander", "chilli-single", "cumin-plant", P],
    "chat-masala": ["chips", "cumin-plant", "black-pepper", P],
    "chhas-masala": ["cumin-plant", "ginger", "black-pepper", P],
    "dabeli-masala": ["chilli", "coriander", "clove", P],
    "kathiyawadi-kadhi-masala": ["seed-pile", "ginger", "chilli-single", P],
    "khichdi-masala": ["cumin-plant", "clove", "black-pepper", P],
    "kitchen-king-masala": ["star-anise", "chilli-single", "coriander", P],
    "mamra-poha-masala": ["turmeric", "chilli-single", "mustard", P],
    "noodles-masala": ["garlic", "chilli-single", "ginger", P],
    "paneer-tikka-masala": ["paprika", "garlic", "ginger", P],
    "pani-puri-masala": ["cumin-plant", "ginger", "black-pepper", P],
    "pav-bhaji-masala": ["chilli", "coriander", "cinnamon", P],
    "sambhar-masala": ["chilli-long", "coriander", "seed-pile", P],
    "sev-tomato-masala": ["chilli", "garlic", "cumin-plant", P],
    "sev-usal-masala": ["chilli", "clove", "coriander", P],
    "surti-undhiyu-masala": ["coriander", "chilli-single", "ginger", P],
    "swaminarayan-khichdi-masala": ["cumin-plant", "clove", "black-pepper", P],
    "tea-masala": ["ginger", "cardamom", "cinnamon", P],
    # whole
    "amchoor-slice": ["chips"],
    "anardana-seed": ["seed-pile"],
    "ajwain-seeds": ["caraway"],
    "black-pepper-cracked": ["black-pepper"],
    "black-pepper-whole": ["black-pepper"],
    "cardamom-black": ["cardamom-pods"],
    "cardamom-green-7-8-mm": ["cardamom"],
    "cardamom-seed": ["cardamom"],
    "chilli-crushed": ["chilli"],
    "cinnamon-bark-8-cm": ["cinnamon-sticks"],
    "cinnamon-quills": ["cinnamon"],
    "cloves-whole": ["clove"],
    "coriander-seeds": ["coriander"],
    "cumin-seed-whole": ["cumin-plant", None, None, "cumin-seeds"],
    "dill-seed": ["cumin-plant"],
    "fennel-lakhnvi-seed": ["fennel-bulb", None, None, "cumin-seeds"],
    "fennel-seed": ["fennel-bulb", None, None, "cumin-seeds"],
    "fenugreek-seed": ["seed-pile"],
    "garlic-flakes": ["garlic", None, None, "flakes"],
    "garam-masala-whole": ["star-anise", "cardamom", "cinnamon", "clove"],
    "kabab-chini": ["black-pepper"],
    "kalonji-seeds": ["sesame"],
    "kashmiri-stemless-chilli-whole": ["chilli-single"],
    "mace-whole": ["nutmeg-mace"],
    "mulethi": ["dry-root"],
    "mustard-seeds-brown": ["mustard"],
    "mustard-seeds-yellow": ["mustard"],
    "nutmeg-whole": ["nutmeg"],
    "paprika": ["paprika"],
    "poppy-seeds-blue": ["sesame"],
    "poppy-seeds-white": ["sesame"],
    "pure-spanish-saffron": ["saffron"],
    "sesame-hulled": ["sesame"],
    "sesame-seed-black": ["sesame"],
    "sesame-seed-white": ["sesame"],
    "shahi-jeera": ["cumin-plant", None, None, "cumin-seeds"],
    "star-aniseed-whole": ["star-anise"],
    "super-stemless-chilli-whole": ["chilli-single"],
    "super-with-stem-chilli-whole": ["chilli-long"],
    "tamarind-block": ["tamarind", None, None, "block"],
    "tukmaria": ["basil"],  # sweet basil seeds
    "turmeric-whole": ["turmeric"],
    "white-pepper-whole": ["black-pepper"],
}
# No drawing of the spice itself (bay leaves, kokam, charoli, ...): a common combo of its category.
FALLBACK = {
    "ground-spices": ["chilli", "turmeric", "coriander", P],
    "blend-spices": ["star-anise", "chilli-single", "cinnamon", P],
    "whole-spices": ["star-anise", "cardamom", "cinnamon", "clove"],
}
# Boxes in frame pixels (1000 x 1407): under the claims ribbon, clear of the seal and net quantity.
SLOT = {
    "centre": (300, 770, 700, 1105),
    "solo": (190, 765, 810, 1110),
    "left": (85, 790, 305, 1045),
    "right": (695, 790, 915, 1060),
    "bottom": (335, 1115, 665, 1290),
}
_art_cache = {}


def art(name):
    if name not in _art_cache:
        _art_cache[name] = Image.open(os.path.join(ART_DIR, name + ".png")).convert("L")
    return _art_cache[name]


def art_layer(p, out_h):
    """Ink coverage (0..1) of the product's drawings, in frame pixels."""
    centre, left, right, bottom = ((ART.get(p["slug"]) or FALLBACK[p["category"]]) + [None] * 3)[:4]
    layer = np.zeros((out_h, W), np.float32)
    spots = [(centre, "centre" if left or right else "solo"), (left, "left"), (right, "right"), (bottom, "bottom")]
    for name, slot in spots:
        if not name:
            continue
        x0, y0, x1, y1 = SLOT[slot]
        im = art(name)
        k = min((x1 - x0) / im.width, (y1 - y0) / im.height)
        im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
        x = x0 + (x1 - x0 - im.width) // 2
        y = y0 + (y1 - y0 - im.height) // 2 if slot in ("centre", "solo") else y1 - im.height
        a = np.asarray(im).astype(np.float32) / 255
        layer[y : y + im.height, x : x + im.width] = np.maximum(layer[y : y + im.height, x : x + im.width], a)
    return layer


def ink_colour(hexcol):
    """Tone-on-tone print colour: a light tint on dark packs, a deep shade on light ones."""
    r, g, b = (int(hexcol[i : i + 2], 16) / 255 for i in (1, 3, 5))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    lum = 0.2126 * r**2.2 + 0.7152 * g**2.2 + 0.0722 * b**2.2
    if lum > 0.28:
        return np.array(colorsys.hls_to_rgb(h, max(0.12, l - 0.42), min(1, s * 0.9)), np.float32), 0.7
    return np.array(colorsys.hls_to_rgb(h, min(0.93, l + 0.45), min(1, s * 0.7 + 0.1)), np.float32), 0.68


def build(p):
    stops = palette(p["swatch"])
    t = np.clip((np.arange(H) - TOP) / max(BOT - TOP, 1), 0, 1)
    grad = np.zeros((H, 3), np.float32)
    for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
        m = (t >= t0) & (t <= t1)
        k = ((t[m] - t0) / (t1 - t0))[:, None]
        grad[m] = c0 * (1 - k) + c1 * k
    colour = np.clip(grad[:, None, :] * SHADE[..., None], 0, 1)
    m = BG_MASK[..., None]
    out = BASE * (1 - m) + colour * m
    img = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
    img.putalpha(Image.fromarray((ALPHA * 255).astype(np.uint8)))
    out_h = round(W * 1400 / 995)
    frame = Image.new("RGBA", (W, out_h), (0, 0, 0, 0))
    frame.paste(img, (0, (out_h - H) // 2), img)

    # print the drawings onto the pouch, following its lighting
    ink, opacity = ink_colour(p["swatch"])
    cover = art_layer(p, out_h)[..., None] * opacity
    f = np.asarray(frame).astype(np.float32) / 255
    shade = np.ones((out_h, W), np.float32)
    off = (out_h - H) // 2
    shade[off : off + H] = np.clip(SHADE, 0.6, 1.3)
    printed = np.clip(ink[None, None, :] * shade[..., None], 0, 1)
    f[..., :3] = f[..., :3] * (1 - cover) + printed * cover
    return Image.fromarray((np.clip(f, 0, 1) * 255).astype(np.uint8), "RGBA")


for p in json.load(open(PRODUCTS, encoding="utf8")):
    if ONLY and p["slug"] not in ONLY:
        continue
    out = os.path.join("public", "products", p["slug"])
    os.makedirs(out, exist_ok=True)
    build(p).save(os.path.join(out, "placeholder.webp"), quality=82, method=6)
    print(p["slug"])
