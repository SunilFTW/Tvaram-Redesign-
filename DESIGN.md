# Daylight Grid 2.0

Design system and visual direction for an **independent redesign concept** of Tvaram Private Limited's website. This is a self-directed portfolio project, not a commissioned redesign, and it is not affiliated with Tvaram. See [`README.md`](./README.md) for the full disclaimer.

The machine-readable source of truth is [`design/tokens.json`](./design/tokens.json). The `/design-system` route renders the same file and computes WCAG contrast ratios from the token values at request time; [`public/design-tokens.json`](./public/design-tokens.json) is a stable copy for download.

---

## 1. Direction

**Editorial clarity meets engineered infrastructure.**

The original homepage presented six products as six separate cards with six competing accent colours, four Google font families and a looping marquee. This concept replaces decoration with structure: warm paper, one ink, a single indigo accent, and deep navy held back for the two places that are genuinely technical — the ecosystem map and the closing call to action.

Five rules do most of the work:

| Rule | In practice |
| --- | --- |
| **Structure comes from rules, not effects** | Hairline borders, grid lines, indexed rows and editorial splits. No gradients, blobs, glassmorphism or decorative shadows. |
| **One accent, small surface area** | Indigo marks primary actions, active states, focus and index numbers. It never fills a large area. |
| **Dark only for the technical** | `--tech` navy is reserved for the ecosystem map and the closing CTA panel. |
| **Every section earns its shape** | Splits, sticky rails, indexed rows and hairline grids vary with the content; there is no repeated card template for different jobs. |
| **Claims are labelled, not implied** | Availability is stated in plain words. Product interfaces and workflow diagrams are tagged as illustrative samples, not product screenshots. Ecosystem relationships are labelled illustrative, not verified integrations. |

The `/concept` route documents the audit behind these decisions, with before/after captures and a scope statement.

---

## 2. Colour

All values live as CSS custom properties in [`src/app/globals.css`](./src/app/globals.css) and are mirrored in `design/tokens.json`.

### Surfaces and ink

| Token | Value | Role |
| --- | --- | --- |
| `--canvas` | `#F7F7F4` | Page background; a warm off-white, never pure white. |
| `--surface` | `#FFFFFF` | Cards, panels, inputs and alternating bands. |
| `--muted` | `#F0F1F3` | Quiet hover fills and small wells. |
| `--border` | `#E8E9EF` | Hairline dividers, grid cells and card outlines. |
| `--border-strong` | `#D7D9E2` | Input outlines and emphasised rules. |
| `--ink` | `#111827` | Headlines, emphasis and primary button fill. |
| `--ink-soft` | `#1F2937` | Primary button hover. |
| `--text-secondary` | `#687080` | Supporting paragraphs, labels and captions. |

### Accent and focus

| Token | Value | Role |
| --- | --- | --- |
| `--accent` | `#5146E5` | Primary action, focus and index numbers. |
| `--accent-hover` | `#4338CA` | Hover state for accent text links. |
| `--focus` | `#5146E5` | 2px focus ring on light surfaces. |
| `--focus-dark` | `#C7C3FF` | 2px focus ring on technical surfaces. |

### Technical (dark)

| Token | Value | Role |
| --- | --- | --- |
| `--tech` | `#17243A` | Ecosystem map and closing CTA panel. |
| `--tech-2` | `#1E2E48` | Raised nodes on dark panels. |
| `--tech-3` | `#24365A` | Active/highlighted nodes on dark panels. |
| `--on-dark` | `#F5F6F8` | Text and icons on technical surfaces. |
| `--on-dark-muted` | `#AAB3C2` | Supporting text on technical surfaces. |
| `--accent-on-dark` | `#A9A4FF` | Accent text, edges and markers on technical surfaces. |

### Data and status

Reserved for illustrative interface previews and form validation only.

| Token | Value | Role |
| --- | --- | --- |
| `--data-ok` / `--data-ok-bg` | `#0F766E` / `#E8F4F1` | Valid / deliverable sample signal. |
| `--data-warn` / `--data-warn-bg` | `#94570C` / `#FBF2E3` | Review / warming sample signal. |
| `--data-bad` / `--data-bad-bg` | `#B42318` / `#FCEBE9` | Invalid sample signal and form errors. |

**Usage rules**

- Indigo is never used for large background fills outside the primary button.
- `--data-*` colours never appear in page chrome; they exist only inside labelled product illustrations and form validation.
- Do not put `--text-secondary` on `--muted` for text: the pair measures **4.41:1**, below WCAG AA for normal text. It is deliberately excluded from text usage.

