#!/usr/bin/env python3
"""Remove the exterior white background from the Ahu-Osose brand logo.

Only background white connected to the image edges is removed, so interior
whites (faces, heart, white lettering on the blue bar) are preserved. Edges
are feathered with white decontamination, so the logo blends on any
background, light or dark.

Usage:
    python3 tools/remove-white-bg.py [<input> [<output-mark-or-full>]

Defaults:
    input   = assets/new-logo-original.png
    outputs = assets/logo.png (full-size transparent lockup, via this script)
              assets/logo-mark.png (emblem-only transparent mark, via
              tools/build-mark.py which runs automatically afterwards)
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image

import logo_bg


def remove_background(im: Image.Image) -> Image.Image:
    return logo_bg.restore_interiors(im)


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'assets' / 'new-logo-original.png'
    if not src.is_absolute():
        src = root / src
    if not src.exists():
        print('Input not found: %s' % src)
        return 1
    with Image.open(src) as im:
        full = remove_background(im)
    if len(sys.argv) > 2:
        dst = Path(sys.argv[2])
        dst = dst if dst.is_absolute() else root / dst
        full.save(dst, 'PNG')
        print('Wrote %s (%dx%d, transparent)' % (dst, full.size[0], full.size[1]))
    else:
        dst = root / 'assets' / 'logo.png'
        full.save(dst, 'PNG')
        print('Wrote %s (%dx%d, transparent)' % (dst, full.size[0], full.size[1]))
        import runpy
        runpy.run_path(str(root / 'tools' / 'build-mark.py'), run_name='__main__')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
