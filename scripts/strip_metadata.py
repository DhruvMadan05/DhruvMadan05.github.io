#!/usr/bin/env python3
"""Remove private metadata (GPS, camera serials, names, dates) from photos and PDFs.

Usage:
    pip install Pillow pikepdf
    python3 scripts/strip_metadata.py [file or folder ...]

Without arguments, checks everything in ./images. Files that are already
clean are left alone, so it is safe to run as often as you like.
"""
import sys
from pathlib import Path

import pikepdf
from PIL import Image, ImageOps

from check_metadata import IMAGES, ROOT, problems


def strip_image(path: Path) -> None:
    with Image.open(path) as opened:
        if getattr(opened, "is_animated", False):
            raise ValueError("animated images are not supported")
        image_format = opened.format
        icc = opened.info.get("icc_profile")  # keeps colors right
        image = ImageOps.exif_transpose(opened)  # bake in rotation before dropping EXIF
        image.load()
    # Copying only the pixels leaves everything else behind.
    clean = Image.new(image.mode, image.size)
    if image.mode == "P":
        clean.putpalette(image.getpalette("RGBA"), "RGBA")
    clean.paste(image)
    options = {"quality": 95} if image_format in ("JPEG", "WEBP") else {}
    clean.save(path, format=image_format, icc_profile=icc, **options)


def strip_pdf(path: Path) -> None:
    with pikepdf.open(path, allow_overwriting_input=True) as pdf:
        if "/Info" in pdf.trailer:
            del pdf.trailer["/Info"]
        if "/Metadata" in pdf.Root:
            del pdf.Root["/Metadata"]
        pdf.save(path)


def main() -> int:
    targets = [Path(arg) for arg in sys.argv[1:]] or [ROOT / "images"]
    missing = [str(target) for target in targets if not target.exists()]
    if missing:
        print(f"not found: {', '.join(missing)}")
        return 1

    failed = stripped = 0
    for target in targets:
        for path in sorted(target.rglob("*")) if target.is_dir() else [target]:
            suffix = path.suffix.lower()
            if not path.is_file() or not problems(path):
                continue
            try:
                if suffix in IMAGES:
                    strip_image(path)
                elif suffix == ".pdf":
                    strip_pdf(path)
                remaining = problems(path)
            except (OSError, ValueError, pikepdf.PdfError) as error:
                remaining = [str(error)]
            if remaining:
                failed += 1
                print(f"NOT CLEAN: {path} ({', '.join(remaining)})")
            else:
                stripped += 1
                print(f"stripped: {path}")
    print(f"done. {stripped} file(s) stripped.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