### Contrast (computed at render on `/design-system`)

| Pair | Ratio | AA normal text |
| --- | --- | --- |
| Ink on canvas | 16.53:1 | Pass |
| Ink on surface | 17.74:1 | Pass |
| Secondary on canvas | 4.64:1 | Pass |
| Secondary on surface | 4.98:1 | Pass |
| Accent on surface | 6.25:1 | Pass |
| Accent on canvas | 5.83:1 | Pass |
| Accent hover on surface | 7.90:1 | Pass |
| On-dark on tech | 14.39:1 | Pass |
| On-dark-muted on tech | 7.36:1 | Pass |
| Accent-on-dark on tech | 6.99:1 | Pass |
| Secondary on muted | 4.41:1 | **Fail — not used for text** |
| Accent on muted | 5.53:1 | Pass |
| Data OK on OK bg | 4.86:1 | Pass |
| Data warning on warning bg | 5.21:1 | Pass |
| Data bad on bad bg | 5.70:1 | Pass |

---

## 3. Typography

Two families, both self-hosted at build time through `next/font/google`:

- **Geist Sans** (`--font-sans`) — display, headings and body copy.
- **Geist Mono** (`--font-mono`, tabular numerals) — eyebrows, indices, captions, tags, metadata and data.

| Role | Size | Line height | Tracking | Weight |
| --- | --- | --- | --- | --- |
| Display | `clamp(3.15rem, 7vw, 6.25rem)` | `0.96` | `-0.045em` | 600 |
| Heading 2 | `clamp(2.05rem, 3.9vw, 3.4rem)` | `1.03` | `-0.035em` | 600 |
| Heading 3 | `clamp(1.25rem, 1.7vw, 1.6rem)` | `1.16` | `-0.02em` | 600 |
| Lead | `clamp(1.05rem, 1.35vw, 1.25rem)` | `1.6` | `0` | 400 |
| Body | `1rem` | `1.68` | `0` | 400 |
| Eyebrow | `0.6875rem` | `1.4` | `0.14em` | 500 |
| Data / captions | `0.55rem – 0.8rem` | `1.5 – 1.7` | `0.04em – 0.13em` | 400 |

Headings use `text-wrap: balance` and leads use `text-wrap: pretty`. Measure caps expressed in `ch` sit on the heading or paragraph itself so the unit resolves against that element's font size; the shared `SectionHeader` follows the same rule.

Page-level titles set their own optical sizes on the heading itself (hero `clamp(3.3rem, 8vw, 7rem)`, page header `clamp(2.75rem, 6.4vw, 5.75rem)`, CTA `clamp(2.2rem, 5vw, 4.25rem)`).

---

## 4. Spacing, layout and shape

- **Max content width:** `1280px` (`.container`).
- **Page gutter:** `clamp(1.25rem, 4vw, 3rem)`.
- **Header height:** `72px`, sticky with a hairline bottom border.
- **Spacing scale:** `4, 8, 12, 16, 24, 32, 48, 72, 96, 128px` (`--space-2xs` … `--space-5xl`).
- **Radii:** `3px` tags, `6px` buttons/inputs, `10px` inner panels, `14px` cards and dark panels.
- **Elevation:** hairline border by default; `--shadow-sm` for interactive cards; `--shadow-md` only for the hero portfolio index.
- **Grid texture:** faint CSS linear-gradient grid lines appear only inside technical panels (eco map, CTA) and behind page headers, with a mask so they fade.

### CSS architecture

