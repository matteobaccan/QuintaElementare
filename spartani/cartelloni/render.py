#!/usr/bin/env python3
"""Render the redrawn posters (one HTML per hand-made poster) to PNG + PDF.

Writes next to the lesson folder (the parent of this directory):
    NN-<name>-rifatto.png     one image per poster, A4 portrait/landscape at ~240 dpi
    Cartelloni-rifatti.pdf    all posters, one A4 page each

Usage:
    python spartani/cartelloni/render.py            # all posters
    python spartani/cartelloni/render.py 01-*.html  # just some
"""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent
SCALE = 2.5  # 794x1123 css px -> 1985x2808 px; 1123x794 -> 2808x1985 px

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
        cmd = [
            exe,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--disable-dev-shm-usage",
            "--hide-scrollbars",
            f"--user-data-dir={profile}",
            "--virtual-time-budget=8000",
            *args,
            url,
        ]
        subprocess.run(cmd, check=True, capture_output=True)


def main():
    exe = browser()
    names = sys.argv[1:] or ["[0-9][0-9]-*.html"]
    pages = sorted({p for n in names for p in HERE.glob(n)})
    if not pages:
        sys.exit("No poster HTML found.")

    rendered_pngs = []
    for html in pages:
        content = html.read_text(encoding="utf-8")
        is_landscape = "landscape" in content.lower()
        if is_landscape:
            win_size = "1123,794"
        else:
            win_size = "794,1123"

        url = html.as_uri()
        png = OUT / (html.stem + "-rifatto.png")

        run(
            exe,
            url,
            f"--window-size={win_size}",
            f"--force-device-scale-factor={SCALE}",
            f"--screenshot={png}",
        )
        rendered_pngs.append(png)
        print("PNG:", png)

    # Combine into a unified Cartelloni-rifatti.pdf
    if rendered_pngs and (len(pages) > 1 or not sys.argv[1:]):
        target_pdf = OUT / "Cartelloni-rifatti.pdf"
        try:
            pil_images = [Image.open(p).convert("RGB") for p in rendered_pngs]
            pil_images[0].save(
                str(target_pdf),
                save_all=True,
                append_images=pil_images[1:],
                resolution=240.0,
            )
        except KeyError:
            # Pillow built without JPEG support: build the PDF with PyMuPDF
            import fitz

            doc = fitz.open()
            for p in rendered_pngs:
                with Image.open(p) as im:
                    w, h = im.size
                page = doc.new_page(width=w * 72 / 240, height=h * 72 / 240)
                page.insert_image(page.rect, filename=str(p))
            doc.save(str(target_pdf), deflate=True)
        print("PDF:", target_pdf)


if __name__ == "__main__":
    main()
