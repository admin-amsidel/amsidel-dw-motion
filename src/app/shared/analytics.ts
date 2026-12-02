/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
// Google Analytics 4. Off until SITE.ga4 holds a measurement ID (data/site.config.ts). Page views (including the
// in-app page changes) come from GA4's enhanced measurement; this adds the enquiry events to mark as key events
// (conversions) in GA4 > Admin > Events: phone_click, whatsapp_click, email_click and generate_lead.
import { SITE } from '../data/site.config';

type Gtag = (...args: unknown[]) => void;
const w = () => (typeof window === 'undefined' ? undefined : (window as unknown as { gtag?: Gtag; dataLayer?: unknown[] }));

let started = false;

/** Loads GA4 once, in the browser only. */
export function startAnalytics(): void {
  const win = w();
  if (!win || started || !SITE.ga4) return;
  started = true;
  win.dataLayer = win.dataLayer ?? [];
  win.gtag = function () {
    // gtag.js reads the `arguments` object itself, not an array
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  win.gtag('js', new Date());
  win.gtag('config', SITE.ga4);
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(SITE.ga4);
  document.head.appendChild(s);

  // calls, WhatsApp and email links anywhere on the site
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      const page = location.pathname;
      if (href.startsWith('tel:')) track('phone_click', { page });
      else if (href.includes('wa.me/') || href.includes('whatsapp.com')) track('whatsapp_click', { page });
      else if (href.startsWith('mailto:')) track('email_click', { page });
    },
    { capture: true },
  );
}

/** Sends a GA4 event (no-op without analytics). */
export function track(event: string, params: Record<string, string> = {}): void {
  w()?.gtag?.('event', event, params);
}
