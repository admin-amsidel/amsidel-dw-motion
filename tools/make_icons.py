#
# Copyright (c) 2026 IANEL Technologies. All rights reserved.
# Designed and developed by IANEL Technologies.
#
"""Makes the smallest product images ("-xs.webp", 160 px) from the "-sm.webp" thumbnails.

They are used where a product shows at 44 to 72 px: the menus, the home page's model lists, the other-range
links and the AMI chat (see iconOf() in src/app/data/products.ts). Only missing or out-of-date ones are made,
and ones whose "-sm" copy is gone are deleted. sync_catalogue.py runs this at the end; run it by hand after
adding images to public/images/catalogue-extra:

    python tools/make_icons.py
"""
from pathlib import Path

from PIL import Image

WEB = Path(__file__).resolve().parent.parent
FOLDERS = [WEB / 'public' / 'images' / 'catalogue', WEB / 'public' / 'images' / 'catalogue-extra']
ICON_MAX = 160
QUALITY = 80


def main() -> None:
    made = removed = 0
    for folder in FOLDERS:
        if not folder.exists():
            continue
        for sm in folder.rglob('*-sm.webp'):
            xs = sm.with_name(sm.name[: -len('-sm.webp')] + '-xs.webp')
            if xs.exists() and xs.stat().st_mtime >= sm.stat().st_mtime:
                continue
            with Image.open(sm) as im:
                im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
                im.thumbnail((ICON_MAX, ICON_MAX), Image.LANCZOS)
                im.save(xs, 'WEBP', quality=QUALITY, method=6)
            made += 1
        for xs in folder.rglob('*-xs.webp'):
            if not xs.with_name(xs.name[: -len('-xs.webp')] + '-sm.webp').exists():
                xs.unlink()
                removed += 1
    print(f'icons: {made} made, {removed} removed')


if __name__ == '__main__':
    main()
