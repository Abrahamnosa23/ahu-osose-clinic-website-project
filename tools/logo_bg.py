"""Shared background handling for the Ahu-Osose brand artwork (PIL only).

The artwork's thin outlines leak with a plain flood fill, hollowing out the
mother's face and other interior whites. Instead this module uses hysteresis:

* core   = near-pure white connected to the image border (strict threshold,
           never crosses anti-aliased outline gaps) -> transparent
* fringe = whitish pixels hugging the core (off-white paper, edge blends) ->
           feathered alpha with white decontamination, halo-free on dark art
* rest   = artwork, including EVERY interior white -> original RGB, opaque

Only the core+fringe ever become transparent, so interior beauty (faces,
heart, lettering) is restored exactly as drawn.
"""
from PIL import Image, ImageDraw, ImageFilter

SEED_THRESH = 6
FRINGE_LO, FRINGE_HI = 200, 248


def exterior_core(rgb, seed_thresh=SEED_THRESH):
    """Binary (L) mask, 1 = exterior background connected to the border."""
    w, h = rgb.size
    work = rgb.copy()
    step_x, step_y = max(1, w // 64), max(1, h // 64)
    seeds = set()
    for x in range(0, w, step_x):
        seeds.add((x, 0))
        seeds.add((x, h - 1))
    for y in range(0, h, step_y):
        seeds.add((0, y))
        seeds.add((w - 1, y))
    seeds.add((w - 1, h - 1))
    for s in seeds:
        try:
            ImageDraw.floodfill(work, s, (255, 0, 255), thresh=seed_thresh)
        except Exception:
            pass
    wpix = work.load()
    core = Image.new('L', (w, h), 0)
    cpix = core.load()
    for y in range(h):
        for x in range(w):
            if wpix[x, y] == (255, 0, 255):
                cpix[x, y] = 1
    return core


def restore_interiors(rgb):
    """RGBA copy: exterior transparent, fringe feathered, rest original."""
    rgb = rgb.convert('RGB')
    w, h = rgb.size
    core = exterior_core(rgb)
    near = core.filter(ImageFilter.MaxFilter(5))
    cpix, npix, ipix = core.load(), near.load(), rgb.load()
    out = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    opix = out.load()
    for y in range(h):
        for x in range(w):
            if cpix[x, y]:
                continue
            r, g, b = ipix[x, y]
            if npix[x, y]:
                m = r if r < g else g
                if b < m:
                    m = b
                if m >= FRINGE_HI:
                    continue
                if m > FRINGE_LO:
                    a = int(255 * (FRINGE_HI - m) / (FRINGE_HI - FRINGE_LO))
                    if a < 8:
                        continue
                    if a > 248:
                        opix[x, y] = (r, g, b, 255)
                    else:
                        ia = 255 - a
                        fr = (r - 255 * ia / 255) * 255 / a
                        fg = (g - 255 * ia / 255) * 255 / a
                        fb = (b - 255 * ia / 255) * 255 / a
                        fr = 0 if fr < 0 else (255 if fr > 255 else int(fr))
                        fg = 0 if fg < 0 else (255 if fg > 255 else int(fg))
                        fb = 0 if fb < 0 else (255 if fb > 255 else int(fb))
                        opix[x, y] = (fr, fg, fb, a)
                else:
                    opix[x, y] = (r, g, b, 255)
            else:
                opix[x, y] = (r, g, b, 255)
    return out
