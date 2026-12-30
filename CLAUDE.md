# Bitu-Tech Site — Claude Memory

Persistent log for the Bitu-Tech website. Update it after each work session so a future Claude Code session can resume from the exact current state.

---

## 🔑 NEXT SESSION — START HERE

**Say "read the CLAUDE.md to continue" and pick up from this block.**

**Open problem: site unreachable from parts of Egypt.** The site is on Netlify and loads via the `*.netlify.app` link for *some* people in Egypt but never for others. The custom domain `bitu-tech.com` is **not yet connected** to Netlify.

- **Diagnosis (2026-09-27):** not caching (first-time visitors succeeded). Matches ISP-level DNS/SNI filtering of the shared `netlify.app` hostname, varying by carrier.
- **Primary fix — NOT YET DONE:** connect `bitu-tech.com` in Netlify (add domain → set DNS A/CNAME or use Netlify DNS → wait for auto-SSL). Own hostname escapes shared-domain filtering.
- **2026-12-04:** user is connecting **`ghatako.com`** (DNS hosted in cPanel Zone Editor) to Netlify, not bitu-tech.com. Status (verified 2026-12-04): DNS → 75.2.60.5 only (old cPanel A record 192.250.229.216 removed), Let's Encrypt cert live for ghatako.com + www, http→https and www→apex 301s working. Primary (temporary) = `https://ghatako.com`. Tina admin needs HTTPS (uses crypto.subtle) and ghatako.com in Tina Cloud "Site URLs". **ghatako.com is TEMPORARY** (staging while editing); the site will later move to the real domain. Keep `site` in `astro.config.mjs`, `public/robots.txt` and the Base.astro JSON-LD pointing at www.bitu-tech.com — do NOT switch them to ghatako.com. When the real domain goes live: connect it in Netlify (same DNS steps), add it to Tina Cloud Site URLs, and confirm those three files match it.
- Then have Egypt contacts re-test (also with DNS `1.1.1.1`/`8.8.8.8`, and mobile data vs WiFi).
- Already done defensively: Google Fonts self-hosted (no external runtime requests).

**Review of 2026-12-15 (`bitu-website-review.docx`) — implemented 2026-12-22. Still open, needs the user:**
- **Netlify Forms:** enable form detection and add an email notification to info@bitu-tech.com, then send a test message after deploy.
- **MX before domain move:** `bitu-tech.com` MX points to the apex (192.250.229.216, old cPanel). Pointing the apex at Netlify without first moving MX to a hostname that still resolves to the old mail server **breaks info@bitu-tech.com**.
- Photos missing for 13 products (BITUFLEX C, BITUMASTIC H, BITUROLL, CONFLEX CJ, GEOGRID, ANTISTRIPPING, GLASS FIBER, SHO PP FIBER, SHOCRETE 750, SHOCRETE AIR, SHOMARK 2K, SHOMARK AC, THERMATEX); SHOCOAT and SHOCOAT R share one. GREEN MIX photo shows another brand ("RECYC-EMULSE").
- No TDS for ROAD STUDS and Surface Treatment Emulsions. BITUJOINT's TDS is titled "SHOJOINT". TDS PDFs still show alsherouk.com contacts.
- More services with text/photos; native Arabic proofread; vector / white / one-colour logos ("S.A.E." full stop).

**After that:** Phase 7 polish & verify (see bottom).

---

## Project Snapshot

