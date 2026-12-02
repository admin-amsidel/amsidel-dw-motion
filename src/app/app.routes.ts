/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { organizationLd, storeLd, websiteLd } from './shared/seo';

// Amsidel Doors & Windows website. The Amsidel Group page is a separate website (data/sites.ts).
// Every page is pre-rendered at build time (app.routes.server.ts). `title` and `data.description` are the page's
// search title and meta description (shared/seo.ts); category and product pages set their own.
const NOT_FOUND = {
  title: 'Page not found · Amsidel Doors & Windows',
  data: { description: 'This page does not exist. See our doors and windows ranges or contact Amsidel, Kothamangalam.', noindex: true },
  loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
};

export const routes: Routes = [
  // links from when the store lived under /doors-windows/... keep working
  {
    path: 'doors-windows',
    children: [
      {
        path: '**',
        redirectTo: (r) =>
          inject(Router).createUrlTree(['/', ...r.url.map((u) => u.path)], { queryParams: r.queryParams, fragment: r.fragment ?? undefined }),
      },
    ],
  },
  {
    path: '',
    loadComponent: () => import('./layout/store-shell/store-shell').then((m) => m.StoreShell),
    children: [
      {
        path: '',
        title: 'Doors & Windows Showroom in Kothamangalam · Amsidel',
        data: {
          description:
            'Doors and windows showroom in Thankalam, Kothamangalam: uPVC, aluminium, WPC, steel, membrane, skin and FRP, made to measure and installed. Free site visit.',
          jsonLd: () => [storeLd(), organizationLd(), websiteLd()],
        },
        loadComponent: () => import('./pages/store-home/store-home').then((m) => m.StoreHome),
      },
      {
        path: 'products',
        title: 'Doors & Windows Products · Amsidel, Kothamangalam',
        data: {
          description:
            'Browse uPVC and aluminium windows, WPC, steel, membrane, skin and FRP doors from Amsidel, Kothamangalam. Made to measure and installed. Get a free quote.',
        },
        loadComponent: () => import('./pages/products/products').then((m) => m.Products),
      },
      {
        path: 'category/:slug',
        loadComponent: () => import('./pages/category/category').then((m) => m.CategoryPage),
      },
      {
        path: 'product/:slug',
        loadComponent: () => import('./pages/product-detail/product-detail').then((m) => m.ProductDetail),
      },
      {
        path: 'about',
        title: 'About Amsidel Doors & Windows, Kothamangalam',
        data: {
          description:
            'Amsidel Doors & Windows, Thankalam, Kothamangalam: one team to measure, supply and install uPVC, aluminium, WPC and steel doors and windows.',
        },
        loadComponent: () => import('./pages/about/about').then((m) => m.About),
      },
      {
        path: 'projects',
        title: 'Projects & Inspiration · Amsidel Doors & Windows',
        data: {
          description:
            'Ideas for windows, entrance doors, sliding doors and interiors from Amsidel Doors & Windows, Kothamangalam. Find a style you like and ask for a quote.',
        },
        loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects),
      },
      {
        path: 'site-visit',
        title: 'Book a Free Site Visit · Amsidel Doors & Windows',
        data: {
          description:
            'Book a free site visit in Kothamangalam and nearby: we measure every opening, suggest the right doors and windows and send a clear, itemised quote.',
        },
        loadComponent: () => import('./pages/site-visit/site-visit').then((m) => m.SiteVisit),
      },
      {
        path: 'offers',
        title: 'Offers on Doors & Windows · Amsidel, Kothamangalam',
        data: {
          description:
            'Current offers on uPVC, aluminium, WPC and steel doors and windows at Amsidel, Thankalam, Kothamangalam. Ask for a quote or book a free site visit.',
        },
        loadComponent: () => import('./pages/offers/offers').then((m) => m.Offers),
      },
      {
        path: 'contact',
        title: 'Contact Amsidel Doors & Windows, Thankalam, Kothamangalam',
        data: {
          description:
            'Visit the Amsidel Doors & Windows showroom on Vimalagiri Bypass Road, Thankalam, Kothamangalam, call +91 79072 31647 or ask for a free quote online.',
          jsonLd: () => [storeLd()],
        },
        loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
      },
      // pre-rendered and saved as /404.html (tools/postbuild.mjs), which Cloudflare sends for unknown addresses
      { path: '404', ...NOT_FOUND },
      { path: '**', ...NOT_FOUND },
    ],
  },
];
