/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
import { RenderMode, ServerRoute } from '@angular/ssr';
import { CATEGORIES, PRODUCTS } from './data/products';

// Every page is pre-rendered to static HTML at build time (`ng build`), so search engines, AI tools and link
// previews read the real content. There is no server: Cloudflare serves the files (wrangler.jsonc).
export const serverRoutes: ServerRoute[] = [
  { path: 'category/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => CATEGORIES.map((c) => ({ slug: c.slug })) },
  { path: 'product/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => PRODUCTS.map((p) => ({ slug: p.slug })) },
  // old /doors-windows/... links are redirected in the browser
  { path: 'doors-windows/**', renderMode: RenderMode.Client },
  // unknown addresses: Cloudflare sends /404.html (the pre-rendered /404 page)
  { path: '**', renderMode: RenderMode.Prerender },
];
