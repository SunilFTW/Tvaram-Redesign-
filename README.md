# Tvaram — Independent Redesign Concept

**Daylight Grid 2.0** — an independent, portfolio-quality redesign concept for [tvaram.com](https://tvaram.com/), built with Next.js 16 (App Router), React 19, TypeScript and plain CSS Modules.

> **Concept disclaimer**
>
> This is a self-directed portfolio project. It is **not commissioned by, endorsed by, or affiliated with Tvaram Private Limited**, and it is not Tvaram's official website. "Tvaram", the six product names, brand references and public company facts belong to Tvaram Private Limited.
>
> Product interface previews, workflow diagrams and ecosystem relationships are **labelled as illustrative samples**. They are not product screenshots, verified integrations, partnerships, data flows or feature commitments. Nothing on this site should be read as a claim about Tvaram's current or future capabilities beyond what the company has published.

- **Design and build:** Sunil Kumar J
- **Original site audited:** <https://tvaram.com/> (December 2026)
- **Design system:** [`DESIGN.md`](./DESIGN.md) · [`design/tokens.json`](./design/tokens.json) · live showcase at `/design-system`
- **Redesign case study:** `/concept` — audit table, before/after captures, scope and limitations

---

## What's in the concept

| Area | Implementation |
| --- | --- |
| **Homepage** | Hero ("Technology that connects the dots. From intelligence to action."), interactive ecosystem map, portfolio index, approach ("Understand. Communicate. Act."), industries, services, company and careers, closing CTA, footer. |
| **Ecosystem map** | Six products in four layers — Email (`InboxValid → InboxReady → MailTitan`), Voice (`ClearBol`), Data (`Tasvam`), Finance (`Fincapo`). Selectable nodes with mouse and keyboard (`aria-pressed`), highlighted illustrative relationships, dimmed unrelated nodes, a contextual panel naming related products, Escape to clear, hover/press feedback and a plain-list fallback. Pure DOM + CSS; no canvas, WebGL or Three.js. Vertical stack on mobile with no horizontal overflow at 360px. |
| **Product pages** | One reusable template at `/products/[slug]` for all six products: challenge, capabilities, workflow, related products and an honest next step. Interface previews are tagged **Illustrative** with sample-data captions, workflow diagrams are tagged **Illustrative**, and InboxValid and Fincapo link to their official sites. |
| **Design system** | "Daylight Grid 2.0": warm paper canvas, one ink, a single indigo accent, dark navy reserved for technical surfaces (ecosystem map and CTA), hairline grids, Geist Sans + Geist Mono. Tokens live in `design/tokens.json`, `public/design-tokens.json` and `src/app/globals.css`; `/design-system` documents colour, type, spacing, components and computed WCAG contrast. |
| **Contact flow** | `/contact` validates fields client- and server-side, then composes a plain-text email the visitor can review, copy, edit or open in their own mail app (`mailto:`). The site never sends, stores or logs the message and does not fake a "sent" state. See [`/api/contact`](#contact-api). |
| **Accessibility** | Semantic landmarks, skip link as first tab stop that lands focus on `#main`, one `h1` per page, visible 2px focus ring, 44px minimum target sizes, focus-managed mobile menu dialog and Products dropdown (Escape closes both and restores focus without scrolling), announced form errors with focus moved to the first invalid field, `prefers-reduced-motion` support (Lenis never initialises, reveals disabled, transitions collapsed) and no colour-only status. |
| **Scroll and motion** | Restrained [Lenis](https://lenis.darkroom.engineering/) smooth wheel scrolling (`lerp: 0.09`, wheel only — touch stays native) with a Lenis-free reduced-motion path. Same-page hash links glide below the sticky header, update the URL history and move focus to the target; route changes reset cleanly to the top of the new page. The header switches to a translucent blurred bar on scroll and shows a hairline scroll-progress indicator. |
| **SEO and metadata** | Per-page title, description and canonical on the resolved site origin; generated Open Graph image (`/opengraph-image`, 1200×630) and Twitter card; `sitemap.xml` (16 URLs); `robots.txt` (allows public pages, blocks `/api/`, declares host and sitemap); favicon `.ico`, SVG icon, 180×180 Apple touch icon, 192/512 PWA icons and `manifest.webmanifest`; JSON-LD for the organisation and product pages where applicable. |
| **Extras** | `/solutions` (industry problems → product paths), `/company`, `/careers` (links to Tvaram's official Google Forms), `/privacy`, `/not-found` and `/concept` with unretouched before/after browser captures. Interaction feedback is plain CSS: buttons and chips press in slightly, cards lift on hover, arrows nudge, and footer links shift colour and rule. The footer carries the concept disclaimer with inline Concept notes, Design system and Privacy links. |
| **Deployment readiness** | Vercel-ready headers on pages, metadata routes and the API: `nosniff`, `X-Frame-Options: DENY`, strict referrer policy, permissions policy, HSTS and a production-only CSP; `x-powered-by` disabled. Unknown `/products/<slug>` values return the branded `noindex` 404 page with a real `404` status via `src/proxy.ts`; trailing slashes `308` to canonical paths. See [Deployment readiness](#deployment-readiness). |

### Honesty rules applied to content

- No invented customers, logos, testimonials, revenue, metrics, certifications, security guarantees, verified integrations or roadmap dates.
- Availability reflects public product sites at the time of the December 2026 audit: **InboxValid** and **Fincapo** are marked **Available**; **InboxReady**, **MailTitan**, **ClearBol** and **Tasvam** are marked **In development** ("Launching soon" publicly then).
- Product interfaces and workflow steps are HTML/CSS illustrations tagged **Illustrative** with **Sample data only.** / **Sample conversation only.** captions, populated only with `example.*` / `.invalid` / `.test` sample data.
- Ecosystem edges are described as illustrative relationships, not confirmed integrations.
- Company facts are limited to public information: `hello@tvaram.com`, CIN `U62099KA2025PTC206951`, founded 2025, Cowork91 — Church Street, Bengaluru, plus the published Google Maps pin and the two official careers Google Forms.

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Homepage: hero, ecosystem map, portfolio index, approach, industries, services, company and careers, closing CTA in the order above |
| `/products` | Portfolio overview grouped by the four layers |
| `/products/inboxvalid` | Available — links to <https://inboxvalid.com> |
| `/products/inboxready` | In development |
| `/products/mailtitan` | In development |
| `/products/clearbol` | In development |
| `/products/tasvam` | In development |
| `/products/fincapo` | Available — links to <https://fincapo.com> |
| `/ecosystem` | The ecosystem map and its reading guide as a standalone page |
| `/solutions` | Industries and the capability paths that can support them |
| `/company` | Company facts, operating principles and location |
| `/careers` | Open roles and internships, linking to Tvaram's official forms |
| `/contact` | Contact form → prepared email review panel |
| `/privacy` | Plain-language privacy note for this concept site |
| `/design-system` | Living token, contrast and component documentation |
| `/concept` | Redesign case study: audit, before/after, direction, scope |
| `/api/contact` | `POST` validates and composes an email; `GET` returns 405 |
| `/opengraph-image`, `/icon.svg`, `/favicon.ico`, `/apple-icon.png`, `/manifest.webmanifest`, `/robots.txt`, `/sitemap.xml` | Generated or static metadata assets |
| `/icon-192.png`, `/icon-512.png` | PWA icons referenced by the manifest |

Unknown top-level paths render the custom not-found page with a `404` status and `noindex`. Unknown `/products/<slug>` values are rewritten by `src/proxy.ts` to the same not-found UI with a real `404` status while keeping the requested URL in the browser. Trailing slashes (`/products/`, `/careers/`) return `308` redirects to the canonical non-slash paths.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js `16.5.3` (App Router, `cacheComponents` + `partialPrefetching` defaults retained, `src/` directory) |
| UI | React `19.3.1`, TypeScript `^5`, semantic HTML |
| Styling | CSS Modules + global token/utility CSS in `src/app/globals.css`; no Tailwind |
| Validation | `zod` `^4.6.7` (shared by the client form and the API route) |
| Fonts | Geist Sans and Geist Mono via `next/font/google` (self-hosted at build time) |
| Icons / imagery | Hand-authored inline SVG icons and marks; no icon library, no raster UI images, no stock photography |
| Motion | Lenis `^1.3.32` for restrained wheel-only smooth scrolling, plus CSS hover/press transitions and one small `IntersectionObserver` reveal wrapper; no other animation library |
| Deployment headers | `next.config.ts`: `headers()` applies security headers, HSTS and production CSP to every route; `src/proxy.ts` handles unknown product slugs; `src/app/robots.ts`, `sitemap.ts` and `manifest.ts` are metadata routes |
| QA tooling | `puppeteer-core` `^26.3.0` driving a locally installed Edge/Chrome (dev dependency only); `scripts/generate-icons.mjs` regenerates raster icons with Edge (one-off maintenance script) |

**Not used:** Tailwind, component/UI kits, animation libraries beyond Lenis, canvas/WebGL/Three.js, analytics, tag managers, cookie banners, external runtime requests, databases or third-party form services.

---

## Quick start

Requires **Node.js 20.9 or newer** (verified on Node `24.14.1`, npm `11.11.0`). In Windows PowerShell use `npm.cmd` and `npx.cmd`.

```powershell
npm.cmd install
npm.cmd run dev        # http://localhost:3000
```

Other scripts:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build (default port 3000; pass `-- -p 3100` to match QA) |
| `npm run lint` | ESLint (`eslint-config-next`) |
| `npx tsc --noEmit` | TypeScript type check |
| `npm run qa` | Browser QA against a running production server (default `http://localhost:3100`) |
| `npm run qa:api` | Contact API smoke test against a running production server (Windows PowerShell + `curl.exe`) |

### Production preview

```powershell
npm.cmd run build
npm.cmd run start -- -p 3100
```

Then open <http://localhost:3100>. The concept is **not currently deployed**.

Canonical URLs, Open Graph, `robots.txt`, `sitemap.xml` and the JSON-LD use one normalized origin (`src/lib/site.ts`):

1. `NEXT_PUBLIC_SITE_URL` — set this to the final custom domain (e.g. `https://www.example.com`)
2. `VERCEL_PROJECT_PRODUCTION_URL` — set automatically by Vercel for production and preview deployments
3. `VERCEL_URL` — the per-deployment Vercel URL
4. Fallback placeholder `https://tvaram-redesign.vercel.app`

Bare hostnames are prefixed with `https://` and any path is reduced to the origin; an invalid value falls back to the placeholder. No secrets or private environment variables are required, and no `.env.example` is shipped: create `.env.local` for local overrides (gitignored) or set variables in **Vercel → Project Settings → Environment Variables**.

---

## Verification and QA

All checks below were run on 22 December 2026 on Windows against the final production build served with `next start -p 3100`.

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npx.cmd tsc --noEmit` | Pass, no errors |
| Lint | `npm.cmd run lint` | Pass, no warnings or errors |
| Production build | `npm.cmd run build` | Pass — all 16 user-facing routes plus generated metadata routes (`/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/favicon.ico`, `/icon.svg`, `/apple-icon.png`, `/opengraph-image`) build; `/products/[slug]` is partially prerendered for the six product slugs; `/api/contact` is dynamic; proxy middleware is active |
| Browser QA | `npm.cmd run qa` | **54/54 checks passed**, 24 screenshots, 0 console errors, 0 overflow findings |
| Internal links | part of `npm run qa` | 18/18 internal links return `200` |
| Contact API | `npm.cmd run qa:api` | **7/7 checks passed** |
| Site URL env resolution | Node check against `src/lib/site.ts` | 7/7 cases passed (fallback, `VERCEL_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `NEXT_PUBLIC_SITE_URL` precedence, bare-hostname normalization, path stripping, invalid fallback) |

### Browser QA (`scripts/qa.mjs`)

Runs headless Microsoft Edge/Chrome through `puppeteer-core` and writes `qa-artifacts/report.json` plus 24 screenshots to `qa-artifacts/` (gitignored).

- **Layout audit — 16 routes at 1440, 1280, 768, 390 and 360px:** no document or element horizontal overflow, `h1` inside the page gutter, section headings not collapsing into one-word lines, and readable computed text colours on the dark CTA panels. Screenshots are captured for the homepage at all five widths and for key inner pages at 1440/390 (`products`, `inboxvalid`, `clearbol`, `ecosystem`, `solutions`, `company`, `careers`, `contact`, `privacy`, `design-system`, `concept`), plus an ecosystem-selected state and the open mobile menu.
- **SEO and metadata:** per-route title, description, absolute canonical, `og:image`, single `h1`, `lang`, and `alt` on every `<img>`.
- **Console:** no page errors or console errors on any audited route or interaction.
- **Accessibility:** skip link is the first tab stop, activates with Enter and moves focus to `#main`; keyboard focus shows a visible 2px outline. Under `prefers-reduced-motion`, Lenis never initialises (no `lenis` root class or instance), smooth scrolling, transitions and scroll reveals are disabled (`revealNodes=0`), and in-page hash links jump natively below the sticky header.
- **Ecosystem map:** six selectable nodes, default panel prompt, selecting InboxValid highlights its illustrative edges and dims unrelated nodes, the contextual panel names related products and the relationship note, Escape clears, Enter selects from the keyboard, clicking a selected node clears it, and the plain-list fallback exposes all six product links.
- **Lenis smooth scrolling:** at the top of the page the header has no scrolled state and its progress hairline is hidden (`scaleX(0)`, opacity `0`); a wheel gesture glides through increasing intermediate positions before settling, switches the header to its translucent blurred state (background, border and blur on `::before` so the fixed mobile panel is not contained), and advances the progress hairline; a primary nav link clicked after scrolling lands at `scrollY: 0` with the `h1` below the header.
- **Navigation and alignment (regressions guarded):** Products dropdown opens with all six product links plus "View all products", is anchored below the 72px header inside the viewport, closes with Escape and restores focus, and product links navigate and close the menu; primary nav links clicked from scrolled pages land at `scrollY: 0` with the `h1` below the header across three page pairs; `/products` layer jump links glide via Lenis (mid-flight position captured), settle with the target at the `scroll-padding-top` offset below the header, update the hash and history, and move focus to the target; inner-page summary cards top-align with the header eyebrow (`Δ0px`) across eight pages; mobile menu opens as a modal dialog with focus inside, body scroll locked and Lenis stopped; when opened from a scrolled page the panel fills the viewport below the header, blocks background wheel scrolling, and Escape closes it without losing scroll position; a link clicked after scrolling navigates, closes the menu, resumes Lenis and lands at the top of the new page with the `h1` visible.
- **Contact form:** empty submit shows inline errors and focuses the first invalid field (name); editing clears errors; a valid submit prepares an email with a `mailto:` link and review panel; copy gives status feedback; edit restores the form with values intact and focuses the message field.
- **Deployment readiness (HTTP audit):** home head exposes canonical, manifest, favicon, SVG icon, Apple touch icon and theme colour; security headers, HSTS, production CSP and absence of `x-powered-by` verified on `/`, `/products/inboxvalid`, `/robots.txt`, `/icon.svg` and `/api/contact` (`GET` 405); `robots.txt` allows public pages, blocks `/api/` and declares host + sitemap; `sitemap.xml` lists 16 unique URLs on the canonical origin; manifest declares standalone display with 192/512 any and maskable icons; favicon magic bytes and PNG dimensions verified (180×180 Apple, 192/512 PWA, 1200×630 Open Graph); unknown product slugs and unknown top-level routes return real `404`s with the branded `noindex` not-found page while valid products still return `200` and `/api/unknown` returns `404`; trailing slashes return `308` to canonical paths.

Configuration: `QA_BASE_URL` (default `http://localhost:3100`), `QA_OUT` (default `qa-artifacts`), `CHROME_PATH` (otherwise common Edge/Chrome locations are tried).

**External links.** QA also checks the six outbound destinations. `https://inboxvalid.com`, `https://fincapo.com` and `https://tvaram.com/` return `200`. The two Google Forms return `401` to automated clients (bot-gated) and the Google Maps short link cannot be resolved from this environment. QA therefore tolerates `401/403/429` and network errors for external links, but fails on `404/410/5xx`.

### Contact API (`/api/contact`)

`POST` accepts JSON with `name` (2–80 chars), `email` (valid, ≤160), `company` (optional, ≤120), `topic` (one of `Product enquiry`, `Enterprise services`, `Partnership`, `Careers`, `Something else`), `product` (optional, one of the six product names), `message` (20–4000 chars) and a hidden `website` honeypot. Limits: 24,000-byte body, 6 requests per 10 minutes per IP (best-effort, in-memory). Every response sets `Cache-Control: no-store`.

| Request | Response |
| --- | --- |
| Valid `POST` | `200` `{ ok: true, to, subject, body, mailto }` |
| Invalid fields | `400` `{ ok: false, error, fieldErrors }` with first error per field |
| Honeypot filled | `400` generic error, no field details, nothing composed |
| Malformed JSON | `400` |
| Body over 24,000 bytes | `413` |
| 7th request in 10 minutes from one IP | `429` with `Retry-After` |
| `GET` | `405` with `Allow: POST` |

The route never sends, stores or logs a message — it only returns the composed text and `mailto:` URL for the visitor's own email client. `npm run qa:api` verifies the table above (valid 200, invalid 400, honeypot 400, malformed 400, oversized 413, rate limit `200×6 → 429` with `Retry-After: 600`, `GET` 405 `Allow: POST`).

---

## Deployment readiness

The site is a standard Next.js app with no database, external services or secrets; `npm run build` + `next start` is all Vercel needs. Production headers are defined in `next.config.ts`.

| Area | Implementation |
| --- | --- |
| **Canonical origin** | `src/lib/site.ts` resolves `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `https://tvaram-redesign.vercel.app`, prepending `https://` to bare hostnames and reducing values to their origin. Used for canonical tags, Open Graph, JSON-LD, `robots.txt` and `sitemap.xml`. Navigation/footer link data lives separately in `src/lib/navigation.ts` so the client header does not evaluate server environment variables. |
| **Crawling** | `src/app/robots.ts`: `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Host: <canonical hostname>`, `Sitemap: <origin>/sitemap.xml`. `src/app/sitemap.ts`: 16 canonical URLs (10 static routes + 6 product pages). |
| **Icons and manifest** | `src/app/favicon.ico` (16/32/48 PNG-in-ICO), `src/app/icon.svg`, `src/app/apple-icon.png` (180×180 full-bleed), `public/icon-192.png`, `public/icon-512.png`, and `src/app/manifest.ts` served at `/manifest.webmanifest` (`display: "standalone"`, background/theme `#f7f7f4`, 192/512 any + maskable icons). Raster icons can be regenerated with `node scripts/generate-icons.mjs` (Edge + `puppeteer-core`). |
| **Headers (all routes)** | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`, and `poweredByHeader: false`. |
| **Production CSP** | `Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`. Sent only when `NODE_ENV=production` so the dev overlay and HMR still work; `'unsafe-inline'` is required for Next.js's inline bootstrap and style attributes. |
| **404s and redirects** | Unknown top-level routes return `404` with the custom `noindex`, `Page not found \| Tvaram` page. `src/proxy.ts` (matcher `/products/:path*`) rewrites unknown `/products/<slug>` requests to `/_not-found`, which returns a real `404` with the same UI while preserving the URL; valid product slugs are untouched. `/api/unknown` returns `404`. Trailing slashes on canonical routes (`/products/`, `/careers/`) `308` redirect to the non-slash paths. |
| **Environment** | No secrets or private env vars are needed. `.env.local` (gitignored) can override the origin locally; on Vercel set `NEXT_PUBLIC_SITE_URL` to the final custom domain when available, otherwise the auto-provided `VERCEL_PROJECT_PRODUCTION_URL` is used. The origin is baked into static output at build time, so redeploy after changing it. No `.env.example` file is shipped; the variable order is documented above and in `src/lib/site.ts`. |

**Verified in QA (Section 9):** canonical, manifest, favicon, SVG icon, Apple touch icon and theme colour in the home `<head>`; all five header groups on `/`, `/products/inboxvalid`, `/robots.txt`, `/icon.svg` and `/api/contact`; `robots.txt` host/sitemap/disallow; 16 unique sitemap URLs on the canonical origin; manifest fields and icon purposes; favicon magic bytes and PNG dimensions (180×180, 192×192, 512×512, 1200×630); branded `404` + `noindex` responses for unknown products and unknown top-level paths; `308` trailing-slash redirects.

---

## Project structure

```text
.
├─ design/
│  └─ tokens.json                 Canonical design tokens (mirrored to public/)
├─ public/
│  ├─ design-tokens.json          Downloadable copy of the tokens
│  ├─ icon-192.png, icon-512.png  PWA icons referenced by manifest.webmanifest
│  └─ concept/                    Unretouched 1440px before/after captures for /concept
├─ scripts/
│  ├─ qa.mjs                      Puppeteer layout, metadata, Lenis, deployment and screenshot QA
│  ├─ contact-api-smoke.ps1       Contact API smoke test
│  └─ generate-icons.mjs          Regenerates favicon/apple/PWA PNGs from src/app/icon.svg
├─ src/
│  ├─ proxy.ts                    Unknown /products/<slug> → real 404 (preserves URL)
│  ├─ app/
│  │  ├─ layout.tsx, page.tsx     Root layout (SmoothScroll provider), metadata, homepage
│  │  ├─ globals.css              Tokens, resets, typography roles, Lenis support, :where() utilities
│  │  ├─ api/contact/route.ts     Contact validation + composition endpoint
│  │  ├─ products/[slug]/         Reusable product template (page + CSS Module)
│  │  ├─ products/ ecosystem/ solutions/ company/ careers/ contact/ privacy/
│  │  ├─ design-system/ concept/  Living design system and redesign case study
│  │  ├─ not-found.tsx, favicon.ico, icon.svg, apple-icon.png, opengraph-image.tsx
│  │  ├─ manifest.ts, robots.ts, sitemap.ts   Metadata routes
│  ├─ components/
│  │  ├─ site/                    Header (dropdown, mobile dialog, scroll progress), footer, logo,
│  │  │                           smooth-scroll.tsx (Lenis provider + hash-link handling)
│  │  ├─ home/                    Hero, portfolio, approach, industries, services, company
│  │  ├─ ecosystem/               Interactive ecosystem map + explorer wrapper
│  │  ├─ products/                Labelled illustrative interface preview + workflow diagram
│  │  ├─ contact/                 Contact form with validation and review panel
│  │  ├─ shared/                  Industry list, services grid
│  │  └─ ui/                      Button, SectionHeader, PageHeader, CtaPanel, ProductCard,
│  │                              StatusBadge, Reveal, JsonLd, icons, product marks
│  └─ lib/                        site.ts, navigation.ts, products.ts, seo.ts, contact.ts
├─ DESIGN.md                      Full design system and visual direction
├─ next.config.ts                 Security headers/CSP, poweredByHeader: false, cacheComponents, partialPrefetching
└─ eslint.config.mjs              ESLint 9 flat config (ignores build output and qa-artifacts)
```

All product facts, statuses, capabilities, workflows, industries, services and contact options come from `src/lib/products.ts`, `src/lib/site.ts` and `src/lib/contact.ts` — nothing is duplicated in page components. Component and route styles are CSS Modules beside their `.tsx` files; global utilities (`.container`, `.section`, `.display`, `.h2`, `.lead`, `.eyebrow`, …) are wrapped in `:where()` so module classes always win regardless of stylesheet order.

---

## Known limitations

- **Not deployed.** The concept is not live. The origin resolves from `NEXT_PUBLIC_SITE_URL`, then Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`, and finally the placeholder `https://tvaram-redesign.vercel.app`. On Vercel previews, canonical tags, robots and sitemap will point at the production domain unless `NEXT_PUBLIC_SITE_URL` is overridden per environment.
- **Unknown product slugs.** Fixed at the routing layer by `src/proxy.ts` rewriting unknown `/products/<slug>` paths to `/_not-found`, which returns HTTP `404` with the branded `noindex` not-found page and keeps the requested URL in the browser. This is a workaround for `dynamicParams = false` being unavailable with `cacheComponents`; it adds one internal rewrite for unknown slugs only.
- **CSP uses `'unsafe-inline'` for scripts and styles.** Next.js's inline bootstrap and style attributes require it without a nonce infrastructure; all other CSP directives are locked to `'self'`, and `object-src 'none'` / `frame-ancestors 'none'` apply. The CSP is emitted only in production builds. HSTS is sent on every response; browsers ignore it over plain HTTP (including localhost).
- **Smooth scrolling is limited to wheel inertia.** Lenis is configured with `syncTouch: false`, so touch scrolling remains native, and it never initialises under `prefers-reduced-motion: reduce`. There is no scroll-jacking, pinning or parallax; with JavaScript disabled, in-page anchors still land below the sticky header via CSS `scroll-padding-top`.
- **Rate limiter is per-instance and in memory.** It resets when the server restarts and is not shared across instances; a production deployment would need durable storage or an edge limiter. No messages are persisted anywhere.
- **No backend, CMS, database or analytics.** Content is typed source data.
- **External link verification** is limited by bot gating (Google Forms → 401) and the environment's inability to resolve the Google Maps short link; see the QA note above.
- **Visibility of QA screenshots.** The 24 screenshots in `qa-artifacts/` cover the routes listed above; the remaining product detail pages share the same template and are covered by the automated layout, metadata, console and link checks at all five widths rather than individual full-page captures.
- **Fonts** are fetched by `next/font/google` at build time, so the first build requires network access (or a warm Next.js font cache).
- **Concept scope.** This is a design and front-end engineering concept, not a security audit, legal review or guarantee of WCAG conformance beyond the automated checks documented here. The `/concept` audit is a point-in-time design observation of the public homepage, not an assessment of Tvaram's products or security.

---

## Credits

- **Design and front-end build:** Sunil Kumar J
- **Original website, product names and public company facts:** Tvaram Private Limited — used here only as the subject of an independent design concept
- **Typefaces:** Geist Sans and Geist Mono (Vercel) via `next/font/google`
- **Framework:** Next.js and React (MIT licensed)
- **Marks and icons:** original inline SVG drawn for this concept; the dot-matrix logo is a concept mark and not an official Tvaram asset
