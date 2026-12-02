# SEO Review: Amsidel Doors & Windows

- **Website:** https://www.doors-windows.amsidel.com/
- **Google Business Profile:** "Amsidel Doors and Windows" (Google ID `/g/11z_kzc95y`)
- **Showroom address (from the second evaluation, to be checked against the Business Profile):** XXX/377 K6, Seashell Arcade, Vimalagiri Bypass Road, Thankalam, Kothamangalam, Kerala 686691. "XXX" is a placeholder in the source; replace it with the real building number.
- **Review date:** 2 December 2026
- **Type:** Review only. No changes were made to the website or the profile.
- **Second evaluation:** a separate SEO evaluation ("AMSIDEL Local Search Visibility Project") was compared with this review. Section 11 lists where the two agree and where they differ. The address and the target market (Kothamangalam) come from that evaluation.

---

## 1. Summary

The website looks good to visitors and the product content is solid once it loads. Search engines have a harder time with it, though. Three problems hold it back:

1. **Crawlers that don't run JavaScript see a blank page.** The server sends an empty page shell, and all text, headings and links are added by JavaScript in the browser. Google can render this, but with a delay. Bing does so only partly, and AI search tools (ChatGPT, Perplexity, Claude) mostly cannot.
2. **There is no `robots.txt`, no `sitemap.xml` and no real 404 page.** All of these return the homepage instead.
3. **The site never says where the business is.** There is no address, city or service area anywhere on the site, so Google cannot connect the website to the Business Profile or rank it for local searches.

Fixing these three things will do more than everything else in this document put together.

### Overall status by area

| Area | Status | Main issue |
|---|---|---|
| Technical SEO | 🔴 Poor | Content is visible only after JavaScript runs; no robots.txt or sitemap; soft 404s; duplicate addresses |
| On-page SEO | 🟠 Needs work | Same meta description on every page; home page H1 is "Sliding Window" |
| Local SEO | 🔴 Poor | No address or service area on the site |
| Structured data (schema) | 🔴 None | No structured data on any page |
| Content and trust (E-E-A-T) | 🟠 Needs work | No founding year, team, certifications, testimonials or guides |
| Images | 🟡 Fair | WebP and lazy loading are good; many images have no alt text |
| Performance | ⚪ Not measured | Page weight looks reasonable; speed scores still to be checked |
| AI search readiness | 🔴 Poor | AI crawlers see an empty page; no llms.txt |
| Analytics | 🔴 Missing | No Google Analytics or Tag Manager found |

### What already works well

- HTTPS through Cloudflare.
- Clean, readable page addresses (`/category/upvc`, `/product/up-101`).
- WebP images with lazy loading and fixed width and height.
- Each page type has its own title (e.g. "uPVC Doors & Windows · Amsidel Doors & Windows").
- Good category and product descriptions, with highlights and uses, once the page renders.
- Strong internal linking between categories, products and related products.
- Call, WhatsApp and quote buttons are visible on every page.
- Reasonable page weight (about 250 KB of compressed JavaScript on the home page).

---

## 2. Technical SEO

### 2.1 Page content is only visible after JavaScript runs 🔴 Critical

**What we found:** the HTML that the server sends contains only an empty `<app-root></app-root>` element and the loading animation. There are no headings, no body text, no product links, no canonical tag and no structured data.

**Why it matters:**
- Google has to put each page in a queue to render the JavaScript, which slows down indexing.
- Bing renders JavaScript only partly.
- AI crawlers (GPTBot, PerplexityBot, ClaudeBot) mostly don't run JavaScript, so they can't see or quote the site.
- Social apps (WhatsApp, Facebook, LinkedIn) can't build link previews.

**Recommendation:** pre-render every page at build time with Angular's built-in server-side rendering (`@angular/ssr`, prerender mode). The site has about 9 fixed pages, 7 category pages and around 60 product pages. The product data is already bundled with the site, so every page can be generated as static HTML in advance.

**How to check it's fixed:** open "View page source" (not Inspect) on any page. The H1, the body text and the product links should be in the source.

### 2.2 No robots.txt, no sitemap.xml, and missing pages return the homepage 🔴 Critical

**What we found:**

