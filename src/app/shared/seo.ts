/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
// Search and sharing tags for every page: <title>, meta description, canonical link, Open Graph / Twitter cards and
// JSON-LD structured data. Pages with a fixed title get them from their route (`title` + `data.description` in
// app.routes.ts, applied by SeoTitleStrategy); category and product pages call Seo.update() themselves.
// The pages are pre-rendered at build time, so all of this is in the HTML that search engines and link previews read.
import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE } from '../data/site.config';

export interface SeoPage {
  title: string;
  /** 140–160 characters: what, where, and what to do next. */
  description: string;
  /** Path of this page, e.g. "/category/upvc" (no query string). */
  path: string;
  /** Share image, relative to the site root. Defaults to the site share card. */
  image?: string;
  type?: 'website' | 'product';
  /** Structured data for this page (schema.org objects). */
  jsonLd?: object[];
  /** Keep the page out of search results (the 404 page). */
  noindex?: boolean;
}

/** Shared when a page has no image of its own (1200 × 630). */
const SHARE_IMAGE = 'brand/share-card.jpg';

export const absUrl = (path: string) => SITE.url + (path.startsWith('/') ? path : '/' + path);

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly doc = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  update(p: SeoPage): void {
    const url = absUrl(p.path === '/' ? '/' : p.path.replace(/\/+$/, ''));
    const image = absUrl(p.image ?? SHARE_IMAGE);
    this.title.setTitle(p.title);
    this.tag('name', 'description', p.description);
    this.tag('name', 'robots', p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    this.tag('property', 'og:site_name', SITE.brand);
    this.tag('property', 'og:locale', 'en_IN');
    this.tag('property', 'og:type', p.type === 'product' ? 'product' : 'website');
    this.tag('property', 'og:title', p.title);
    this.tag('property', 'og:description', p.description);
    this.tag('property', 'og:url', url);
    this.tag('property', 'og:image', image);
    this.tag('name', 'twitter:card', 'summary_large_image');
    this.tag('name', 'twitter:title', p.title);
    this.tag('name', 'twitter:description', p.description);
    this.tag('name', 'twitter:image', image);
    this.canonical(p.noindex ? null : url);
    this.jsonLd(p.jsonLd ?? []);
  }

  private tag(attr: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
  }

  private canonical(url: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private jsonLd(items: object[]): void {
    this.doc.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove());
    if (!items.length) return;
    const s = this.doc.createElement('script');
    s.setAttribute('type', 'application/ld+json');
    s.setAttribute('data-seo', '');
    // "<" is escaped so no text in the data can close the script tag
    const data = items.length === 1 ? items[0] : { '@context': 'https://schema.org', '@graph': items.map(({ '@context': _, ...rest }: any) => rest) };
    s.textContent = JSON.stringify(data).replace(
      /</g,
      '\\u003c',
    );
    this.doc.head.appendChild(s);
  }
}

/** Pages with a fixed `title` in app.routes.ts: title, description and the rest from the route. */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly seo = inject(Seo);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state);
    if (title === undefined) return; // category and product pages set their own
    let route = state.root;
    while (route.firstChild) route = route.firstChild;
    const data = route.data as { description?: string; jsonLd?: () => object[]; noindex?: boolean };
    this.seo.update({
      title,
      description: data.description ?? DEFAULT_DESCRIPTION,
      path: state.url.split(/[?#]/)[0] || '/',
      jsonLd: data.jsonLd?.(),
      noindex: data.noindex,
    });
  }
}

export const DEFAULT_DESCRIPTION =
  'Doors and windows showroom in Thankalam, Kothamangalam: uPVC, aluminium, WPC, steel, membrane, skin and FRP, made to measure and installed. Free site visit.';

/* ---------- structured data ---------- */

const ID = {
  store: SITE.url + '/#store',
  org: SITE.url + '/#organization',
  site: SITE.url + '/#website',
};

/** The showroom: a local business (Store + HomeAndConstructionBusiness). */
/** The showroom's postal address (the same in every block, as on the Google Business Profile). */
function addressLd(): object {
  const s = SITE.showroom;
  return {
    '@type': 'PostalAddress',
    streetAddress: [s.building, s.street].filter(Boolean).join(', '),
    addressLocality: s.town,
    addressRegion: s.state,
    postalCode: s.pin,
    addressCountry: s.country,
  };
}

export function storeLd(): object {
  const s = SITE.showroom;
  return {
    '@context': 'https://schema.org',
    '@type': ['Store', 'HomeAndConstructionBusiness'],
    '@id': ID.store,
    name: SITE.brand,
    legalName: SITE.company,
    url: SITE.url + '/',
    logo: absUrl('brand/asd-dw-logo-2x.webp'),
    image: absUrl(SHARE_IMAGE),
    telephone: SITE.phone.replace(/\s+/g, ''),
    email: SITE.email || SITE.altEmail,
    description: DEFAULT_DESCRIPTION,
    address: addressLd(),
    geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng },
    hasMap: s.map,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: SITE.openingHours.days, opens: SITE.openingHours.opens, closes: SITE.openingHours.closes },
    ],
    areaServed: SITE.serviceAreas.map((name) => ({ '@type': 'City', name })),
    parentOrganization: { '@id': ID.org },
    sameAs: [s.map, ...Object.values(SITE.social).filter(Boolean)],
  };
}

export function organizationLd(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ID.org,
    name: SITE.company,
    legalName: SITE.company,
    brand: { '@type': 'Brand', name: SITE.brand },
    url: SITE.url + '/',
    logo: absUrl('brand/asd-dw-logo-2x.webp'),
    email: SITE.email || SITE.altEmail,
    address: addressLd(),
    contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone.replace(/\s+/g, ''), contactType: 'customer service', areaServed: 'IN' },
  };
}

export function websiteLd(): object {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': ID.site, name: SITE.brand, url: SITE.url + '/', publisher: { '@id': ID.org } };
}

/** Home > … breadcrumb trail: [name, path] pairs, the last one is the page itself. */
export function breadcrumbLd(trail: [string, string][]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absUrl(path) })),
  };
}

/**
 * `lead`, then as many of `items` as fit, then `tail` (the call to action), within `max` characters. Items are
 * used whole or not at all, so the text is never cut off mid-phrase; they are joined with `sep`.
 */
export function describe(lead: string, items: string[], tail: string, max = 158, sep = ', '): string {
  let mid = '';
  for (const raw of items) {
    let item = raw.replace(/\s+/g, ' ').trim().replace(/[.\s]+$/, '');
    if (!item) continue;
    // mid-sentence: "Weather sealed" -> "weather sealed" (but not "uPVC", "WPC" or "EPDM")
    if (mid && sep === ', ' && /^[A-Z][a-z]/.test(item)) item = item[0].toLowerCase() + item.slice(1);
    const next = mid ? mid + sep + item : item;
    if (lead.length + next.length + tail.length + 3 <= max) mid = next;
  }
  return [lead, mid && mid + '.', tail].filter(Boolean).join(' ');
}
