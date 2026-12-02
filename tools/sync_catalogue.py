"""
Copyright (c) 2026 IANEL Technologies. All rights reserved.

Syncs the website with the catalogue after catalogue revisions (see CATALOGUE-CHANGES.md in the catalogue folder).

Unlike import_catalogue.py, which wipes public/images/catalogue and re-creates every image, this script only:
  * DELETES the images of products / reference sheets that are no longer in the catalogue,
  * ADDS images for products that are new in the catalogue,
  * UPDATES images whose photo was replaced in the catalogue (source-photos/replace, frp, steel-windows),
  * KEEPS every other website image as it is (the website has its own cleaned / redrawn images),
and rewrites src/app/data/catalogue.generated.ts from the catalogue's website.json.

Usage (from the amsidel-dw-motion folder):
    python tools/sync_catalogue.py "D:/02-Personal/Amsidel/amsidel-Brochere/new-combined/complete-catalogue"
    add --dry-run to only print what would change.
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from import_catalogue import (APPLICATIONS, EXCLUDED_SECTIONS, FULL_MAX, QUALITY_FULL, QUALITY_THUMB, SHORT,  # noqa: E402
                              THUMB_MAX, slugify, to_webp)
import make_icons  # noqa: E402

WEB = Path(__file__).resolve().parent.parent
IMG = WEB / 'public' / 'images' / 'catalogue'
TS = WEB / 'src' / 'app' / 'data' / 'catalogue.generated.ts'
GROUP = {'upvc': 'doors-windows', 'aluminium': 'doors-windows', 'wpc': 'doors-windows', 'steel': 'doors-windows',
         'membrane': 'doors', 'laminated': 'doors', 'skin': 'doors', 'frp': 'doors', 'designer': 'doors'}
APPLICATIONS = {**APPLICATIONS, 'steel': ['Main entrances', 'Independent houses', 'Villas', 'Window openings']}


# ---- Website corrections not (yet) in the catalogue's website.json: catalogue revision 9 (2026-12-02), see
# WEBSITE-CORRECTIONS.md. Applied on every sync, so they stay until the catalogue data has them too (then they
# simply change nothing).
REMOVED_CODES = {'ST-201', 'ST-202', 'ST-203', 'ST-204', 'ST-205',  # imported steel doors
                 'AL-202',  # sliding & casement windows with safety grill
                 'AL-COLOURS'}  # aluminium colour card (reference sheet), removed from the website on 2026-12-02
NEW_NAMES = {
    # WPC louver windows: the section name already says "louver"
    'WP-201': '2-Shutter Window', 'WP-202': 'Bay Window', 'WP-203': 'Window with Top Shutters',
    'WP-204': '3-Shutter Wide Window', 'WP-205': 'Single Window', 'WP-206': '3-Shutter Window',
    'WP-207': '2-Shutter Wide Window', 'WP-208': 'Window with Centre Top Light', 'WP-209': '4-Shutter Window',
    'WP-228': '2 Shutter Ventilator', 'ST-W48': '2 Shutter Ventilator',
}
NEW_INTROS = {
    'steel': 'Galvanised steel entrance doors with real-wood-look and modern finishes, in single, mother-son and double '
             'formats, and matching steel windows with safety grilles and louvers. Classic door series use a 70 mm '
             'frame; premium series a 90 mm frame.',
}


def louver(text: str) -> str:
    """Amsidel spells it "louver": Louvre -> Louver, louvres -> louvers."""
    return re.sub(r'\b([Ll])ouvre(s?)\b', lambda m: m[1] + 'ouver' + m[2], text)


def apply_corrections(site: dict) -> None:
    site['products'] = [p for p in site['products'] if p['code'] not in REMOVED_CODES]
    for p in site['products']:
        p['name'] = louver(NEW_NAMES.get(p['code'], p['name']))
        p['sub'] = louver(p['sub'])
        if isinstance(p.get('details'), dict):
            p['details'] = {k: louver(v) for k, v in p['details'].items()}
    for c in site['categories']:
        c['intro'] = louver(NEW_INTROS.get(c['id'], c['intro']))
        c['tag'] = louver(c['tag'])
        c['feats'] = [louver(f) for f in c['feats']]


def current_items() -> dict:
    """code -> item, for products and reference sheets currently on the website."""
    text = TS.read_text(encoding='utf-8')
    out = {}
    for name in ('GENERATED_PRODUCTS', 'GENERATED_REFERENCES'):
        m = re.search(rf'export const {name}: CatalogueItem\[\] = (\[.*?\n\]);', text, re.S)
        for it in json.loads(m.group(1)):
            out[it['code']] = it
    return out


def replaced_codes(src: Path) -> set:
    """Codes whose catalogue photo was replaced by an Amsidel-supplied photo."""
    codes = set()
    for folder in ('replace', 'frp'):
        d = src / 'source-photos' / folder
        if d.exists():
            codes |= {f.stem.upper() for f in d.iterdir() if f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp')}
    return codes


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry-run' in sys.argv
    src = Path(args[0]).resolve()
    site = json.loads((src / 'data' / 'website.json').read_text(encoding='utf-8'))
    apply_corrections(site)
    have = current_items()
    force = replaced_codes(src)

    target = [p for p in site['products'] if p['sub'] not in EXCLUDED_SECTIONS]
    target_codes = {p['code'] for p in target}
    added, updated, kept, removed = [], [], [], []

    # ---- remove
    for code, it in have.items():
        if code not in target_codes:
            removed.append(code)
            for rel in (it['image'], it['thumb']):
                f = WEB / 'public' / rel
                if f.exists() and not dry:
                    f.unlink()

    # ---- add / update / keep
    products, references = [], []
    for p in target:
        code = p['code']
        rel = f"images/catalogue/{p['cat']}/{code.lower()}.webp"
        thumb = f"images/catalogue/{p['cat']}/{code.lower()}-sm.webp"
        full = WEB / 'public' / rel
        if code not in have or not full.exists():
            action = added
        elif code in force:
            action = updated
        else:
            action = kept
        action.append(code)
        if action is not kept and not dry:
            to_webp(src / p['img'], full, FULL_MAX, QUALITY_FULL)
            to_webp(src / p['img'], WEB / 'public' / thumb, THUMB_MAX, QUALITY_THUMB)
        if full.exists():
            with Image.open(full) as im:
                w, h = im.size
        else:
            w, h = p['w'], p['h']
        item = {'slug': slugify(code), 'code': code, 'name': p['name'], 'category': p['cat'], 'sub': p['sub'],
                'image': rel, 'thumb': thumb, 'w': w, 'h': h}
        if p['kind'] == 'product':
            item['details'] = [[k, v] for k, v in p['details'].items()]
            products.append(item)
        else:
            references.append(item)

    # ---- ranges
    categories = []
    for c in site['categories']:
        cid = c['id']
        banner = WEB / 'public' / 'images' / 'banners' / f'{cid}.webp'
        if not banner.exists() and not dry:
            to_webp(src / c['hero'], banner, 2400, QUALITY_FULL)
        categories.append({
            'slug': cid, 'name': c['title'], 'short': SHORT[cid], 'group': GROUP[cid], 'tagline': c['tag'],
            'description': c['intro'], 'features': c['feats'], 'applications': APPLICATIONS[cid],
            'banner': f'images/banners/{cid}.webp',
            'thumb': next(p['thumb'] for p in products if p['category'] == cid),
        })

    if not dry:
        body = (
            '/*\n * Copyright (c) 2026 IANEL Technologies. All rights reserved.\n'
            ' * Designed and developed by IANEL Technologies.\n */\n'
            '// GENERATED by tools/import_catalogue.py / tools/sync_catalogue.py from the catalogue. Do not edit by hand:\n'
            '// change the catalogue data and run the script again (wording overrides belong in products.ts).\n'
            "import type { CatalogueCategory, CatalogueItem } from './products';\n\n"
            f'export const GENERATED_CATEGORIES: CatalogueCategory[] = {json.dumps(categories, ensure_ascii=False, indent=2)};\n\n'
            f'export const GENERATED_PRODUCTS: CatalogueItem[] = {json.dumps(products, ensure_ascii=False, indent=1)};\n\n'
            f'export const GENERATED_REFERENCES: CatalogueItem[] = {json.dumps(references, ensure_ascii=False, indent=1)};\n'
        )
        TS.write_text(body, encoding='utf-8')
        # the 160 px "-xs" copies of the thumbnails (and removal of ones whose product is gone)
        make_icons.main()
        # empty range folders (removed ranges)
        for d in IMG.iterdir():
            if d.is_dir() and not any(d.iterdir()):
                d.rmdir()

    report = {'removed': removed, 'added': added, 'updated': updated, 'kept': len(kept),
              'ranges': [c['slug'] for c in categories], 'products': len(products), 'references': len(references)}
    (WEB / 'tools' / 'last_sync.json').write_text(json.dumps(report, indent=1), encoding='utf-8')
    print(('DRY RUN: ' if dry else '') + f"removed {len(removed)}, added {len(added)}, updated {len(updated)}, kept {len(kept)}")
    print(f"{len(categories)} ranges, {len(products)} products, {len(references)} reference sheets")


if __name__ == '__main__':
    main()
