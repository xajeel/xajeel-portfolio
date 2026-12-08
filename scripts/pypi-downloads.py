#!/usr/bin/env python3
"""Save daily PyPI download counts for a package, for the stats on its project page.

Usage:
    python3 scripts/pypi-downloads.py bugledger-mcp

Counts come from pypistats.org (downloads without mirrors) and go to
data/downloads/<package>.js. pypistats only keeps the last 180 days, so the
script merges with the file that is already there: days already saved are
kept, and new days are added. Run it whenever you want the numbers updated, then
commit the file.

The browser can't read pypistats.org directly (it sends no CORS header), which
is why the numbers are saved in the repo. They are saved as a small script, not
JSON, so they also work when the page is opened straight from disk.
"""

import json
import sys
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("usage: python3 scripts/pypi-downloads.py <package>")
    package = sys.argv[1]
    url = f"https://pypistats.org/api/packages/{package}/overall?mirrors=false"
    req = urllib.request.Request(url, headers={"User-Agent": "portfolio-download-stats"})
    with urllib.request.urlopen(req, timeout=30) as r:
        rows = json.load(r)["data"]

    dest = ROOT / "data" / "downloads" / f"{package}.js"
    days = {}
    if dest.exists():
        text = dest.read_text()
        start = text.index("] = ") + 4  # the data object after window.DOWNLOADS["<package>"] =
        days = dict(json.loads(text[start : text.rindex("}") + 1])["daily"])
    for row in rows:
        if row["category"] == "without_mirrors":
            days[row["date"]] = row["downloads"]

    out = {
        "package": package,
        "source": "pypistats.org, downloads without mirrors",
        "updated": date.today().isoformat(),
        "daily": sorted(days.items()),
    }
    dest.parent.mkdir(parents=True, exist_ok=True)
    key = json.dumps(package)
    dest.write_text(
        "window.DOWNLOADS = window.DOWNLOADS || {};\n"
        f"window.DOWNLOADS[{key}] = {json.dumps(out, separators=(',', ':'))};\n"
    )
    total = sum(days.values())
    print(f"{dest.relative_to(ROOT)}  {len(days)} days  {total} downloads  ({min(days)} to {max(days)})")


if __name__ == "__main__":
    main()
