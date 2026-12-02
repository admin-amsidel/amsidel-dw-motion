/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
// Products added on the website only, not in the brochure catalogue. catalogue.generated.ts is rewritten by
// tools/sync_catalogue.py; this file is not, so these products survive a catalogue sync.
// Images: public/images/catalogue-extra/<range>/<code>.webp (+ -sm.webp, at most 600 px, and -xs.webp from
// tools/make_icons.py); the source sheets they were cut from are kept outside the repo in
// ../image-originals/catalogue-extra.
import type { CatalogueItem } from './products';

const upvc = (code: string, name: string, sub: string, w: number, h: number, details: [string, string][]): CatalogueItem => {
  const slug = code.toLowerCase();
  return {
    slug,
    code,
    name,
    category: 'upvc',
    sub,
    image: `images/catalogue-extra/upvc/${slug}.webp`,
    thumb: `images/catalogue-extra/upvc/${slug}-sm.webp`,
    w,
    h,
    details,
  };
};

const WIN = 'Sliding windows · White series';
const DOOR = 'Sliding doors · White series';
const white: [string, string] = ['Colour', 'White'];

export const EXTRA_PRODUCTS: CatalogueItem[] = [
  upvc('UP-201', '2-Track Sliding Window', WIN, 438, 358, [['Type', '2 track, 2 panels'], white]),
  upvc('UP-202', '3-Track Sliding Window', WIN, 490, 358, [['Type', '3 track, 3 panels'], white]),
  upvc('UP-203', '4-Track Sliding Window', WIN, 558, 358, [['Type', '4 track, 4 panels'], white]),
  upvc('UP-204', 'Sliding Window with Grill', WIN, 457, 359, [['Type', '2 panels with safety grill'], white]),
  upvc('UP-205', 'Sliding Window with Mosquito Mesh', WIN, 476, 367, [['Type', '2 panels with a sliding mosquito-mesh shutter'], white]),
  upvc('UP-206', 'Sliding Window with Top Fixed', WIN, 511, 375, [['Type', '3 sliding panels below a fixed top light'], white]),
  upvc('UP-301', '2-Panel Sliding Door', DOOR, 386, 380, [['Type', '2 panels'], white]),
  upvc('UP-302', '3-Panel Sliding Door', DOOR, 471, 380, [['Type', '3 panels'], white]),
  upvc('UP-303', '4-Panel Sliding Door', DOOR, 520, 380, [['Type', '4 panels'], white]),
  upvc('UP-304', 'Sliding Door with Grill', DOOR, 406, 383, [['Type', '2 panels with safety grill'], white]),
  upvc('UP-305', 'Sliding Door with Mosquito Mesh', DOOR, 448, 383, [['Type', '2 panels with a sliding mosquito-mesh shutter'], white]),
  upvc('UP-306', 'Sliding Door with Top Fixed', DOOR, 484, 394, [['Type', '3 sliding panels below a fixed top light'], white]),
];
