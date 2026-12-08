#!/usr/bin/env python3
"""Bring photos dropped in images/upload/ into the site.

Each photo gets a six-character code and keeps its caption:

    images/(a7f3k2)Shore, 2026.webp

The code only tells two photographs apart, which matters because several
share a caption. It says nothing about where the photo sits. The gallery
order is the order of the PHOTOS list in script.js and nothing else, so
moving a photograph means moving one line, not renaming files.

The filename after the code is the caption. Each photo becomes a
full-resolution master in images/, a 2400px copy in images/web/ that the
pages load, and a 1000px thumbnail in images/thumb/ for the grid. The
PHOTOS list is then rebuilt from what is on disk, in the order it
already had.

    python3 tools/import.py                      # newest photo goes first
    python3 tools/import.py --slot 7             # or at a chosen position
    python3 tools/import.py --replace a7f3k2 --file Replace.png
                                                 # swap one photo's picture,
                                                 # keeping its code and caption

Needs Pillow with WebP support.
"""

import argparse
import json
import hashlib
import os
import re
import secrets
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is required: pip install Pillow")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MASTERS = os.path.join(ROOT, "images")
UPLOAD = os.path.join(MASTERS, "upload")
WEB = os.path.join(MASTERS, "web")
THUMB = os.path.join(MASTERS, "thumb")
SCRIPT = os.path.join(ROOT, "script.js")
# Which filter each photo belongs to (fashion, music, landscape), keyed by
# its code rather than its filename, so rewording a caption does not drop
# the photo out of its filter. Photos missing from it show only under All.
CATEGORIES = os.path.join(ROOT, "tools", "categories.json")

CODE = re.compile(r"^\((\w{6})\)(.+)\.webp$")
CODE_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789"
SOURCES = {".png", ".jpg", ".jpeg", ".webp", ".tif", ".tiff", ".bmp", ".gif"}

WEB_MAX, WEB_Q = 2400, 82
THUMB_MAX, THUMB_Q = 1000, 74   # the sheet draws them ~440px wide
MASTER_Q = 90


def load_categories():
    try:
        return json.load(open(CATEGORIES))
    except FileNotFoundError:
        return {}


def save_categories(cats):
    with open(CATEGORIES, "w") as fh:
        json.dump(dict(sorted(cats.items())), fh, indent=2)
        fh.write("\n")


def masters():
    """Every photo on disk as (code, filename, caption), unordered."""
    out = []
    for f in os.listdir(MASTERS):
        m = CODE.match(f)
        if m:
            out.append((m.group(1), f, m.group(2)))
    return out


def new_code(taken):
    while True:
        code = "".join(secrets.choice(CODE_CHARS) for _ in range(6))
        if code not in taken:
            return code


def current_order():
    """The codes in script.js, in the order the gallery shows them."""
    source = open(SCRIPT).read()
    block = re.search(r"const PHOTOS = \[.*?\n\];", source, re.S)
    return re.findall(r'src: "images/web/\((\w{6})\)', block.group(0) if block else "")


def caption_of(path):
    caption = os.path.splitext(os.path.basename(path))[0].strip()
    # A file dropped in still carrying a code, or a Value(n) from the old
    # scheme that the upload folder is still full of, keeps its caption
    # only. Otherwise the prefix would be read as part of the caption and
    # printed under the photograph.
    m = re.match(r"^(?:\(\w{6}\)|[Vv]alue\s*\(\d+\))\s*(.*)$", caption)
    return (m.group(1).strip() if m else caption)


def load(path):
    img = ImageOps.exif_transpose(Image.open(path))
    if img.mode in ("RGBA", "LA", "P"):
        # Flatten onto white, matching the page. Converting straight to
        # RGB would composite any transparency onto black instead.
        img = img.convert("RGBA")
        flat = Image.new("RGB", img.size, (255, 255, 255))
        flat.paste(img, mask=img.getchannel("A"))
        return flat
    return img.convert("RGB")


def write_sizes(src_img, name):
    master = os.path.join(MASTERS, name)
    src_img.save(master, "WEBP", quality=MASTER_Q, method=6)

    for folder, cap, q in ((WEB, WEB_MAX, WEB_Q), (THUMB, THUMB_MAX, THUMB_Q)):
        os.makedirs(folder, exist_ok=True)
        copy = src_img.copy()
        copy.thumbnail((cap, cap), Image.LANCZOS)
        copy.save(os.path.join(folder, name), "WEBP", quality=q, method=6)

    return master


