/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, TitleStrategy, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { SeoTitleStrategy } from './shared/seo';

// A fully static site: no backend. Pages are pre-rendered at build time (app.config.server.ts). Enquiry emails go straight from the browser through EmailJS (shared/enquiry.ts).
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // pages arrive pre-rendered; the app takes over that markup instead of drawing it again (clicks made while it
    // starts are replayed)
    provideClientHydration(withEventReplay()),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
    ),
    // page title, description, canonical, share tags and structured data (shared/seo.ts)
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
  ],
};
