#!/usr/bin/env python3
"""Rebuild images/thumb/ from the masters at a new size.

The gallery used to draw photographs 260px wide, so 650px thumbnails
were twice that and plenty. The sheet now draws them at about 440px,
which wants 880 on a retina screen. Run this after changing THUMB_MAX,
then bump the THUMBS tag in gallery.js so browsers fetch them again.

    python3 tools/thumbs.py
"""

import os
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is required: pip install Pillow")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MASTERS = os.path.join(ROOT, "images")
THUMB = os.path.join(MASTERS, "thumb")

THUMB_MAX, THUMB_Q = 1000, 74

def main():
    names = sorted(f for f in os.listdir(MASTERS)
                   if f.endswith(".webp") and os.path.isfile(os.path.join(MASTERS, f)))
    before = after = 0
    for name in names:
        out = os.path.join(THUMB, name)
        if os.path.exists(out):
            before += os.path.getsize(out)
        img = Image.open(os.path.join(MASTERS, name))
        img.thumbnail((THUMB_MAX, THUMB_MAX), Image.LANCZOS)
        img.save(out, "WEBP", quality=THUMB_Q, method=6)
        after += os.path.getsize(out)
    print("%d thumbnails: %.1f MB -> %.1f MB at %dpx"
          % (len(names), before / 1048576, after / 1048576, THUMB_MAX))

if __name__ == "__main__":
    main()
