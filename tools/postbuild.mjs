/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
// Runs after `ng build` (npm "postbuild"). The build pre-renders every page to dist/amsidel-web/browser; this
//  1. saves the pre-rendered /404 page as 404.html, which Cloudflare sends with status 404 for unknown addresses
//     (wrangler.jsonc: not_found_handling "404-page"), and
//  2. writes sitemap.xml from the list of pre-rendered pages, so new products appear in it automatically.
import { copyFileSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://www.doors-windows.amsidel.com';
const dist = 'dist/amsidel-web';
const browser = join(dist, 'browser');

// 1. 404 page
const notFound = join(browser, '404', 'index.html');
if (!existsSync(notFound)) throw new Error('postbuild: the /404 page was not pre-rendered');
copyFileSync(notFound, join(browser, '404.html'));
rmSync(join(browser, '404'), { recursive: true });

// 2. sitemap
const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));
const paths = Object.keys(routes)
  .map((r) => (r.startsWith('/') ? r : '/' + r))
  .filter((r) => r !== '/404' && !r.includes('*'));
const priority = (p) => (p === '/' ? '1.0' : p === '/products' || p.startsWith('/category/') ? '0.9' : p.startsWith('/product/') ? '0.7' : '0.6');
// no <lastmod>: the build date would claim every page changed on every deploy, so search engines learn to ignore it
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths
    .sort((a, b) => priority(b).localeCompare(priority(a)) || a.localeCompare(b))
    .map((p) => `  <url><loc>${SITE}${p === '/' ? '/' : p}</loc><priority>${priority(p)}</priority></url>`),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(browser, 'sitemap.xml'), xml);
console.log(`postbuild: 404.html and sitemap.xml (${paths.length} pages) written`);
