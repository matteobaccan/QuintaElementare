#!/usr/bin/env python3
"""Render the redrawn posters (one HTML per hand-made poster) to PNG + PDF.

Writes next to the lesson folder (the parent of this directory):
    NN-<name>-rifatto.png     one image per poster, A4 portrait at ~240 dpi
    Cartelloni-rifatti.pdf    all posters, one A4 page each

Usage (from the repo root):
    python SistemaSolare/cartelloni/render.py            # all posters
    python SistemaSolare/cartelloni/render.py 03-*.html  # just some
"""

import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent
SCALE = 2.5  # 794 x 1123 css px -> 1985 x 2808 px

CANDIDATES = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "google-chrome", "chromium", "chrome", "msedge",
]


def browser():
    for c in CANDIDATES:
        if Path(c).exists() or shutil.which(c):
            return c
    sys.exit("No Chrome/Edge found for headless rendering.")


def run(exe, url, *args):
    with tempfile.TemporaryDirectory() as profile:
        subprocess.run([exe, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        "--user-data-dir=" + profile, "--virtual-time-budget=8000",
                        *args, url], check=True, capture_output=True)


def main():
    exe = browser()
    names = sys.argv[1:] or ["[0-9][0-9]-*.html"]
    pages = sorted({p for n in names for p in HERE.glob(n)})
    if not pages:
        sys.exit("No poster HTML found.")

    pdfs = []
    for html in pages:
        url = html.as_uri()
        png = OUT / (html.stem + "-rifatto.png")
        run(exe, url, "--window-size=794,1123",
            "--force-device-scale-factor=%s" % SCALE, "--screenshot=" + str(png))
        pdf = Path(tempfile.gettempdir()) / (html.stem + ".pdf")
        run(exe, url, "--no-pdf-header-footer", "--print-to-pdf=" + str(pdf))
        pdfs.append(pdf)
        print("PNG:", png)

    if len(pages) > 1 or not sys.argv[1:]:
        import fitz
        merged = fitz.open()
        for p in pdfs:
            with fitz.open(str(p)) as d:
                merged.insert_pdf(d, from_page=0, to_page=0)
        target = OUT / "Cartelloni-rifatti.pdf"
        merged.save(str(target))
        print("PDF:", target)


if __name__ == "__main__":
    main()
