# Amsidel Doors & Windows website

A static Angular site (no backend) for the Amsidel Doors & Windows store: home, products, range pages, product pages,
about, projects, site visit, offers and contact, plus the AMI chat assistant. Old `/doors-windows/...` links redirect
to the same page at the root.

The **Amsidel Group** page (the solar-system landing page) is a separate website in `../amsidel-group-web`. Its Doors
& Windows planet opens this site, and the "Amsidel Group" links here open it. Both addresses are set in
`src/app/data/sites.ts` (the same file is in both projects): put the live addresses there once both are deployed.

Enquiries from the quote form, the site-visit form and the AMI chat are emailed **straight from the browser through
EmailJS**. There is no server to run or keep awake.

## Run and build

```bash
npm install
npm start          # http://localhost:4200 (run the Group site on 4201 to test the links between them)
npm run build      # output in dist/amsidel-web/browser
```

The npm scripts run the Angular CLI through `node node_modules/@angular/cli/bin/ng.js` rather than plain `ng`,
because the `&` in the folder name `AMSIDEL D&W` breaks npm's command shims on Windows. Use `npm run ng -- <args>`
for other CLI commands.

Deploy: Cloudflare (`wrangler.jsonc`) serves `dist/amsidel-web/browser` as static files and builds before each deploy.

## Enquiry emails (EmailJS)

Until the three keys below are filled in, the forms and the chat show "couldn't send" with the phone and email
fallback links.

1. Create a free account at <https://www.emailjs.com> (200 emails a month on the free plan).
2. **Email Services → Add New Service**: connect the inbox that sends the mail (e.g. Gmail for amsidelenterprises@gmail.com).
   Copy the **Service ID**.
3. **Email Templates → Create New Template**:
   - **Subject:** `{{subject}}`
   - **To Email:** the inbox that should receive enquiries (e.g. `amsidelenterprises@gmail.com`)
   - **Reply To:** `{{reply_to}}` (the visitor's email when they gave one)
   - **From Name:** `Amsidel Website`
   - **Content:** Edit Content → code view (`</>`), delete everything and put only `{{{content_html}}}` (three
     braces). The website builds the whole mail (header, Call/WhatsApp buttons, details table, footer) in
     `src/app/shared/enquiry.ts`. For a plain-text template use `{{content_text}}` instead.

   Save and copy the **Template ID**.
4. **Account → General**: copy the **Public Key**. Under **Account → Security**, add your website's domain to the
   allowed origins so other sites cannot use the key.
5. Put the three values in `src/app/data/site.config.ts`:

   ```ts
   emailjs: {
     serviceId: 'service_xxxxxxx',
     templateId: 'template_xxxxxxx',
     publicKey: 'xxxxxxxxxxxxxxxx',
   },
   ```

6. Build and deploy, then send a test from the contact page.

Variables available to the template: `subject`, `kind` (Quote request / Site-visit booking / AMI chat enquiry),
`headline`, `from_name`, `phone`, `reply_to`, `details_text`, `message`, `transcript`, `page`, `sent_at`,
`content_text` (everything as plain text) and `content_html` (everything as a formatted table).

Spam and quota protection: a hidden honeypot field drops bot submissions, and each browser can send at most four
enquiries in ten minutes (`src/app/shared/enquiry.ts`).

## Product catalogue

The products come from the catalogue in `D:/02-Personal/Amsidel/amsidel-Brochere/new-combined/complete-catalogue`.
It currently has 7 ranges (uPVC, aluminium, WPC, steel doors & windows, membrane, skin and FRP), 311 products on
the website (ABS and steel utility doors are left out) and 1 reference sheet (the FRP spec sheet). Every catalogue change is listed in
`CATALOGUE-CHANGES.md` in that catalogue folder.

**Website-only products** (not in the brochure catalogue) are in `src/app/data/catalogue.extra.ts`, with their images
in `public/images/catalogue-extra/`. The sync script never touches them. Today: 10 uPVC sliding windows and doors,
white series (UP-201–203, UP-205–206, UP-301–303, UP-305–306), 321 products in all.

**After catalogue changes, use the sync script.** It deletes the images of removed items, adds new ones, updates
replaced photos, keeps all other website images (including the website's own cleaned images) and rewrites the data:

```bash
pip install pillow
python tools/sync_catalogue.py "D:/02-Personal/Amsidel/amsidel-Brochere/new-combined/complete-catalogue" --dry-run   # preview
python tools/sync_catalogue.py "D:/02-Personal/Amsidel/amsidel-Brochere/new-combined/complete-catalogue"
```
It writes a report of what changed to `tools/last_sync.json`.

Corrections the website needs before the catalogue data has them (renames, removals, range texts) are rules at the top
of `tools/sync_catalogue.py` (`REMOVED_CODES`, `NEW_NAMES`, `NEW_INTROS`, and "Louvre" -> "Louver"), so every sync
applies them. Current set: `WEBSITE-CORRECTIONS.md` (catalogue revision 9).

Every product image comes in three sizes: `<code>.webp` (product page), `<code>-sm.webp` (about 600 px, grids) and
`<code>-xs.webp` (160 px, for menus, the home page's model lists and the chat). Both scripts make the `-xs` copies
through `tools/make_icons.py`; after adding website-only images by hand, run `python tools/make_icons.py`.

`tools/import_catalogue.py` is the full re-import: it wipes `public/images/catalogue` and regenerates every image
from the catalogue, so it would overwrite the website's cleaned images. Only use it to rebuild from scratch.

The supplier's own codes and brochure pages are never copied to the website. Product codes (e.g. `ST-027`) are not
shown either: customers see names only. The code stays in the page address (`/product/st-027`) and in the enquiry
emails to the team, so you know exactly which design was asked about.

## Where to change things

| What | File |
|---|---|
| Company details, phone, emails, hours, site-visit slots, EmailJS keys | `src/app/data/site.config.ts` |
| Addresses of this site and the Amsidel Group site | `src/app/data/sites.ts` |
| Offers (header button, Offers page, chat) | `src/app/data/offers.ts` |
| AMI chat wording and common questions | `src/app/data/ami.ts` |
| Product lookups and range renames for old links | `src/app/data/products.ts` |
| Product data (generated, do not edit by hand) | `src/app/data/catalogue.generated.ts` |
