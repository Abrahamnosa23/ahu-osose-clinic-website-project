"""Crop the emblem-only mark (mother, child, cross, heart, hands, circle arcs).

The hands and the headline below touch in ~2 of 1254 columns, so each column
is cut mid-way through its own background gap. The crop is taken from the
ORIGINAL artwork and passed through logo_bg.restore_interiors, so every
interior white (faces, heart) comes back opaque and exact.
"""
import sys
from pathlib import Path
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
import logo_bg

SRC = 'assets/new-logo-original.png'
DST = 'assets/logo-mark.png'
TOP, BOT = 660, 726


def main():
    orig = Image.open(SRC).convert('RGB')
    W, H = orig.size
    opix = orig.load()

    def ink(x, y):
        r, g, b = opix[x, y]
        m = r if r < g else g
        if b < m:
            m = b
        return m < 200

    cuts = []
    for x in range(W):
        col = [1 if ink(x, y) else 0 for y in range(TOP, BOT)]
        y = len(col) - 1
        while y >= 0 and col[y] == 1:
            y -= 1
        gend = y
        while y >= 0 and col[y] == 0:
            y -= 1
        gaplen = gend - y
        if gaplen >= 2:
            cuts.append(TOP + y + 1 + gaplen // 2)
        else:
            cuts.append(None)
    for x in range(W):
        if cuts[x] is None:
            left = next((cuts[i] for i in range(x - 1, -1, -1) if cuts[i] is not None), None)
            right = next((cuts[i] for i in range(x + 1, W) if cuts[i] is not None), None)
            cuts[x] = left if left is not None else right
    # hard cap: emblem (incl. dress tip) ends ~708, headline starts ~715
    cuts = [c if c is not None else 700 for c in cuts]
    cuts = [c if c <= 710 else 710 for c in cuts]
    # fused zone (x~580-705): headline rounds ("h"/"O" tops) touch the hands,
    # so cut with a STRICT ink test (solid colors only -- fringe counts as
    # gap): first 2px-solid-white run from y=675 down; hands stay whole,
    # headline stays out
    def solid(x, y):
        r, g, b = opix[x, y]
        m = r if r < g else g
        if b < m:
            m = b
        return m < 150
    for x in range(580, 706):
        for y in range(675, 712):
            if not solid(x, y) and not solid(x, y + 1):
                if y + 2 <= 712 and not solid(x, y + 2):
                    cuts[x] = y
                    break
                elif y + 2 > 712:
                    cuts[x] = y
                    break

    crop = Image.new('RGB', (W, H), (255, 255, 255))
    cpix, crop_px = orig.load(), crop.load()
    for x in range(W):
        for y in range(cuts[x]):
            crop_px[x, y] = cpix[x, y]

    mark = logo_bg.restore_interiors(crop)
    # drop severed headline islands: keep ink connected to the emblem mass
    # (seeded at a row that is pure emblem), but only enforce it in the zone
    # below the hands where headline tops intrude -- everything above keeps
    # its feathered alpha untouched
    from PIL import ImageDraw as _ID
    zone_top = 640
    seed_row = 660
    a = mark.split()[3]
    m = a.point(lambda v: 255 if v > 128 else 0).convert('L')
    mc = m.copy()
    mpix = m.load()
    for x in range(0, W, 2):
        if mpix[x, seed_row] == 255 and mc.getpixel((x, seed_row)) != 128:
            _ID.floodfill(mc, (x, seed_row), 128, thresh=10)
    mcpix = mc.load()
    apix = a.load()
    for y in range(zone_top, H):
        for x in range(W):
            if mcpix[x, y] != 128 and apix[x, y]:
                apix[x, y] = 0
    mark.putalpha(a)
    bbox = mark.getbbox()
    print('content bbox', bbox)
    pad = 8
    mark = mark.crop((max(0, bbox[0] - pad), max(0, bbox[1] - pad),
                      min(W, bbox[2] + pad), min(H, bbox[3] + pad)))
    w256 = 256
    mark = mark.resize((w256, round(mark.size[1] * w256 / mark.size[0])), Image.LANCZOS)
    mark.save(DST, 'PNG')
    print('wrote', DST, mark.size)


if __name__ == '__main__':
    main()