- **Company:** Bitu-Tech (bitu-tech.com) — Egyptian road-maintenance / asphalt, bitumen, waterproofing & construction-chemicals products. Brand of **Al Sherouk Chemicals S.A.E**. Written **"Bitu-Tech"** in English and **"بيتو-تيك"** in Arabic (company: الشروق للكيماويات ش.م.م). The company does **not** sell bitumen: never describe it as a bitumen supplier (company history and product ingredients are fine).
- **Stack:** Astro 6 + Tailwind v4 (`@tailwindcss/vite`, CSS-first `@theme` in `src/styles/global.css`) + **TinaCMS** + `@astrojs/sitemap` + `marked` (renders Arabic markdown bodies).
- **Hosting:** **Netlify** — `netlify.toml` runs `npm run build` (= `tinacms build && astro build`), publishes `dist/`, Node 22. Netlify env needs `TINA_PUBLIC_CLIENT_ID` / `TINA_TOKEN` (Tina Cloud). Content edits made in Tina are committed to `main` ("TinaCMS content update") and trigger a redeploy.
- **Site URL (configured):** https://www.bitu-tech.com
- **Contact:** phone `+20 100 101 5365` · email `info@bitu-tech.com` · WhatsApp `201001015365` (all editable in `contact.json`).
- **Languages:** English at `/…`, Arabic at `/ar/…` (Astro i18n, `prefixDefaultLocale: false`). Every page has an EN file and a near-identical AR file under `src/pages/ar/` — **always change both.**

## Commands

- `npm run dev` — Tina dev server (port 9000) + Astro dev (port 4321). Tina admin at `/admin`.
- `npx astro build` — Astro-only build; use this to verify code changes without Tina Cloud credentials. Currently **88 pages**.
- `npm run build` — full build (Tina + Astro); fails if a stale Tina dev server holds port 9000.
- npm installs may need `--cache /tmp/npm-cache-claude` (default npm cache had root-owned files).
- **TinaCMS versions:** `tinacms` 3.15.2 + `@tinacms/cli` 2.7.0 (upgraded 2026-12-04). **Do not move to `@tinacms/cli` 4.x** while the project lives in a folder path containing spaces: its newer `@graphql-tools` throws `Failed to parse the GraphQL document … tina/queries/**/*.{graphql,gql}` (it mistakes the space-containing glob path for a GraphQL string). Netlify (no spaces) would be fine, but local `tinacms dev/build` breaks.
- Local Tina build needs `NODE_OPTIONS=--max-old-space-size=4096` (else OOM). To build while `npm run dev` holds port 9000: `npx tinacms build --content=local --skip-cloud-checks --skip-search-index --datalayer-port 9123`.

## Content Model

Schemas: `src/content.config.ts` (Astro) and `tina/config.ts` (CMS editor UI) — **keep both in sync** when adding fields.

| Collection | Location | Notes |
|---|---|---|
| `categories` | `src/content/categories/*.json` | `title`, `titleAr`, `icon`, `order`. 9 categories (`bitumen-modifiers` was renamed `asphalt-modifiers`). `no-category.json` is special: products assigned to it are **hidden** from the public site. |
| `products` | `src/content/products/*.md` | 33 products. `title`, `titleAr` (AR pages: brand names stay English to match the pack; descriptive names are Arabic, e.g. ألياف زجاجية, مانع تقشر, مستحلبات المعالجة السطحية, جيو جريد), `description(Ar)`, `category` (category file slug), `image`, `pdfEn`, `pdfAr` (datasheets), `order`, Markdown body (EN: `### Key features` 3-5 bullets + `### Applications`; no packaging/specs, those live in the TDS), `bodyAr` (Arabic markdown, falls back to EN body). In Tina, `category` is a reference field transformed to/from slug. |
| `projects` (shown as **"Services"** in UI) | `src/content/projects/*.md` | `title`, `titleAr`, `image`, `gallery[]`, `pdfEn`, `pdfAr` (datasheets, optional; AR falls back to EN), `bodyAr` (Arabic markdown write-up, falls back to EN body), `featured`, body. `_placeholder.md` must stay (keeps collection non-empty; `_`-prefixed ids are filtered out). |
| Page singletons | `src/content/pages/{home,about,contact,footer,company}.json` | Imported directly as JSON. `home`/`about`/`contact`/`footer` are editable in Tina; `company.json` (name, tagline, about = home title/meta description) is **not** in Tina. Bilingual fields use the `foo` / `fooAr` convention, read via `bi(obj, lang, 'foo')` in `src/i18n/ui.ts`. |

Media uploads: `public/images/uploads/` (datasheets: `Datasheets/<product>-tds-<en|ar>.pdf`; images named after their product). Hero default image `public/images/hero-desert-road.jpg` (wide 4:1 photo; `object-position` differs EN/AR so the road stays clear of the text panel; old `hero-image.jpeg` kept); logos `logo-en.png` / `logo-ar.png` (navbar), `logo-stacked-white.png` (footer), `favicon.png`, `og-image.png`.

