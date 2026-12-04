# Bitu-Tech Site — Claude Memory

Persistent log for the Bitu-Tech website. Update it after each work session so a future Claude Code session can resume from the exact current state.

---

## 🔑 NEXT SESSION — START HERE

**Say "read the CLAUDE.md to continue" and pick up from this block.**

**Open problem: site unreachable from parts of Egypt.** The site is on Netlify and loads via the `*.netlify.app` link for *some* people in Egypt but never for others. The custom domain `bitu-tech.com` is **not yet connected** to Netlify.

- **Diagnosis (2026-09-27):** not caching (first-time visitors succeeded). Matches ISP-level DNS/SNI filtering of the shared `netlify.app` hostname, varying by carrier.
- **Primary fix — NOT YET DONE:** connect `bitu-tech.com` in Netlify (add domain → set DNS A/CNAME or use Netlify DNS → wait for auto-SSL). Own hostname escapes shared-domain filtering.
- Then have Egypt contacts re-test (also with DNS `1.1.1.1`/`8.8.8.8`, and mobile data vs WiFi).
- Already done defensively: Google Fonts self-hosted (no external runtime requests).

**Open content issues (fix in TinaCMS or ask user):**
- Chip Seal service (`src/content/projects/chip-seal.md`, renamed from test entry `gfhjgfj.md`; 301 redirects in `netlify.toml`) has no Arabic write-up yet.
- `GEOGRID.md` `descriptionAr` is a copy of Bitugrid-D's Arabic text (wrong product).
- `ANTISTRIPPING` and `GEOGRID` currently have no image; `SHOCOAT` and `SHOCOAT-R` share the same photo.

**After that:** Phase 7 polish & verify (see bottom).

---

## Project Snapshot

- **Company:** Bitu-Tech (bitu-tech.com) — Egyptian road-maintenance / asphalt, bitumen, waterproofing & construction-chemicals products. Brand name is always written **"Bitu-Tech"** (with hyphen), including inside Arabic copy.
- **Stack:** Astro 6 + Tailwind v4 (`@tailwindcss/vite`, CSS-first `@theme` in `src/styles/global.css`) + **TinaCMS** + `@astrojs/sitemap` + `marked` (renders Arabic markdown bodies).
- **Hosting:** **Netlify** — `netlify.toml` runs `npm run build` (= `tinacms build && astro build`), publishes `dist/`, Node 22. Netlify env needs `TINA_PUBLIC_CLIENT_ID` / `TINA_TOKEN` (Tina Cloud). Content edits made in Tina are committed to `main` ("TinaCMS content update") and trigger a redeploy.
- **Site URL (configured):** https://www.bitu-tech.com
- **Contact:** phone `0100-101-5365` · email `info@alsherouk.com` · WhatsApp `201001015365` (all editable in `contact.json`).
- **Languages:** English at `/…`, Arabic at `/ar/…` (Astro i18n, `prefixDefaultLocale: false`). Every page has an EN file and a near-identical AR file under `src/pages/ar/` — **always change both.**

## Commands

- `npm run dev` — Tina dev server (port 9000) + Astro dev (port 4321). Tina admin at `/admin`.
- `npx astro build` — Astro-only build; use this to verify code changes without Tina Cloud credentials. Currently **76 pages**.
- `npm run build` — full build (Tina + Astro); fails if a stale Tina dev server holds port 9000.
- npm installs may need `--cache /tmp/npm-cache-claude` (default npm cache had root-owned files).
- **TinaCMS versions:** `tinacms` 3.15.2 + `@tinacms/cli` 2.7.0 (upgraded 2026-12-04). **Do not move to `@tinacms/cli` 4.x** while the project lives in a folder path containing spaces: its newer `@graphql-tools` throws `Failed to parse the GraphQL document … tina/queries/**/*.{graphql,gql}` (it mistakes the space-containing glob path for a GraphQL string). Netlify (no spaces) would be fine, but local `tinacms dev/build` breaks.
- Local Tina build needs `NODE_OPTIONS=--max-old-space-size=4096` (else OOM). To build while `npm run dev` holds port 9000: `npx tinacms build --content=local --skip-cloud-checks --skip-search-index --datalayer-port 9123`.

## Content Model

Schemas: `src/content.config.ts` (Astro) and `tina/config.ts` (CMS editor UI) — **keep both in sync** when adding fields.

| Collection | Location | Notes |
|---|---|---|
| `categories` | `src/content/categories/*.json` | `title`, `titleAr`, `icon`, `order`. 9 categories. `no-category.json` is special: products assigned to it are **hidden** from the public site. |
| `products` | `src/content/products/*.md` | 33 products. `title`, `titleAr` (product names stay English even in AR), `description(Ar)`, `category` (category file slug), `image`, `pdfEn`, `pdfAr` (datasheets), `order`, Markdown body (EN), `bodyAr` (Arabic markdown, falls back to EN body). In Tina, `category` is a reference field transformed to/from slug. |
| `projects` (shown as **"Services"** in UI) | `src/content/projects/*.md` | `title`, `titleAr`, `image`, `gallery[]`, `pdfEn`, `pdfAr` (datasheets, optional; AR falls back to EN), `bodyAr` (Arabic markdown write-up, falls back to EN body), `featured`, body. `_placeholder.md` must stay (keeps collection non-empty; `_`-prefixed ids are filtered out). |
| Page singletons | `src/content/pages/{home,about,contact,footer,company}.json` | Imported directly as JSON. `home`/`about`/`contact`/`footer` are editable in Tina; `company.json` (name, about, tagline, address, mapQuery) is **not** in Tina. Bilingual fields use the `foo` / `fooAr` convention, read via `bi(obj, lang, 'foo')` in `src/i18n/ui.ts`. |

