/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from '../../data/products';

/**
 * Any address that doesn't exist. Pre-rendered as /404.html, which Cloudflare sends with status 404
 * (wrangler.jsonc: not_found_handling "404-page"), so old or mistyped links are not indexed as copies of the home page.
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section nf">
      <div class="container nf__inner">
        <p class="kicker">Error 404</p>
        <h1>We couldn't find that page</h1>
        <p class="nf__lead">The link may be old or mistyped. Try one of our product ranges, or get in touch and we'll help.</p>
        <ul class="nf__ranges">
          @for (c of ranges; track c.slug) {
            <li><a [routerLink]="['/category', c.slug]">{{ c.name }}</a></li>
          }
        </ul>
        <div class="nf__cta">
          <a class="btn btn--dark" routerLink="/">Go to the home page</a>
          <a class="btn btn--outline" routerLink="/products">All products</a>
          <a class="btn btn--outline" routerLink="/contact">Contact us</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .nf { padding-block: 72px 96px; }
    .nf__inner { max-width: 760px; text-align: center; display: grid; gap: 18px; justify-items: center; }
    .nf h1 { margin: 0; font-family: var(--display); font-weight: 400; font-size: clamp(2rem, 4vw, 2.8rem); }
    .nf__lead { margin: 0; color: var(--muted); max-width: 560px; }
    .nf__ranges { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 10px; }
    .nf__ranges a {
      display: inline-block; padding: 8px 14px; border: 1px solid var(--line, #e3ddd3); border-radius: 999px;
      color: var(--ink); text-decoration: none; font-size: .92rem;
    }
    .nf__ranges a:hover { border-color: var(--ink); }
    .nf__cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 8px; }
  `,
})
export class NotFound {
  protected readonly ranges = CATEGORIES;
}
