#!/usr/bin/env python3
"""Convert images to WebP for the site.

Usage:
    python3 scripts/to-webp.py INPUT [INPUT ...] [--out DIR] [--max-width 1600] [--quality 80]

Each INPUT (PNG, JPG, etc.) is resized so it is no wider than --max-width
(it is never enlarged) and saved as WebP. By default the .webp file goes next
to the input; use --out to put it somewhere else. The script prints each
file's width, height and size; put the width and height in js/data.js for
architecture diagrams.

Needs Pillow: pip install pillow
"""

import argparse
from pathlib import Path

from PIL import Image


def convert(src: Path, out_dir: Path | None, max_width: int, quality: int) -> Path:
    im = Image.open(src)
    has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
    im = im.convert("RGBA" if has_alpha else "RGB")
    if im.width > max_width:
        im = im.resize((max_width, round(im.height * max_width / im.width)), Image.LANCZOS)
    dest = (out_dir or src.parent) / (src.stem + ".webp")
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    print(f"{dest}  {im.width}x{im.height}  {dest.stat().st_size // 1024} KB")
    return dest


def main() -> None:
    ap = argparse.ArgumentParser(description="Convert images to WebP for the site.")
    ap.add_argument("inputs", nargs="+", type=Path)
    ap.add_argument("--out", type=Path, help="folder for the .webp files (default: next to each input)")
    ap.add_argument("--max-width", type=int, default=1600)
    ap.add_argument("--quality", type=int, default=80)
    args = ap.parse_args()
    for src in args.inputs:
        convert(src, args.out, args.max_width, args.quality)


if __name__ == "__main__":
    main()