| URL | What it should return | What it returns |
|---|---|---|
| `/robots.txt` | A plain-text robots file | The homepage HTML (status 200) |
| `/sitemap.xml` | An XML sitemap | The homepage HTML (status 200) |
| `/llms.txt` | A plain-text summary for AI tools | The homepage HTML (status 200) |
| `/this-page-does-not-exist-xyz` | Status 404 | The homepage HTML (status 200) |

**Why it matters:** search engines can't find a sitemap, and every mistyped or old address looks like a duplicate homepage (Google calls this a "soft 404").

**Recommendation:**
- Add a real `robots.txt` that allows crawling and gives the sitemap's address.
- Add a `sitemap.xml` listing the home, products, about, projects, site-visit, offers and contact pages, all 7 category pages and every product page.
- Make unknown addresses return a proper 404 page with links back to the products, instead of quietly sending visitors to the homepage.
- Optional: add an `llms.txt` summarising the business, its product ranges and contact details.

### 2.3 The same site loads at several addresses 🟠 High

**What we found:** each of these addresses loads the full site with status 200 and no redirect:
- `http://www.doors-windows.amsidel.com/` (not secure)
- `https://www.doors-windows.amsidel.com/`
- `https://doors-windows.amsidel.com/` (without www)

No page has a canonical tag. Filtered addresses such as `/products?type=upvc` also create extra copies of the products page.

**Recommendation:**
- In Cloudflare, turn on "Always Use HTTPS" and add a 301 redirect from the no-www address to `https://www.doors-windows.amsidel.com`.
- Add a canonical tag to every page that points to its own `https://www.` address. On `/products?type=…` pages, point the canonical to `/products` (or give the filters their own proper category pages).
- Optional: add an HSTS header once the redirects are confirmed working.

### 2.4 No analytics 🟠 High

**What we found:** there is no Google Analytics 4 or Google Tag Manager code in the page or in the JavaScript files.

**Recommendation:**
- Install Google Analytics 4 and track calls, WhatsApp clicks and quote form submissions as conversions.
- Verify the site in Google Search Console and submit the sitemap.
- Also verify it in Bing Webmaster Tools.

### 2.5 The loading screen may slow first paint ⚪ To check

A full-screen animated loader covers the page until the app starts (with a 15-second fallback). The home page also loads a 3D scene (about 139 KB compressed) and four animation scripts. This may delay Largest Contentful Paint (LCP) on mid-range phones.

