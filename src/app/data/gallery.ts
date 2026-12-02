/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
// Inspiration photos (public/images/gallery) with their alt text, for the projects page and the home page.
export interface GalleryImage {
  src: string;
  alt: string;
}

const ALTS = [
  'Sage-green flush interior door with black handle',
  'Sliding window on a modern house front',
  'Olive-framed French door with grid glass opening to a garden',
  'Large white sliding patio door opening to a living room',
  'Black-framed grid casement windows on a grey wall',
  'Bay window seat with large casement windows',
  'Wood-finish interior door with frosted glass strips',
  'Wood-finish entrance door with glass panel',
  'Light oak interior door with frosted glass lines',
  'Black aluminium sliding door opening to a patio',
  'Black-framed glazed doors on a house front',
  'Black-framed glass double doors in a living room',
  'Floor-to-ceiling aluminium sliding glass door',
  'Black aluminium French doors opening onto a patio',
  'White sliding glass doors on a house exterior',
];

export const GALLERY: GalleryImage[] = ALTS.map((alt, i) => ({ src: `images/gallery/gallery-${String(i + 1).padStart(2, '0')}.webp`, alt }));