Media uploads: `public/images/uploads/` (datasheet PDFs under `Datasheets/`). Hero default image `public/images/hero-image.jpeg`; logo `public/images/logo.png`.

## Key Files

```
astro.config.mjs · netlify.toml · tina/config.ts · src/content.config.ts
src/styles/global.css            # Tailwind v4 @theme brand tokens, RTL letter-spacing reset
src/i18n/ui.ts                   # UI strings (en/ar), t(), localePath(), bi()
src/layouts/Base.astro           # <head>, JSON-LD, self-hosted font imports, lang/dir
src/components/
  Header.astro (nav order: Home, Products, Services, Contact, About)
  Footer.astro · PageHeader.astro · ProductCard.astro · ProjectCard.astro
  ServiceGallery.astro · WhatsAppButton.astro · LanguageSwitch.astro · MediaSlot.astro · FeatureIcon.astro
  CTABanner.astro (unused — do not reintroduce)
src/pages/ (+ mirrored under src/pages/ar/)
  index.astro · about.astro · contact.astro
  products/index.astro · products/[slug].astro
  projects/index.astro · projects/[slug].astro
public/admin/                    # Tina build output (gitignored)
```

## Page Behaviour Notes

- **Home:** Hero (background image, navy text panel, no logo overlay) → Products by category → About snippet → Featured Services.
- **Products listing:** row of category pill links at the top (anchor-jump to `#cat-<id>`). Each category is a `<section>` with a horizontal snap carousel + prev/next arrows. (A dropdown filter replacing the pills was tried 2026-12-03 and reverted at user request.)
- **Product detail:** body + sticky sidebar, datasheet PDF links (AR falls back to EN PDF), related products, Product JSON-LD.
- **Service detail:** main image + body + optional datasheet download button + gallery grid (`ServiceGallery.astro`: click opens full-screen viewer with arrows, ←/→/Esc, swipe; RTL-aware).
- **Contact:** info cards + embedded Google Map from `company.json:mapQuery` (no API key).

## Key Decisions (locked)

- **Colors:** `#083f87` navy + white only. `brand-navy` / `brand-blue` / `brand-blue-light` all = `#083f87`. Neutrals allowed: `brand-dark`, `brand-charcoal`, `brand-silver`, `brand-offwhite`. Exception: WhatsApp green `#25D366` on WhatsApp icons/button only.
- **No "BITUTECH" wordmark** — logo image only. Header logo 80px, footer 96px.
- **No "Request a Quote" CTA.** Use "Contact Us" / "View All Products".
- **No CTABanner, no About stats bar.**
- Arabic: zero letter-spacing on RTL text (connected letterforms); Arabic small text one size up.
- Service/project content is user-supplied — never invent case studies.
- Fonts self-hosted via Fontsource (Barlow, Barlow Condensed, IBM Plex Sans Arabic) — no Google Fonts requests.

## Change Log

- **2026-12-03 (datasheets):** Synced with `~/Downloads/Data Sheet 2025`. Updated ANTISTRIPPING (now EN+AR), BITUFLEX C, POLYSEAL (EN+AR); added datasheets to BITUFLEX J, BITUJOINT (file is titled "SHOJOINT"), THERMATEX, FLEXIBLE WP, SHOCOAT R; fixed SHOPRIMER (was wrongly linked to SHOPRIME, now SHOPRIMER SB). Then added 7 new products from that folder (details limited to **Properties + Uses only** per user — no application/packaging/specs; no images yet): SHOSTAB (road-paving-emulsions), SHOMARK 2K + SHOMARK AC (road-safety-and-road-marking), SHOCRETE 750, SHOCRETE AIR, SHO PP FIBER, GLASS FIBER (concrete-admixtures-modifiers). Second sync: added Arabic datasheets for GLASS FIBER, SHOCRETE AIR, SHOCURE, CONFLEX CJ, BITUJOINT, BITUGRID D, BITUFLEX C, BITUMASTIC (GLASS FIBER/SHOCRETE AIR Arabic text now taken from the official AR sheets). Every product with a datasheet in the folder now has both EN and AR. User said **do not add the rest yet**: Bitu-Grid GF115, SHOXID, SHoSilica, SHOMUL S, SHOMIX EMUL, SHOTACK K1-60/K1-70, SHOCRETE, Bitu-Tech Polypropylene Fiber (AR sheet, monofilament — different from SHO PP FIBER), Chip Seal (EN+AR, a service).
- **2026-12-03:** "About" moved to last navbar item; logo removed from home hero (EN + AR). CLAUDE.md rewritten to reflect TinaCMS/Netlify reality (previous version described the old Decap CMS + FTP deploy, both gone).
- **2026-09-27:** Self-hosted Google Fonts. Diagnosed Egypt reachability issue.
- **Earlier:** migrated Decap → TinaCMS; added categories collection, 26 real products with datasheets and `bodyAr`; Services gallery; homepage Products before About; brand revisions (navy/white, logo, Bitu-Tech naming, Arabic typography); CMS-editable home/about/contact/footer.

## Phase 7: Polish & Verify — NOT STARTED

- [ ] Real Services content from user (replace test entry)
- [ ] Fill missing product images / fix wrong Arabic descriptions
- [ ] All pages reviewed visually in EN + RTL
- [ ] Semantic HTML / heading hierarchy check
- [ ] JSON-LD present; `/sitemap-index.xml` generated
- [ ] Custom domain live + Egypt access confirmed
