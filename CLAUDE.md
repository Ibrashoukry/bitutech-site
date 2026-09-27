# Bitutech Site — Claude Memory

This file is the persistent log for the Bitutech website rebuild. Update it after each phase so any future Claude Code session can resume from the exact current state.

---

## 🔑 NEXT SESSION — START HERE

**Say "read the CLAUDE.md to continue" and pick up from this block.**

**Active goal:** Fix the site being **unreachable from Egypt**. The site is deployed on Netlify and works via the `*.netlify.app` link for *some* people in Egypt but never loads for others. The custom domain (`bitu-tech.com`) is **not yet connected** to Netlify.

**Diagnosis (from 2026-09-27 session):** Not a caching issue. Signature matches **ISP-level interference with the shared `netlify.app` hostname in Egypt** (DNS/SNI-based filtering that varies by carrier — which is why one person on one network succeeds while others hang). Caching was ruled out because a first-time visitor succeeded (a cache would help repeat visits, not first loads).

**Primary fix — NOT YET DONE:** Connect the custom domain `bitu-tech.com` to Netlify (own hostname + SSL escapes shared-domain filtering). This is the highest-impact next step. User has been offered a walkthrough (DNS records + SSL) — start here if they say continue.

**Done this session (defensive, secondary):** Self-hosted the Google Fonts so there are zero external runtime requests — see "Font self-hosting" under Current State.

**Suggested next actions, in order:**
1. Walk the user through connecting `bitu-tech.com` on Netlify (add domain in Netlify UI → set DNS A/CNAME or Netlify DNS → wait for auto-SSL).
2. Have Egypt contacts re-test after the domain is live; also test with DNS set to `1.1.1.1`/`8.8.8.8` and over mobile-data vs WiFi to confirm the ISP-filtering theory.
3. Resume Phase 7 (Polish & Verify) once access is resolved.

---

## Project Snapshot

- **Company:** Bitutech (bitu-tech.com) — Egyptian asphalt & bitumen solutions
- **Goal of rebuild:** static HTML for AI-crawler visibility; bilingual (EN/AR); CMS-editable content; auto-deploy via GitHub Actions
- **Stack:** Astro 6.2.2 + Tailwind v4 (via `@tailwindcss/vite`) + Decap CMS + `@astrojs/sitemap`
- **Site URL:** https://www.bitu-tech.com
- **Contact:** phone `0100-101-5365` · email `info@alsherouk.com` · WhatsApp `https://wa.me/201001015365`

## Current State

**Phases 1–6 complete + CMS coverage expansion applied. Paused for user testing of the new home/about/contact CMS sections before Phase 7 polish & verify.**

**Current focus: resolving the Egypt-access problem — see "🔑 NEXT SESSION — START HERE" at the top of this file.**

Font self-hosting (2026-09-27 session):
- **Google Fonts are now self-hosted** to remove all external runtime requests (defensive fix for the Egypt-reachability problem — one fewer third-party domain that can be blocked/throttled). The site no longer calls `fonts.googleapis.com` / `fonts.gstatic.com`.
- Installed Fontsource packages (in `package.json`): `@fontsource/barlow`, `@fontsource/barlow-condensed`, `@fontsource/ibm-plex-sans-arabic`.
- `src/layouts/Base.astro` — added JS imports for the exact weights in use (Barlow 400/500/600/700, Barlow Condensed 600/700/800, IBM Plex Sans Arabic 400/500/600/700) at the top of the frontmatter; **removed** the two `preconnect` lines and the render-blocking `<link>` to `fonts.googleapis.com` from `<head>`.
- `src/styles/global.css` font-family variables unchanged (same font names → identical rendering). Fonts still use `unicode-range`, so EN pages fetch only Latin and AR pages only Arabic subsets.
- Verified: `npx astro build` clean (62 pages); `grep` for `fonts.googleapis`/`fonts.gstatic` in `dist/` returns nothing; 33 `.woff2` files bundled into `dist/_astro/` (incl. Arabic subsets), served from the site's own domain.