## Key Files

```
astro.config.mjs · netlify.toml · tina/config.ts · src/content.config.ts
src/styles/global.css            # Tailwind v4 @theme brand tokens, RTL letter-spacing reset
src/i18n/ui.ts                   # UI strings (en/ar), t(), localePath(), bi()
src/layouts/Base.astro           # <head>, JSON-LD, self-hosted font imports, lang/dir
src/components/
  Header.astro (nav order: Home, Products, Services, Projects, Contact, About)
  Footer.astro · PageHeader.astro · ProductCard.astro · ProjectCard.astro
  ServiceGallery.astro · WhatsAppButton.astro · LanguageSwitch.astro · MediaSlot.astro · FeatureIcon.astro
  ContactForm.astro (Netlify Forms, `?product=<id>` preselects) · AboutContent.astro (whole About body, EN+AR)
  WhatsAppIcon.astro (official glyph, use for every WhatsApp icon)
  CTABanner.astro (unused — do not reintroduce)
src/pages/ (+ mirrored under src/pages/ar/)
  index.astro · about.astro · contact.astro
  products/index.astro · products/[slug].astro
  our-projects.astro · services/index.astro · services/[slug].astro   # content collection is still called "projects"
public/admin/                    # Tina build output (gitignored)
```

## Page Behaviour Notes

- **Home:** Hero (background image, navy text panel, no logo overlay) → Products by category → Featured Services → About snippet.
- **Products listing:** category **filter** at the top: pill buttons on sm+ and a native `<select>` on mobile, both with an "All categories" option. Choosing one hides the other category sections (`[data-category-section]`) and sets `#cat-<id>` in the URL; `/products#cat-<id>` links (from the homepage) open pre-filtered. Each category is a `<section>` with a horizontal snap carousel + prev/next arrows.
- **Product detail:** body + sticky sidebar, datasheet PDF links (AR falls back to EN PDF), related products, Product JSON-LD.
- **Service detail:** main image + body + optional datasheet download button + gallery grid (`ServiceGallery.astro`: click opens full-screen viewer with arrows, ←/→/Esc, swipe; RTL-aware).
- **Contact:** Netlify form (`name="contact"`, honeypot `website`; does not work locally) + separate WhatsApp button that carries over the fields + info cards + embedded Google Map from `contact.json:mapQuery` (no API key).

## Key Decisions (locked)

- **Colors:** `#083f87` navy + white only. `brand-navy` / `brand-blue` / `brand-blue-light` all = `#083f87`. Neutrals allowed: `brand-dark`, `brand-charcoal`, `brand-silver`, `brand-offwhite`. Exception: WhatsApp green `#25D366` on WhatsApp icons/button only.
- **Logo:** merged logo image only, English file on EN pages and Arabic file on AR pages (40px mobile / 56px desktop). Stacked white-text version in the footer. All cut from JPEGs, replace when vectors arrive.
- **"Request a Quote"** on product cards, product pages and About (user decision 2026-12-22, reverses the old rule). Links to the contact form with the product preselected.
- **Claims:** one market statement, "Exporting to the Middle East, Africa and the USA since 2002." No "Number 1" / "Egypt's first" claims. British spelling. Product names in capitals without hyphens.
- **No CTABanner component, no About stats bar.** (About has its own closing section.)
- Arabic: zero letter-spacing on RTL text (connected letterforms); Arabic small text one size up.
- Service/project content is user-supplied — never invent case studies.
- Fonts self-hosted via Fontsource (Barlow, Barlow Condensed, IBM Plex Sans Arabic) — no Google Fonts requests.

## Change Log