- Global tokens, resets, typography roles and layout utilities live in `src/app/globals.css`.
- Component and route styles are CSS Modules beside their `.tsx` files.
- Global utility classes (`.container`, `.section`, `.eyebrow`, `.display`, `.h2`, `.lead`, …) are wrapped in `:where(...)` so they carry zero specificity. Module classes therefore always win when both are applied, regardless of stylesheet order; composite utilities such as `.eyebrowStrong` still override `.eyebrow` by source order.
- No CSS framework and no animation library beyond [Lenis](https://lenis.darkroom.engineering/) for wheel smooth scrolling. Interaction, reveal motion and header transitions are plain CSS + small client components.

---

## 5. Motion

| Token | Value | Used for |
| --- | --- | --- |
| `--duration-fast` | `160ms` | Hover, focus, press and colour changes. |
| `--duration-base` | `260ms` | Ecosystem node and edge transitions. |
| `--duration-slow` | `560ms` | Scroll reveals (IntersectionObserver). |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, icon nudges, lifts and reveals. |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Colour and border state changes. |

- Buttons and chips compress slightly on press (`scale(0.97)`), cards lift 2px on hover, ecosystem nodes lift and press, inline arrows nudge 2–3px, and footer links shift colour and rule on hover.
- The only scroll-triggered motion on page content is a short opacity + 12px translate on wrapped blocks via `components/ui/reveal.tsx`. Content is fully visible without JavaScript; the observer is progressive enhancement.
- **Lenis smooth scrolling.** `src/components/site/smooth-scroll.tsx` wraps the app in a client provider that creates Lenis with `autoRaf: true`, `lerp: 0.09`, `smoothWheel: true`, `syncTouch: false`, `allowNestedScroll: true` and `stopInertiaOnNavigate: true`. Only wheel inertia is smoothed; touch scrolling stays native. `lerp: 0.09` settles slightly faster than Lenis's default. On every App Router pathname change the provider calls `lenis.resize()` and `lenis.reset()` so navigation lands at the top of the new page; there is no scroll-jacking, pinning or parallax.
- **In-page anchors.** Same-page hash links are intercepted by the provider: it calls `lenis.scrollTo(target, { duration: 0.85, easing: easeOutQuart })`, pushes the hash URL and, on completion, focuses the target with `focus({ preventScroll: true })` (adding a temporary `tabindex="-1"` where needed). Lenis honors `scroll-padding-top: calc(var(--header-h) + 1.5rem)` (96px at the 72px header), so `/products` layer anchors clear the sticky header. The global `.skipLink` is explicitly excluded so it keeps native instant focus for keyboard users. With reduced motion — or no JavaScript — the same `scroll-padding-top` gives native jumps the same offset, and there is deliberately no global `scroll-behavior: smooth` to fight route resets.
- **Header scroll state.** A rAF-batched scroll listener toggles the `.scrolled` state (translucent `rgba(247, 247, 244, 0.88)` background, hairline border, `backdrop-filter: saturate(1.4) blur(14px)`) and drives a 2px accent progress hairline (`transform: scaleX(progress)`, hidden at the top). Background, border and blur live on `.header::before`, not on `.header`, so `backdrop-filter` never creates a containing block that would collapse the fixed full-screen mobile panel when the header is scrolled.
- **Mobile menu.** Opening calls `lenis.stop()`, locks `body { overflow: hidden }` and marks the panel `data-lenis-prevent` (as does the contact textarea), so background wheel/touch scrolling is blocked without reflowing the page. Escape calls `focus({ preventScroll: true })` while the body is locked so Chromium does not scroll the page back to the sticky header. Closing resumes Lenis. The minimal Lenis support styles in `globals.css` intentionally omit `.lenis-stopped { overflow: clip }` for the same scroll-preservation reason.
- Under `prefers-reduced-motion: reduce`, every animation and transition collapses to `0.01ms`, `scroll-behavior` becomes `auto`, Lenis never initialises (no root `.lenis` class or global), and the reveal script skips wrapping nodes altogether (verified by QA: `revealNodes=0`).
- No autoplaying marquees, looping motion or animated counters.

---

## 6. Component inventory

### Site chrome

| Component | File | Notes |
| --- | --- | --- |
| Header | `src/components/site/header.tsx` | Sticky 72px bar. Primary nav order: Products (dropdown), Solutions, Ecosystem, Company, then the "Talk to us" CTA. Dropdown is anchored below the header (`top: calc(100% + 28px)`), uses `aria-expanded` and returns focus on Escape. Active items reserve a dot on every link so the state fades in without layout shift. On scroll the bar gains a translucent blurred surface on `::before` and a 2px hairline scroll-progress bar. Mobile full-screen dialog (`role="dialog"`, `aria-modal`, focus moves to the panel container, focus containment, body scroll lock, Lenis pause, Escape/link navigation closes). |
| Smooth scroll provider | `src/components/site/smooth-scroll.tsx` | Client provider in the root layout. Creates/destroys Lenis based on `prefers-reduced-motion`, resets on pathname changes, intercepts same-page hash links for eased scrolling + hash/focus updates, and exposes `useSmoothScroll()` for controls that need to pause/resume scrolling. |
| Logo | `src/components/site/logo.tsx` | Dot-matrix mark + wordmark; links home. |
| Footer | `src/components/site/footer.tsx` | Brand blurb, Products / Company / Contact link columns, CIN and map link, watermark wordmark. The bottom line carries the concept disclaimer with inline Concept notes (`/concept`), Design system (`/design-system`) and Privacy links. |

### Primitives (`src/components/ui/`)

| Component | Notes |
| --- | --- |
| `Button` | Link or button; variants `primary`, `secondary`, `ghost`, `inverse` (on dark), `outlineInverse`; sizes; optional trailing arrow. Minimum 44px hit area; 1px hover lift and press compression. |
| `SectionHeader` | Index + eyebrow, H2, lead, optional action; `stack` or `split` alignment. |
| `PageHeader` | Shared inner-page hero: a single eyebrow with an accent rule, H1, lead, actions and optional summary aside card, all inside `.container`. From 960px up the aside is top-aligned with the eyebrow (both at `Δ0px`); below that it stacks under the copy. Actions go full-width below 520px. |
| `CtaPanel` | Dark navy closing panel with grid texture, inverse buttons and stacked actions at ≤520px. No footnote line — the panels end on the call to action. |
| `ProductCard` | Product icon mark, status badge, category, name, description and "Explore" link. |
| `StatusBadge` | `Available` (indigo dot) or `In development` (hollow dot), text always present. |
| `Reveal` | IntersectionObserver wrapper with reduced-motion opt-out. |
| `JsonLd` | Renders structured data (Organization on the homepage, Product/Breadcrumb on product pages where applicable). |
| `icons.tsx`, `product-mark.tsx` | Inline SVG icon set and per-product abstract marks; no raster UI icons. |

### Homepage sections (`src/components/home/`)

In page order: `hero` → `ecosystem-explorer` (wraps the interactive map) → `portfolio` → `approach` → `industries-section` → `services-section` → `company-section` → `CtaPanel` → footer. Shared `industry-list` and `services-grid` are also used on `/solutions`.

### Interactive ecosystem (`src/components/ecosystem/`)

- `ecosystem-map.tsx` — six nodes in four layers (Email: InboxValid → InboxReady → MailTitan; Voice: ClearBol; Data: Tasvam; Finance: Fincapo). Each node is a real `<button aria-pressed>`. Selecting one highlights its illustrative edges, dims unrelated nodes, updates the contextual panel (description, relationship note, related products) and announces status. Escape, Enter/Space and a toggle-click clear or change selection. No canvas, WebGL or Three.js.
- Edges are labelled as illustrative relationships in the panel bar ("Illustrative relationships"), the "How to read this map" footnote and on `/ecosystem` ("Illustrative connections").
- Plain-list fallback: the "View products as a plain list" disclosure exposes all six products as standard links.
- Mobile: nodes render as a vertical stack inside the dark panel; no horizontal overflow at 360px and above.
- `ecosystem-explorer.tsx` wraps the map in the homepage section with the "How to read this map" footnote.

### Product storytelling (`src/components/products/`)

- `interface-preview.tsx` — illustrative UI samples per product (e.g. InboxValid list verification table, ClearBol call workspace, Fincapo portfolio view). Every preview carries an **Illustrative** tag in its chrome bar, a **Sample data** pill inside the body and a **Sample data only.** / **Sample conversation only.** caption below; all sample rows use `example.*` / `.invalid` / `.test` data.
- `workflow-diagram.tsx` — numbered step list presenting how capabilities fit together, labelled **Workflow illustration** with an **Illustrative** tag and no footnote paragraph.

### Contact (`src/components/contact/contact-form.tsx`)

- Accessible form with inline validation, `aria-invalid`, `aria-describedby`, an error summary alert, and focus management to the first invalid field.
- Flow: **Prepare message** → server validates and returns a composed plain-text email → review panel with **Open in email app** (`mailto:`), **Copy message** and **Edit message**.
- The page states plainly that nothing is sent, stored or logged by the site. There is no fake success state and no third-party form service.
- Honeypot field, 24 KB body cap, zod validation on both client and server, in-memory rate limit (6 requests / 10 minutes / IP) with `Retry-After`.

---

## 7. Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`), one `h1` per page, skip link as the first tab stop.
- Visible 2px focus ring (`--focus` on light, `--focus-dark` on dark) with 3px offset; QA checks computed outline width and colour.
- Every interactive control is a native `button`/`a` and has a minimum 44px hit area.
- Status is never conveyed by colour alone: badges combine dot shape, tint and text.
- The ecosystem map exposes selection state via `aria-pressed`, has keyboard support and a plain-list equivalent.
- Mobile navigation opens as a modal dialog, moves focus to the panel container (`tabIndex={-1}`), traps Tab within the panel, closes on Escape and restores focus to the toggle with `focus({ preventScroll: true })` so the scroll position is preserved; closing or navigating resumes Lenis.
- Page-level anchor targets clear the 72px sticky header via `scroll-padding-top` (96px total) both for Lenis-eased jumps and native reduced-motion jumps; focus moves to the target section after the glide. Client-side navigation resets to the top of the new page.
- Reduced-motion support described in §5: Lenis is never created, scroll reveals are not wrapped and transitions collapse.
- Form errors are announced, associated with their inputs and focus moves to the first invalid field.

---

## 8. Honesty rules for content and imagery

- No invented customers, logos, testimonials, revenue, metrics, certifications, security guarantees, verified integrations or roadmap dates.
- Statuses reflect public product sites at the time the concept was built (December 2026): InboxValid and Fincapo are **Available**; InboxReady, MailTitan, ClearBol and Tasvam are **In development**.
- Product detail pages reuse one template (`/products/[slug]`) driven by `src/lib/products.ts`. Copy is an independent summary of publicly described capabilities; capability sections point readers to the official product site.
- Product interface previews and workflow diagrams are explicitly labelled **Illustrative** with **Sample** data captions; they are not screenshots and do not claim live features.
- Ecosystem links are labelled as illustrative relationships, not confirmed integrations, partnerships or data flows.
- Outbound links: `inboxvalid.com` and `fincapo.com` for live products; `tvaram.com`, official Google Forms (careers) and the published Google Maps pin for company facts. No `#` placeholders.

---

## 9. Limitations and known constraints

- **Not deployed.** The site origin resolves from `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → the placeholder `https://tvaram-redesign.vercel.app` (bare hostnames get `https://`, values are normalized to their origin). Set `NEXT_PUBLIC_SITE_URL` to the final custom domain before publishing; canonical URLs, Open Graph, robots and sitemap all follow it. Vercel previews therefore point at the production domain unless overridden per environment.
- **No backend persistence.** The contact endpoint composes a message only. The rate limiter is in-memory and resets on restart; a production deployment would need shared storage or an edge rate limiter.
- **Unknown product slugs.** `src/proxy.ts` rewrites unknown `/products/<slug>` requests to `/_not-found`, which returns HTTP `404` with the branded `noindex` page while preserving the URL. This replaces the earlier HTTP 200 limitation caused by `cacheComponents` not supporting `dynamicParams = false`. Unknown top-level paths and `/api/unknown` also return 404.
- **Typography tokens** are documented as a scale; a few page-level headings intentionally set contextual sizes described in §3.
- **Motion** is intentionally restrained: Lenis smooths wheel scrolling only (`syncTouch: false`), never initialises under reduced motion, and there are no page-transition or scroll-jacking effects. In-page anchors glide via Lenis or jump natively with the same `scroll-padding-top`; route changes reset cleanly to the top.
- **Security headers and CSP.** `next.config.ts` applies `nosniff`, `X-Frame-Options: DENY`, strict referrer policy, a permissions policy, HSTS and (production only) a CSP to every route; `x-powered-by` is off. The CSP relies on `'unsafe-inline'` for Next.js's inline bootstrap and style attributes because no nonce infrastructure is configured; all other directives are limited to `'self'`. HSTS is sent on all responses and ignored by browsers over plain HTTP.
- This is a concept, not a security audit or a guarantee of compliance beyond the contrast and keyboard checks listed here.

---

## 10. How to verify

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run start        # http://localhost:3000 (use -p 3100 to match the QA default)
npm run qa           # requires the production server on QA_BASE_URL (default http://localhost:3100)
npm run qa:api       # contact API smoke test (Windows PowerShell + curl.exe)
```

On Windows PowerShell use `npm.cmd` / `npx.cmd`. `npm run qa` drives local Microsoft Edge through `puppeteer-core` and writes screenshots plus `report.json` to `qa-artifacts/` (gitignored); the current suite passes **54/54** checks and `npm run qa:api` passes **7/7**. Raster icons can be regenerated from `src/app/icon.svg` with `node scripts/generate-icons.mjs`. See `README.md` for the latest QA results, deployment-readiness audit and environment-variable order.