Revision pass 4 (later session):
- **Homepage section order swapped:** Products section now comes BEFORE the About snippet (order is Hero → Products → About → Services/Featured-Projects). Applied to both `src/pages/index.astro` and `src/pages/ar/index.astro`. Background colors were swapped along with the sections to keep the white / off-white / white alternation (Products `bg-white`, About `bg-brand-offwhite`).
- **Per-service photo gallery added.** "Services" = the `projects` collection (renamed in UI/labels only; collection id is still `projects`). Changes:
  - `src/content.config.ts` — added `gallery: z.array(z.string()).optional()` to the projects schema.
  - `tina/config.ts` — Services collection: relabeled `image` → "Main image", added a `gallery` field (`type: 'image', list: true`) so editors can upload/reorder multiple photos. (TinaCMS is the live CMS — `tina/config.ts`, not the legacy Decap `public/admin/config.yml`. Editor must rebuild Tina to see the new field.)
  - `src/pages/projects/[slug].astro` + `src/pages/ar/projects/[slug].astro` — top image now renders `project.data.image` (falls back to placeholder if unset, previously always placeholder); added a responsive gallery grid (1/2/3 cols) below the body that renders only when `gallery` has entries. Each thumbnail links to the full image (`target=_blank`) with a hover zoom. Heading uses new i18n key `projects.gallery` ("Gallery" / "معرض الصور").
  - Verified by render-test (temp service file with gallery → images present in built HTML), then cleaned up. `npx astro build` clean (62 pages). NOTE: full `npm run build` was blocked by a stale TinaCMS dev server on port 9000 — unrelated to these changes; free the port before running it.

Revision pass 1 (already applied earlier): two-color scheme `#083f87` navy + white, no amber, no BITUTECH wordmark, no Request a Quote CTA, logo.png.

Revision pass 3 (final touches before closing Phase 5):
- `CTABanner` removed from every page (homepage, About EN/AR, Products listing, Projects listing, AR homepage). Component file `src/components/CTABanner.astro` left in tree but unused.
- About stats bar (`15+ / 500+ / 50+ / 100%`) removed from `about.astro` and `ar/about.astro`. Stats `i18n` keys (`about.statsYears` etc.) still exist in `ui.ts` but unused.
- Header logo bumped from `h-14 w-14` (56px) to `h-20 w-20` (80px); Footer logo from `h-14` to `h-24 w-24` (96px).
- About "Our Story" section restructured: title column now stacks `eyebrow + h2 + image-placeholder` (aspect-4/3); paragraph column unchanged. Same in AR.
- Contact-page WhatsApp info-card icon SVG path replaced with the full WhatsApp logo (was using a truncated version).

