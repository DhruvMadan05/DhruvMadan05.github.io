#!/usr/bin/env python3
"""Fail if any file in the repo carries private metadata, or is a private file.

Usage:
    pip install Pillow pikepdf
    python3 scripts/check_metadata.py

Runs automatically on GitHub for every push (.github/workflows/privacy-check.yml).
Only the names of the tags are printed, never their values, because the
output of a public repo's checks is public too.
"""
import subprocess
import sys
from pathlib import Path

import pikepdf
from PIL import ExifTags, Image

ROOT = Path(__file__).resolve().parent.parent
IMAGES = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".tif", ".tiff"}
UNSUPPORTED = {".heic", ".heif", ".avif", ".dng", ".cr2", ".cr3", ".raf", ".mov", ".mp4"}
PRIVATE_FILES = {".DS_Store", ".env"}

# Tags that only describe how to draw the pixels.
HARMLESS_EXIF = {"Orientation", "ColorSpace", "ExifImageWidth", "ExifImageHeight", "ExifOffset",
                 "XResolution", "YResolution", "ResolutionUnit", "YCbCrPositioning",
                 "ExifVersion", "ComponentsConfiguration", "FlashPixVersion", "SceneCaptureType"}
TEXT_BLOCKS = {"xmp", "XML:com.adobe.xmp", "comment", "Comment",
               "Raw profile type exif", "Raw profile type iptc", "Raw profile type xmp"}

# Photoshop blocks hold captions, names and thumbnails. Empty ones are
# harmless, and so is this checksum.
IPTC_CHECKSUM = 0x0425


def image_problems(path: Path) -> list[str]:
    with Image.open(path) as image:
        image.load()  # PNG text can sit after the pixels
        exif = image.getexif()
        tags = [ExifTags.TAGS.get(tag, hex(tag)) for tag in exif]
        tags += [ExifTags.TAGS.get(tag, hex(tag)) for tag in exif.get_ifd(ExifTags.IFD.Exif)]
        found = [tag for tag in tags if tag not in HARMLESS_EXIF]
        if exif.get_ifd(ExifTags.IFD.GPSInfo):
            found.append("GPS location")
        found += [key for key in image.info if key in TEXT_BLOCKS]
        blocks = image.info.get("photoshop", {})
        if any(data for block, data in blocks.items() if block != IPTC_CHECKSUM):
            found.append("Photoshop/IPTC")
        found += [f"text: {key}" for key in getattr(image, "text", {}) if key not in TEXT_BLOCKS]
    return found


def pdf_problems(path: Path) -> list[str]:
    with pikepdf.open(path) as pdf:
        found = [f"PDF {key}" for key in pdf.docinfo.keys()]
        if "/Metadata" in pdf.Root:
            found.append("PDF XMP")
    return found


def problems(path: Path) -> list[str]:
    suffix = path.suffix.lower()
    if path.name in PRIVATE_FILES:
        return ["file should not be published"]
    if suffix in UNSUPPORTED:
        return ["can't be checked; export it as .jpg first"]
    if suffix in IMAGES:
        return image_problems(path)
    if suffix == ".pdf":
        return pdf_problems(path)
    return []


def main() -> int:
    listed = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=ROOT, check=True, capture_output=True, text=True).stdout
    failed = 0
    for name in sorted(set(filter(None, listed.split("\0")))):
        path = ROOT / name
        found = problems(path) if path.is_file() else []
        if found:
            failed += 1
            print(f"{name}: {', '.join(found)}")
    if failed:
        print(f"\n{failed} file(s) with private metadata. Run: python3 scripts/strip_metadata.py")
        return 1
    print("No private metadata found.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