**Recommendation:** run [PageSpeed Insights](https://pagespeed.web.dev/) for mobile and desktop. If LCP is above 2.5 s, think about showing real content straight away (pre-rendering helps here) and loading the 3D scene after the first paint.

---

## 3. On-page SEO

### 3.1 Every page has the same meta description 🟠 High

The home, products, category and product pages all use:

> "Amsidel Doors & Windows: uPVC, aluminium and WPC doors and windows, steel doors, plus membrane, laminated, skin, FRP, designer and mahogany doors."

**Recommendation:** write a unique description of 140–160 characters for each page that mentions the product, a benefit, the location and a call to action. Examples:

| Page | Suggested description |
|---|---|
| Home | Doors and windows showroom in Thankalam, Kothamangalam: uPVC, aluminium, WPC, steel and FRP, made to measure and installed. Free site visit. |
| Steel category | Steel entrance doors in Kothamangalam: secure, termite-proof and low maintenance. See designs at our Thankalam showroom or book a free site visit. |
| WPC category | WPC doors and frames in Kothamangalam that look like wood and resist termites and water. Visit AMSIDEL, Thankalam, or call +91 79072 31647. |
| uPVC category | uPVC sliding, casement and tilt & turn windows in Kothamangalam. Weather-sealed and low maintenance. Free measurement at your site. |
| Product UP-101 | uPVC sliding windows and doors (UP-101) with multi-point locks and up to 24 mm glazing. Made to measure. Get a free quote. |

### 3.2 The home page H1 is "Sliding Window" 🟠 High

The home page's main heading comes from the label on the 3D product carousel, so it reads "Sliding Window". It should describe the business and its location instead.

**Suggested H1:** "Doors and Windows Showroom in Kothamangalam". Keep the carousel label as normal text, not as an H1.

### 3.3 Titles don't mention a location 🟡 Medium

| Page | Current title | Suggested title |
|---|---|---|
| Home | Amsidel Doors & Windows | Doors & Windows Showroom in Kothamangalam · AMSIDEL |
| Steel category | Steel Doors & Windows · Amsidel Doors & Windows | Steel Doors in Kothamangalam · AMSIDEL Doors & Windows |
| WPC category | WPC Doors, Windows & Frames · Amsidel Doors & Windows | WPC Doors in Kothamangalam · AMSIDEL |
| uPVC category | uPVC Doors & Windows · Amsidel Doors & Windows | uPVC Windows & Doors in Kothamangalam · AMSIDEL |
| Contact | Contact · Amsidel Doors & Windows | Contact AMSIDEL Doors & Windows, Thankalam, Kothamangalam |

The steel and WPC title formats come from the second evaluation. They are applied here to the existing category pages rather than to new pages (see 11.2).

The title in the raw HTML (what crawlers that don't run JavaScript read) is "Amsidel Enterprises Private Limited". Pre-rendering will fix this.

### 3.4 No social sharing tags 🟡 Medium

There are no Open Graph or Twitter Card tags. WhatsApp is the main way customers contact the business, so a shared product link should show an image, a title and a description.

**Recommendation:** add `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:type` and `twitter:card` to every page. Product pages should use the product's own image.

### 3.5 Image alt text 🟡 Medium

| Page | Images | Without alt text |
|---|---|---|
| Home | 80 | 29 |
| Products | 47 | 9 |
| uPVC category | 21 | 15 |

Most of the missing ones are the small product thumbnails in the menu (`*-sm.webp`).

**Recommendation:** give each product image descriptive alt text, e.g. "uPVC sliding window, white frame, UP-101". Keep `alt=""` only for purely decorative images, such as the logo in the loading screen.

---

## 4. Local SEO (on the website)

### 4.1 No address, city or service area 🔴 Critical

**What we found:**
- The site shows a phone number, two email addresses and opening hours.
- It does not show a street address, city, district, state or PIN code anywhere.
- The only place name on the site is "India" in the phone-country dropdown.
- The contact page has no map.

The Google Business Profile pin is at about **10.0629° N, 76.6136° E**. This matches the showroom address given in the second evaluation: Seashell Arcade, Vimalagiri Bypass Road, Thankalam, Kothamangalam 686691.

The site doesn't describe a showroom at all. It reads as a supply-and-install service with free site visits. The second evaluation treats the showroom as the main selling point ("visit our showroom"), so the website should say so too.

**Recommendation:**
- Add the full address to the footer and the contact page, written exactly as it appears on the Google Business Profile, character for character.
- Add a "Visit our showroom" block to the home and contact pages, with the address, opening hours, a "Get directions" link to the Business Profile, an embedded map and a photo of the showroom front.
- Add a "Service areas" line, e.g. "Serving Kothamangalam, Muvattupuzha, Perumbavoor, Aluva, Thodupuzha and nearby areas". These towns come from the second evaluation; confirm the area you actually cover.
- Link to the Google Business Profile from the contact page ("See our reviews on Google").

### 4.2 No location pages 🟡 Medium

Competitors in the Kochi and Ernakulam area rank for searches like "uPVC windows Kochi" and "aluminium windows Ernakulam".

**Recommendation:**
- **Start with Kothamangalam.** Put the town in the existing category pages: in the title, the H1, an introductory paragraph and a showroom block. Don't build a second set of near-identical pages (see 11.2).
- **Then expand to nearby towns.** Once Kothamangalam is ranking, add one page each for Muvattupuzha, Perumbavoor, Aluva and Thodupuzha. Each page needs its own content: local projects, travel time for site visits and local photos. Don't create copies of the same page with only the town name changed.

### 4.3 Second email is a Gmail address 🟢 Low

`amsidelenterprises@gmail.com` appears next to `info@amsidel.com`. A free email address looks less trustworthy. Use only the domain address on the website if possible.

---

## 5. Structured data (schema) 🔴 High

**What we found:** there is no JSON-LD structured data on any page.

**Recommendation:** add the following, using only confirmed facts:

| Schema type | Page | Key fields |
|---|---|---|
| `HomeAndConstructionBusiness` (a type of LocalBusiness) | Home, Contact | name, address, geo, telephone, email, openingHours, url, logo, image, areaServed, sameAs (Google Business Profile URL) |
| `Organization` | Home | legalName "Amsidel Enterprises Private Limited", brand, logo, contact point |
| `Product` | Each product page | name, productID or sku (e.g. UP-101), image, description, brand, category |
| `BreadcrumbList` | Category and product pages | Home > Products > uPVC > UP-101 |
| `WebSite` | Home | name, url |

Don't add prices, ratings or review counts unless they are real and visible on the page.

### Improved version of the second evaluation's LocalBusiness code

The second evaluation provides a starting `Store` JSON-LD block. It needs these corrections before use:

| Issue in the draft | Correction |
|---|---|
| `streetAddress` starts with the placeholder "XXX" | Use the real building number, matching the Business Profile exactly |
| Uses the Gmail address | Use `info@amsidel.com` |
| Only one `@type` | Use `["Store", "HomeAndConstructionBusiness"]` |
| No `geo`, opening hours, `logo`, `image`, `hasMap` or `sameAs` | Add them (see below) |
| Name is "AMSIDEL DOORS & WINDOWS"; the Business Profile shows "Amsidel Doors and Windows" | Use one spelling everywhere (see 9, item 1) |

```json
{
  "@context": "https://schema.org",
  "@type": ["Store", "HomeAndConstructionBusiness"],
  "@id": "https://www.doors-windows.amsidel.com/#store",
  "name": "Amsidel Doors and Windows",
  "legalName": "Amsidel Enterprises Private Limited",
  "url": "https://www.doors-windows.amsidel.com/",
  "logo": "https://www.doors-windows.amsidel.com/brand/asd-dw-logo.webp",
  "image": "https://www.doors-windows.amsidel.com/TO-CONFIRM-showroom-photo.webp",
  "telephone": "+91-7907231647",
  "email": "info@amsidel.com",
  "description": "Doors and windows showroom in Thankalam, Kothamangalam offering uPVC, aluminium, WPC and steel doors and windows, plus membrane, skin and FRP doors, with site measurement and installation.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "TO CONFIRM/377 K6, Seashell Arcade, Vimalagiri Bypass Road, Thankalam",
    "addressLocality": "Kothamangalam",
    "addressRegion": "Kerala",
    "postalCode": "686691",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 10.0629454, "longitude": 76.6136189 },
  "hasMap": "https://maps.app.goo.gl/oQU1X1roWvxdbLsy7",
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "09:30",
    "closes": "18:30"
  }],
  "areaServed": ["Kothamangalam", "Muvattupuzha", "Perumbavoor", "Aluva", "Thodupuzha"],
  "sameAs": ["https://maps.app.goo.gl/oQU1X1roWvxdbLsy7"]
}
```

Replace every `TO CONFIRM` value before going live, and test the result in Google's [Rich Results Test](https://search.google.com/test/rich-results).

**Where to put it:** while the site is still rendered in the browser, the same `index.html` is served at every address. A block added to `index.html` will therefore appear on every page, which is acceptable for business-level structured data because `@id` keeps it as a single entity. Product and breadcrumb structured data must wait for pre-rendering (2.1), because each page needs its own.

---

## 6. Content and trust (E-E-A-T)

### 6.1 Thin trust signals 🟠 High

The About page explains the idea behind the business well ("one team for every door and window"), but says the company is "a new name" and gives no evidence to back it up.

**Recommendation:** add facts the business can verify:
- Year founded and the company registration or GST number
- The founder or team, with photos and experience in the trade
- Profile, glass and hardware brands used (e.g. the uPVC profile manufacturer)
- Warranty terms for each product range
- Number of installations completed (once it's a real figure)
- Certifications or test results, such as termite, water and sound resistance (the site's animations already make these claims, so back them up with facts)

### 6.2 No reviews or testimonials on the site 🟠 High

**Recommendation:** add a testimonials section with real customer quotes (name, town and photo, with the customer's permission), and link to the Google reviews.

### 6.3 Projects page 🟡 Medium

**Recommendation:** make the projects page a list of real installations, with before and after photos, the town, the products used and a short story for each. These pages help with local search and with conversions.

### 6.4 No buying guides 🟡 Medium

Customers in Kerala research before buying. Some useful guide topics:
- uPVC vs aluminium windows: cost, life and maintenance in the Kerala climate
- uPVC window price per square foot in Kerala (a range and what affects it)
- Are WPC doors termite-proof and waterproof?
- FRP vs PVC vs WPC bathroom doors
- Steel or wooden main door: which is better for security?
- How to measure windows before getting a quote

Each guide should link to the matching category page and end with a free site-visit offer.

### 6.5 FAQs on category pages 🟢 Low

Add 4–6 real questions with short answers to each category page (price range, installation time, warranty, maintenance, monsoon performance). AI search tools often quote this kind of short answer.

---

## 7. AI search readiness

| Check | Status |
|---|---|
| AI crawlers can read page content | ❌ No: the content is only visible after JavaScript runs (see 2.1) |
| robots.txt rules for AI crawlers | ❌ No robots.txt at all |
| llms.txt | ❌ Missing (returns the homepage) |
| Structured data describing the business | ❌ None |
| Short, quotable answers (FAQs, specs) | 🟡 Product highlights exist; no FAQs |
| Off-site mentions of the brand | ❌ None found |

Fixing 2.1, 2.2 and section 5 solves most of these.

---

## 8. Brand and off-site presence

### 8.1 The parent website is a placeholder 🟡 Medium

`https://www.amsidel.com` shows "Amsidel Enterprises — Launching Soon" and doesn't link to the doors-and-windows site, even though this site links to it.

**Recommendation:** until the main site launches, add a clear link from amsidel.com to `https://www.doors-windows.amsidel.com`.

### 8.2 No directory listings 🟡 Medium

A web search for "Amsidel" found nothing related to the business. *(The search tool used returns US results only, so please also check on google.co.in.)* Competitors in Kochi and Ernakulam are listed on IndiaMART, Houzz India, McCoyMart and Dial4Trade.

**Recommendation:** create matching listings, with the same name, address and phone as the Business Profile, on:
- Justdial
- IndiaMART
- Sulekha
- Houzz India
- McCoyMart
- Facebook and Instagram business pages

---

## 9. Google Business Profile: things to check and update

> The profile's contents couldn't be read automatically because Google showed a cookie-consent page. The listing exists (Google ID `/g/11z_kzc95y`, pin at 10.0629, 76.6136), and the Google ID suggests it was created fairly recently. Please work through this list in the Business Profile dashboard.

| # | Item | What to do |
|---|---|---|
| 1 | Business name | Use the name on the showroom signboard, with no keywords or town name added. Today there are three spellings: "Amsidel Doors and Windows" on the Business Profile, "Amsidel Doors & Windows" on the website and "AMSIDEL DOORS & WINDOWS" in the second evaluation. Pick one and use it on the Business Profile, the website, the structured data and all directory listings. |
| 2 | Primary category | "Door shop" or "Door supplier" if most sales are doors (5 of the 7 ranges are doors); "Window supplier" if windows are the larger share. The second evaluation recommends "Door shop", which fits a showroom. |
| 3 | Additional categories | Window supplier, Door supplier, Window installation service, Aluminium window supplier and uPVC window supplier where available and accurate. Use "manufacturer" categories only if the business actually fabricates. |
| 4 | Address and pin | Seashell Arcade, Vimalagiri Bypass Road, Thankalam, Kothamangalam 686691, with the real building number in place of "XXX". Check the pin is on the showroom. Use exactly the same address as the website footer. |
| 5 | Service areas | Add the towns and districts the business serves |
| 6 | Phone | +91 79072 31647, the same as the website |
| 7 | Website link | `https://www.doors-windows.amsidel.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| 8 | Hours | Mon–Sat, 9:30 AM–6:30 PM, the same as the website. Add holiday hours when needed. |
| 9 | Description | Up to 750 characters. No links. Use the draft below, which is based on the second evaluation and corrected to match the website's real product ranges. |
| 10 | Products | Add all 7 ranges (uPVC, Aluminium, WPC, Steel, Membrane, Skin, FRP) with photos, each linked to its category page |
| 11 | Services | Free site measurement, supply and installation, replacement windows, after-sales service |
| 12 | Photos | Logo, cover photo, shop or showroom, team, and at least 20 real installation photos. Add new photos every week. |
| 13 | Reviews | Send each customer a review link on WhatsApp after installation. Reply to every review. |
| 14 | Posts | Post weekly: completed projects, offers (to match the /offers page) and buying tips |
| 15 | Q&A and messaging | Answer common questions yourself; turn on chat if someone can respond quickly |
| 16 | Attributes | Set the relevant ones, e.g. "Onsite services" and "Appointment required" |
| 17 | WhatsApp | Add the WhatsApp number as a contact option if your profile supports it. The website already has a WhatsApp button. |

### Suggested Business Profile description

The second evaluation's draft lists "designer doors and wooden doors", but the website sells neither. It does sell membrane, skin and FRP doors, which the draft leaves out. Words like "premium" and taglines add nothing for search. The corrected draft:

> Amsidel Doors and Windows is a doors and windows showroom in Thankalam, Kothamangalam, Kerala. We supply and install uPVC and aluminium doors and windows, WPC doors, windows and frames, steel doors and windows, and membrane, skin and FRP (fibre) doors.
>
> Every order is made to measure. We visit your site to measure, help you choose materials and finishes, supply the products, install them with our own trained team and support you after handover. We work with homeowners, architects, builders and commercial projects across Kothamangalam, Muvattupuzha, Perumbavoor and nearby areas.
>
> Visit our showroom on Vimalagiri Bypass Road, Thankalam, to see the samples, or book a free site visit.

*(About 640 characters. Keep the service towns in line with the profile's service areas.)*

---

## 10. Priority action plan

### Week 1: quick wins
1. Redirect all addresses to `https://www.doors-windows.amsidel.com` and add canonical tags (2.3)
2. Add `robots.txt`, `sitemap.xml` and real 404 responses (2.2)
3. Add the address, map and service areas to the footer and contact page (4.1)
4. Change the home page H1 and write unique meta descriptions (3.1, 3.2)
5. Install GA4 and verify Google Search Console and Bing Webmaster Tools; submit the sitemap (2.4)
6. Complete the Google Business Profile checklist (section 9)

### Weeks 2–3: high-impact fixes
7. Turn on pre-rendering for all pages (2.1)
8. Add LocalBusiness, Organization, Product and Breadcrumb structured data (section 5)
9. Add Open Graph tags and image alt text (3.4, 3.5)
10. Measure speed with PageSpeed Insights and fix what it finds (2.5)

### Month 2 and after: content and authority
11. Add trust content to the About page, plus testimonials and real project case studies (6.1–6.3)
12. Publish buying guides and category FAQs (6.4, 6.5)
13. Create pages for the main service towns (4.2)
14. Set up directory listings and link from amsidel.com (section 8)
15. Collect reviews and post on the Business Profile every week (section 9)

### Re-check after 30 days
- Search Console: count of indexed pages, sitemap status, any soft-404 warnings
- "View page source" shows real content on all main pages
- Business Profile: views, calls, website clicks and direction requests
- GA4: organic sessions and enquiries (calls, WhatsApp clicks, quote form)
- Searches for "Amsidel" and "uPVC windows [city]" on google.co.in

---

## 11. Comparison with the second evaluation

### 11.1 Where the two reviews agree

- Optimise the Google Business Profile first: name, categories, address, hours, description and photos.
- Search Console, Bing Webmaster Tools, an XML sitemap, robots.txt, canonical tags, LocalBusiness and Product structured data, and image alt text.
- Target Kothamangalam first, then expand to Muvattupuzha, Perumbavoor, Aluva and Thodupuzha.
- Grow authority through genuine reviews, project case studies, local directory listings, mentions from builders and architects, and buying guides.
- Keep name, address and phone identical everywhere. No fake reviews and no keywords in the business name.
- Use FAQ-style content that answers local questions, for AI search.
- Measure success through Maps views and direction requests, organic visits, rankings, WhatsApp and phone enquiries, reviews and indexed pages.

### 11.2 Where this review differs, and why

| Second evaluation says | This review recommends | Why |
|---|---|---|
| "Do not keep all products on one generic page"; create `/steel-doors-kothamangalam`, `/wpc-doors-kothamangalam` and others | **Optimise the existing category pages** (`/category/steel`, `/category/wpc`, `/category/upvc`, `/category/aluminium`, `/category/frp`) with the location in the title, H1 and copy | The site already has a separate page for each of its 7 categories plus around 60 product pages. Adding a second, similar page for each category would compete with the first. If you want location words in the addresses, move the existing pages to the new addresses with 301 redirects rather than running both sets. |
| A combined "FRP & Designer Doors" page | Keep the existing separate FRP, Membrane and Skin pages | These are the product ranges the site actually offers. There is no "designer doors" range on the site. |
| Description and products mention "designer doors and wooden doors" | List only the 7 ranges sold (uPVC, Aluminium, WPC, Steel, Membrane, Skin, FRP) | Every listing must match the website. The site's current meta description also mentions "laminated, designer and mahogany doors", which the site doesn't sell, so fix that too (3.1). |
| Days 8–30: "Add WhatsApp enquiry links" | Already done | Every page and product already has a WhatsApp button and a pre-filled enquiry message. |
| HTTPS and mobile optimisation listed as tasks | HTTPS works; the remaining job is redirecting `http://` and the no-www address (2.3) | Confirmed on the live site. |
| Structured data email: Gmail | `info@amsidel.com` | The domain address looks more trustworthy (4.3). |
| Map widget showing ratings 4.4 / 4.8 / 4.6 / 4.3 | Ignore | These ratings belong to places in each town (a river, a temple, a station), not to AMSIDEL or its competitors. |

### 11.3 What the second evaluation missed

The second evaluation says its web reader **could not read the website's content**. That is the most important finding in this review (2.1): the server sends an empty page, and content appears only after JavaScript runs. AI tools such as ChatGPT see the same blank page, so the evaluation's Phase 5 goal (being recommended by AI search) can't be reached until the site is pre-rendered.

It also doesn't cover these issues, which only show up when inspecting the live site:

| # | Issue | Section |
|---|---|---|
| 1 | Content only appears after JavaScript runs (fix with pre-rendering) | 2.1 |
| 2 | `/robots.txt` and `/sitemap.xml` return the homepage. **Don't submit the sitemap in Search Console until a real file exists.** | 2.2 |
| 3 | Unknown addresses return status 200 (soft 404s) | 2.2 |
| 4 | The site loads at three different addresses | 2.3 |
| 5 | No analytics installed | 2.4 |
| 6 | Home page H1 is "Sliding Window" | 3.2 |
| 7 | Same meta description on every page | 3.1 |
| 8 | No Open Graph tags (no link previews on WhatsApp) | 3.4 |
| 9 | The address and showroom aren't mentioned anywhere on the site | 4.1 |
| 10 | Parent site amsidel.com is a placeholder with no link to this site | 8.1 |

### 11.4 Competitors named in the second evaluation (not verified here)

The second evaluation names these businesses as currently visible in local results: Tata Pravesh Steel Doors (Kothamangalam), Keltex Steels (Kothamangalam), Kanjiramukalel Door House (Kothamangalam) and Pazheri Trading Company (Muvattupuzha). For each one, compare its Business Profile categories, review count, photos and posting frequency with AMSIDEL's. This shows how big the gap in visibility and reputation is.

### 11.5 Merged 90-day roadmap

| Period | Business Profile and off-site | Website |
|---|---|---|
| **Days 1–7** | Fix the name spelling, categories, description, hours and service areas; add 20+ real photos; start asking for reviews | Redirect all hosts to `https://www.` and add canonical tags; add the address and a showroom block; fix the home H1 and meta descriptions; install GA4; verify Search Console and Bing |
| **Days 8–30** | Weekly posts; Products section with all 7 ranges | Real robots.txt, sitemap and 404s, **then** submit the sitemap; turn on pre-rendering; LocalBusiness structured data; put Kothamangalam in the 5 main category pages; FAQs; alt text; Open Graph tags |
| **Days 31–60** | Reviews from every completed job; directory listings (Justdial, IndiaMART, Sulekha, Houzz India); mentions from builders and architects; link from amsidel.com | Project case studies; buying guides; About page trust content; Product and breadcrumb structured data |
| **Days 61–90** | Compare with the competitors in 11.4; keep posting | Improve pages that get impressions but few clicks (Search Console); add pages for Muvattupuzha and Perumbavoor; check PageSpeed |

---

## Appendix: method and limits

- **Pages checked:** home, products, about, projects, site-visit, offers, contact, `/category/upvc` and `/product/up-101`. Each was checked both as raw HTML and after rendering in headless Chrome.
- **Not measured:**
  - PageSpeed and Core Web Vitals scores: Google's free API had no quota left that day.
  - Google Business Profile contents: blocked by the consent page.
  - Search Console and backlink data: no access.
- **Location:** the showroom address (Thankalam, Kothamangalam 686691) comes from the second evaluation and matches the Business Profile pin's coordinates. The building number ("XXX/377 K6") still needs confirming.
- **Second evaluation:** its competitor list, category suggestion and address were included as provided, but not checked independently.