Revision pass 2 (earlier):
- WhatsApp green (`#25D366`) restored on the floating button, contact-card icon, and footer social link (was incorrectly recolored navy in pass 1).
- All dark chrome (Hero, PageHeader, Footer, stats bar, CTABanner gradient, ProjectCard overlay) switched from `bg-brand-dark` (#0d1117 near-black) to `bg-brand-navy` (#083f87) — lighter, on-brand.
- Navbar inverted from dark to white-translucent (`bg-white/80 backdrop-blur`) so the logo PNG reads cleanly. Nav text + LanguageSwitch flipped to navy. Mobile menu panel also white.
- Brand name updated everywhere from "Bitutech" → "Bitu-Tech" (canonical brand identity, with hyphen). Stored as `company.json:name`. All Arabic transliterations (بيتوتك) replaced with the Latin "Bitu-Tech" embedded in Arabic copy.
- Product `titleAr` fields swapped to English equivalents — product names stay English in the Arabic version per user spec; only `categoryAr` / `descriptionAr` / `locationAr` carry Arabic.
- Arabic typography: global rule added in `global.css` to zero out `letter-spacing` on RTL content (Arabic letterforms must stay connected); Arabic eyebrow/small-text classes bumped from `text-sm` to `text-base`.

## Phase Tracker

### Phase 1: Foundation — COMPLETE
- [x] Create `CLAUDE.md`
- [x] Install integrations (Tailwind v4 via `@tailwindcss/vite`, `@astrojs/sitemap`)
- [x] Configure `astro.config.mjs` (site URL, integrations, i18n)
- [x] Set up `src/content.config.ts` with `products` and `projects` collections
- [x] Create `src/layouts/Base.astro` (head, schema, fonts, lang/dir, slot)
- [x] Create `public/robots.txt`
- [x] Plus: `src/i18n/ui.ts` (bilingual UI strings), `src/styles/global.css` (Tailwind v4 `@theme` with brand tokens)

### Phase 2: Components — COMPLETE
- [x] `Header.astro` (sticky, nav, mobile menu, language toggle)
- [x] `Footer.astro` (4-col, contact info, socials)
- [x] `PageHeader.astro` (dark banner with breadcrumb)
- [x] `ProductCard.astro`
- [x] `ProjectCard.astro`
- [x] `WhatsAppButton.astro` (fixed, RTL-safe)
- [x] `CTABanner.astro`
- [x] `LanguageSwitch.astro`

### Phase 3: Pages — COMPLETE (English only)
- [x] `src/pages/index.astro` (home with hero, about snippet, products grid, featured projects, CTA)
- [x] `src/pages/about.astro` (company story, why-choose-us, stats)
- [x] `src/pages/products/index.astro` — **grouped by category** (decision per user input)
- [x] `src/pages/products/[slug].astro` (Markdown body, related products, sticky quote sidebar, Product JSON-LD)
- [x] `src/pages/projects/index.astro` (handles empty state with "Coming Soon")
- [x] `src/pages/projects/[slug].astro` (will only generate routes once project files exist)
- [x] `src/pages/contact.astro` (form + info cards + map placeholder)

### Phase 4: Content — PARTIAL
- [x] `src/content/pages/company.json`
- [x] 6 product Markdown files in `src/content/products/` — all 6 with `categoryAr` added (build passes)
- [ ] **Project Markdown files — BLOCKED on user-supplied content.** Brief's project list (Cairo Ring Road, etc.) was placeholder/invented; user is providing real projects. Format:

  ```
  PROJECT
  title (EN):
  title (AR):
  client (optional):
  location (EN):
  location (AR):
  year:
  featured (yes/no — show on homepage):
  description (1–3 paragraphs, EN):
  ```

  Or any format works (CSV/spreadsheet/doc) — I'll convert to Markdown files in `src/content/projects/`.

### Phase 5: Arabic — COMPLETE
- [x] `src/pages/ar/index.astro` (built, brand-revised)
- [x] `src/pages/ar/about.astro` (built, brand-revised)
- [x] `src/pages/ar/contact.astro` (form + info cards + map placeholder, RTL phone/email forced LTR)
- [x] `src/pages/ar/products/index.astro` (grouped by `categoryAr`)
- [x] `src/pages/ar/products/[slug].astro` (Arabic body, sticky sidebar, JSON-LD with Arabic description)
- [x] `src/pages/ar/projects/index.astro` ("قريباً" empty state)
- [x] `src/pages/ar/projects/[slug].astro` (will only render once project files exist)
- [x] `npm run build` clean — 22 pages output, including all `/ar/*` routes
- [ ] RTL layout verified visually by user (pending review)

### Phase 6.1: CMS coverage expansion (post-Phase-6) — COMPLETE
After initial Phase 6, the user noted that home/about page content (hero, story paragraphs, why-choose cards, etc.) was hardcoded in the `.astro` templates and not editable through the CMS. This pass moved all of that into JSON content files surfaced through Decap.

- New content files:
  - `src/content/pages/home.json` — hero (eyebrow/title/subtitle/image/videoUrl), aboutSnippet (eyebrow/title/2 paragraphs/image/videoUrl), products section heading (eyebrow/title/lead), projects section heading (eyebrow/title/lead). All bilingual.
  - `src/content/pages/about.json` — story (eyebrow/title/3 paragraphs/image/videoUrl), why section (title/lead/optional intro videoUrl), features (list of cards with icon select + title + body, bilingual). 4 cards seeded matching the original copy.
- `src/content/pages/company.json` — added `mapQuery` (string, optional) used to drive the embedded Google Map on the contact page.
- New components:
  - `src/components/MediaSlot.astro` — picks YouTube iframe → image → placeholder slot in that priority order. Used on home hero, home about-snippet, about story, and about why-section intro.
  - `src/components/FeatureIcon.astro` — renders one of 7 icons (shield/cog/globe/truck/flag/star/award) by name, used in the Why-Choose cards.
- `src/i18n/ui.ts` — added `bi(obj, lang, key)` helper that returns `obj[key+'Ar']` for ar and `obj[key]` for en.
- Page rewrites: `index.astro`, `ar/index.astro`, `about.astro`, `ar/about.astro` now read from the new JSONs (i18n keys for these sections are no longer used but left in `ui.ts` for now). `contact.astro` and `ar/contact.astro` render an embedded Google Maps iframe (`https://maps.google.com/maps?q=...&output=embed` — no API key) when `mapQuery` is set, falling back to the placeholder when blank.
- Decap config (`public/admin/config.yml`) — added two new file collections (`home` and `about`) with full nested object/list widget definitions, plus `mapQuery` field on the existing Company Info entry. Feature-cards array uses Decap's `list` widget with min:1, summary template, and select widget for the icon.
- Build still clean — 24 pages output (includes the user's test project file).

### Phase 6: CMS & Deploy — COMPLETE (config in place; user must connect repo + secrets)
- [x] `public/admin/index.html` — Decap CMS v3 loader, `<meta name="robots" content="noindex">`
- [x] `public/admin/config.yml` — three collections:
  - `products` (folder, frontmatter Markdown) — title/titleAr/description/descriptionAr/category/categoryAr/image/order/body, with hints reminding the editor that titleAr stays English and that categoryAr must match across products in the same group
  - `projects` (folder, frontmatter Markdown) — title/titleAr/client?/location/locationAr/year/image?/featured/body
  - `pages` (file collection) — pointing at `src/content/pages/company.json`
  - `media_folder: public/images/uploads`, `public_folder: /images/uploads`
  - Backend: `github`, `repo: OWNER/bitutech-site`, `branch: main` — **OAuth provider still required**; comments in the file list the two paths (self-hosted OAuth proxy or migrate to git-gateway/Netlify Identity)
- [x] `.github/workflows/deploy.yml` — checkout → setup-node 20 → `npm ci` → `npm run build` → `SamKirkland/FTP-Deploy-Action@v4.3.5` against `FTP_SERVER` / `FTP_USERNAME` / `FTP_PASSWORD` / `FTP_PATH` secrets; `concurrency` group prevents overlapping deploys
- [x] `public/robots.txt` updated with `Disallow: /admin/`
- [x] `npm run build` still clean — admin/ ships in `dist/admin/`

### Phase 7: Polish & Verify — NOT STARTED
- [ ] `npm run build` clean
- [ ] All pages render at `localhost:4321`
- [ ] Semantic HTML, heading hierarchy verified
- [ ] Schema markup present in source
- [ ] `/sitemap-index.xml` generated
- [ ] Final CLAUDE.md update marking project complete

## Key Decisions

- **Tailwind v4 via `@tailwindcss/vite`**, not the legacy `@astrojs/tailwind` integration. Astro 6 prefers the modern Vite-plugin path.
- **Theme tokens via Tailwind v4 `@theme` block** in `src/styles/global.css`, not a `tailwind.config.js`. Tailwind v4 is CSS-first.
- **Brand colors are LOCKED to `#083f87` (navy) + white only** — no amber, no WhatsApp green, no other accents. `brand-navy` / `brand-blue` / `brand-blue-light` tokens all point to `#083f87` intentionally. The `brand-amber` token has been removed. Permitted neutrals: `brand-dark`, `brand-charcoal`, `brand-silver`, `brand-offwhite`.
- **Logo file is `public/images/logo.png`** (supplied PNG; the earlier `.webp` was removed). Reference as `/images/logo.png`.
- **No "BITUTECH" wordmark** next to the logo in Header or Footer — logo image only.
- **No "Request a Quote" CTA / button.** The `cta.quote` i18n key was removed; quote-flow CTAs are replaced with "Contact Us" or "View All Products". Do not reintroduce.
- **Company JSON imported directly** in pages instead of a content collection — simpler. Decap CMS will edit it via a "file collection".
- **Content config location**: `src/content.config.ts` (Astro 5+ canonical), NOT `src/content/config.ts` (legacy).
- **Products page is grouped by main categories**, with products under each — per user direction. Schema requires both `category` and `categoryAr`.
- **Project content is user-supplied.** Do not invent project case studies; the brief's project list was placeholder.

## Key File Paths

```
src/
  content.config.ts              # Astro content collection schemas
  styles/global.css              # Tailwind v4 entry + brand theme
  i18n/ui.ts                     # bilingual UI strings + helpers
  layouts/Base.astro             # HTML shell, head, schema, lang/dir
  components/
    Header.astro · Footer.astro · PageHeader.astro · ProductCard.astro
    ProjectCard.astro · WhatsAppButton.astro · CTABanner.astro · LanguageSwitch.astro
  pages/
    index.astro · about.astro · contact.astro
    products/index.astro · products/[slug].astro
    projects/index.astro · projects/[slug].astro
  content/
    pages/company.json
    products/{bitumen-60-70, bitumen-80-100, polymer-modified-bitumen,
              oxidized-bitumen, cutback-bitumen, bitumen-emulsion}.md
    projects/                    # empty — awaiting real content from user
public/
  robots.txt
  images/logo.webp
astro.config.mjs                 # site, sitemap, Tailwind, i18n
```

## Known Issues / TODOs

- **Phase 3 build verification deferred.** Last successful build was the Phase 1/2 smoke test. After all pages were added I attempted `npm run build` but the user opted to verify in their IDE.
- **No real project images or photography yet.** All image areas use styled `.placeholder-img` divs.
- **Decap `backend.repo` is `OWNER/bitutech-site`** in `public/admin/config.yml` — owner must replace `OWNER` with the real GitHub owner before publishing the CMS.
- **Decap GitHub OAuth** is not wired up. Two options documented inline in `config.yml`: (1) self-host an OAuth proxy (Cloudflare Worker / Netlify Function / Vercel Edge) and add `base_url` + `auth_endpoint`, or (2) switch backend to `git-gateway` and host on Netlify with Identity. Neither path is set up yet.
- **FTP secrets** (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_PATH`) must be added to GitHub repo settings before the `deploy.yml` workflow can run. Workflow triggers on push to `main` (and `workflow_dispatch`).
- **npm install used custom cache** `/tmp/npm-cache-claude` because the default `/tmp/npm-cache` had root-owned files. Future installs may need the same flag (or a one-time `sudo chown`).