- **2026-12-30 (b):** New home page banner photo (desert road, supplied by the user).
- **2026-12-30:** New **Projects** page `/our-projects` + `/ar/our-projects`, in the menu after Services (user decision; not `/projects`, because that 301s to `/services`). Grid in `OurProjects.astro` (data in `src/content/pages/projects.json`, not in Tina; tapping a project opens a `<dialog>` with client, work, products and location): 20 cards from the 22 projects from the old bitu-tech.com, with their photos and names (Inshas and Berenice air bases and the Armed Forces Engineering Authority may be named: user confirmed). Left out: a second "Road Marking" entry (Hassan Allam, Flex Park 2) whose photo shows a red warehouse floor. The two Mountain View projects are merged into one card. The user reviewed every card on 2026-12-30. Cards are ordered by photo quality, best first (user decision): put a new card where its photo fits. "Seal Coat" on the old site means SHOSEAL; card options: `image2`, `before` (Before/After labels), `more[]` (thumbnails), `imageTop`, `service`. SHOCOAT has a new pack photo; Chip Seal gallery has one real photo (Khalda). Old-site project details only load when clicked from its project list. Crack Sealing main photo is now a real crew photo. Company video (YouTube `UZHeIDe2RRA`) added under "Our story" on About.
- **2026-12-24 (d):** Chip Seal gallery emptied for now (user request; several photos were unrelated). Files kept in uploads; add real chip seal project photos later. The section stays on the page with a "Project photos coming soon" box: `gallery: []` shows the box, no `gallery` field hides the section.
- **2026-12-24 (c):** Product order set by the user via `order` for Road Paving Emulsions, Road Repairs, Road Safety and Road Marking, and Waterproofing (the first three of each category show on the home page). Other categories have no `order` and stay alphabetical. New pack photos for GREEN MIX, SHOSTAB, BITUFLEX C, POLYSEAL, GLASS FIBER, SHO PP FIBER, SHOCURE, SHOMARK 2K, SHOMARK AC, FLEXIBLE WP and BITUGRID D. SHOMIX and SHOCOAT still have cropped photos on black.
- **2026-12-24 (b):** BITUMASTIC H: "not resistant to petroleum solvents, oils or greases" removed from the page (user decision, EN + AR; still in the TDS). Category title now "Geogrid and Fibre Mesh" (slug unchanged).
- **2026-12-24:** New pack photos (user-supplied renders, 1600x1000 on white) for SHOCRETE AIR, SHOCRETE 750, GEOGRID, CONFLEX CJ, ANTISTRIPPING, SHOCOAT R, SHOSEAL, SURFACE TREATMENT EMULSIONS; old files kept in uploads. Arabic product names made consistent (user decision): brand names in English, descriptive names in Arabic.
- **2026-12-23 (b):** Home page Services: 4 cards on mobile/tablet (2-column grid), still 3 on desktop. The extra card is the first non-featured service (currently Bridge Joints) and is `lg:hidden`.
- **2026-12-23:** Home page: Services section now comes before the About snippet (EN + AR; backgrounds swapped to keep the white/off-white alternation).
- **2026-12-22:** Implemented the website review: merged logos, bitumen wording removed, new hero, new About page, `/projects` → `/services` (301s, plus old PHP site URLs, in `netlify.toml`), all 33 products rewritten to one structure from their datasheets, images/PDFs renamed, real contact form, address/hours/email updated, unique meta descriptions, LinkedIn added (taken from the old site). After changing `tina/config.ts`, run `tinacms dev` once: only it regenerates `tina/tina-lock.json`, which Tina Cloud needs.
- **2026-12-05 (e):** Services cards (Services page + homepage Featured Services) are a 2-column grid on mobile; `ProjectCard` title/padding scaled down on mobile.
- **2026-12-05 (d):** Products category pills + mobile dropdown now **filter** (show one category or all) instead of jumping to it.
- **2026-12-05 (c):** Desktop navbar restored to original size (80px logos, py-3); mobile stays compact. Alsherouk logo now a transparent PNG.
- **2026-12-05 (b):** Products page: mobile category dropdown (pills on sm+). Navbar reduced to ~2/3 height (logos 40px mobile / 56px desktop, py-1.5).
- **2026-12-05:** Alsherouk logo added left of Bitu-Tech logo in navbar (divider line). Home hero made smaller (text, pill, height — 42vh on mobile) and products section moved closer to the hero so products show on load. Service gallery is 2 columns on mobile (3 from sm).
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
