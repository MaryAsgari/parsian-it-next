#!/usr/bin/env python3
"""
Create lightweight .webp copies of portfolio screenshots.

  python3 scripts/optimize-portfolio-images.py            # public/portfoliop
  python3 scripts/optimize-portfolio-images.py --force    # rebuild existing

For every png/jpg in public/portfoliop/<project>/ it writes <name>.webp next
to it (max 1600 px wide, quality 80). Originals are kept. The site
(lib/buildJackPortfolioContent.ts) serves the .webp when one exists.
Requires Pillow: pip install pillow
"""
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'public' / 'portfoliop'
MAX_W = 1600
QUALITY = 80
force = '--force' in sys.argv

before = after = 0
for src in sorted(ROOT.rglob('*')):
    if src.suffix.lower() not in {'.png', '.jpg', '.jpeg'}:
        continue
    dst = src.with_suffix('.webp')
    if dst.exists() and not force:
        continue
    im = Image.open(src)
    im = im.convert('RGBA') if im.mode in ('P', 'LA', 'RGBA') else im.convert('RGB')
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=QUALITY, method=6)
    before += src.stat().st_size
    after += dst.stat().st_size
    print(f'{src.relative_to(ROOT)}: {src.stat().st_size // 1024} KB -> {dst.stat().st_size // 1024} KB')

if before:
    print(f'total {before / 1048576:.1f} MB -> {after / 1048576:.1f} MB')