def regenerate_photo_list(added=None, slot=None):
    """Rewrite the PHOTOS list, keeping the order it already has.

    The list is the order, so this reads the order back out of script.js
    before touching it. Photos already there stay where they are, new
    ones go in at `slot` (1 = first, the default), and an entry whose
    file has gone is dropped.
    """
    on_disk = {code: (name, caption) for code, name, caption in masters()}
    order = [c for c in current_order() if c in on_disk]

    fresh = [c for c in (added or []) if c not in order]
    # Anything that appeared on disk without coming through this run goes
    # on the end rather than vanishing from the page.
    fresh += [c for c in on_disk if c not in order and c not in fresh]
    at = len(order) if slot is None else max(0, min(slot - 1, len(order)))
    order[at:at] = fresh

    cats = load_categories()
    lines = ["const PHOTOS = ["]
    for code in order:
        name, caption = on_disk[code]
        path = os.path.join(WEB, name)
        w, h = Image.open(path).size
        # Tag each photo with a hash of its own bytes. Replacing a picture
        # keeps its filename, so without this the browser and the CDN would
        # go on serving the old one from cache.
        with open(path, "rb") as fh:
            tag = hashlib.md5(fh.read()).hexdigest()[:8]
        cat = ', cat: "%s"' % cats[code] if code in cats else ""
        lines.append(
            '  { src: "images/web/%s?v=%s", title: "%s", ar: %.4f%s },'
            % (name, tag, caption, w / h, cat)
        )
    lines.append("];")

    source = open(SCRIPT).read()
    updated = re.sub(r"const PHOTOS = \[.*?\n\];", "\n".join(lines), source, flags=re.S)
    open(SCRIPT, "w").write(updated)
    return len(order)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slot", type=int, help="position in the gallery, 1 = first")
    ap.add_argument("--replace", metavar="CODE",
                    help="swap this photo's picture, keeping its code and caption")
    ap.add_argument("--file", help="which upload to use (default: the only one)")
    ap.add_argument("--cat", help="filter to file it under: fashion, music, landscape")
    # The master written here is lossy WebP, so the uploaded file may be
    # the only lossless copy. Removing it is opt-in.
    ap.add_argument("--remove", action="store_true", help="delete the upload once imported")
    args = ap.parse_args()

    if not os.path.isdir(UPLOAD):
        sys.exit("No images/upload/ folder.")

    pending = sorted(
        f for f in os.listdir(UPLOAD)
        if os.path.splitext(f)[1].lower() in SOURCES
        and os.path.isfile(os.path.join(UPLOAD, f))
    )
    if args.file:
        if args.file not in pending:
            sys.exit("%r is not in images/upload/ (found: %s)" % (args.file, ", ".join(pending)))
        pending = [args.file]

    if not pending:
        print("Nothing to import.")
        return

    if args.replace is not None:
        if len(pending) != 1:
            sys.exit("Replacing needs one source — pass --file to choose between: %s"
                     % ", ".join(pending))
        match = [m for m in masters() if m[0] == args.replace]
        if not match:
            sys.exit("No photo has the code %r." % args.replace)
        _, name, caption = match[0]

        path = os.path.join(UPLOAD, pending[0])
        img = load(path)
        before = os.path.getsize(os.path.join(WEB, name))
        write_sizes(img, name)

        print("%s" % pending[0])
        print("  -> replaces the picture in %s" % name)
        print("  caption kept: %s" % caption)
        print("  source:  %dx%d" % (img.width, img.height))
        print("  web:     %.0f KB (was %.0f KB)"
              % (os.path.getsize(os.path.join(WEB, name)) / 1024, before / 1024))

        if args.remove:
            os.remove(path)

        print("\nscript.js rebuilt: %d photos" % regenerate_photo_list())
        return

    cats = load_categories()
    added = []
    for upload in pending:
        path = os.path.join(UPLOAD, upload)
        caption = caption_of(path)
        if not caption:
            sys.exit("Cannot read a caption from %r" % upload)

        taken = {c for c, _, _ in masters()} | set(added)
        code = new_code(taken)
        name = "(%s)%s.webp" % (code, caption)

        img = load(path)
        before = os.path.getsize(path)
        write_sizes(img, name)
        if args.cat:
            cats[code] = args.cat
        added.append(code)

        print("%s" % upload)
        print("  -> %s" % name)
        print("  caption: %s" % caption)
        print("  source:  %dx%d, %.1f MB" % (img.width, img.height, before / 1048576))
        print("  master:  %.1f MB" % (os.path.getsize(os.path.join(MASTERS, name)) / 1048576))
        print("  web:     %.0f KB" % (os.path.getsize(os.path.join(WEB, name)) / 1024))
        print("  thumb:   %.0f KB" % (os.path.getsize(os.path.join(THUMB, name)) / 1024))

        if args.remove:
            os.remove(path)

    if args.cat:
        save_categories(cats)

    # A batch keeps the order it was listed in, stacked from the chosen slot.
    total = regenerate_photo_list(added, args.slot if args.slot is not None else 1)
    print("\nscript.js rebuilt: %d photos" % total)
    where = current_order()
    for code in added:
        print("  (%s) is now number %d" % (code, where.index(code) + 1))


if __name__ == "__main__":
    main()
