import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { ArrowUpRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { createMetadata } from "@/lib/seo";
import tokens from "../../../design/tokens.json";
import styles from "./concept.module.css";

export const metadata: Metadata = createMetadata({
  title: "Redesign notes",
  description:
    "Redesign notes for this independent tvaram.com concept: what the audit of the public homepage found, how Daylight Grid 2.0 responds, and what the project deliberately leaves out.",
  path: "/concept",
});

const projectFacts = [
  { label: "Subject", value: "tvaram.com" },
  { label: "Nature", value: "Independent concept" },
  { label: "Commissioned", value: "No — self-directed" },
  { label: "Recorded", value: "December 2026" },
  { label: "Author", value: "Sunil Kumar J" },
  { label: "Stack", value: "Next.js 16 · React 19 · TypeScript" },
];

const briefItems = [
  {
    index: "01",
    title: "Clarify the portfolio",
    text: "Make it obvious what Tvaram builds: six products across email infrastructure, voice AI, data intelligence and financial technology, each with a page of its own.",
  },
  {
    index: "02",
    title: "Show how the pieces relate",
    text: "Turn six independent cards into one conceptual model — with every connection labelled as a concept, never as a published architecture.",
  },
  {
    index: "03",
    title: "Make trust visible",
    text: "State availability as observed, replace broken links, and explain in plain language what the site does with a visitor’s data — which is nothing.",
  },
];

const groundRules = [
  "Independent: not commissioned, endorsed or reviewed by Tvaram Private Limited.",
  "Evidence-led: availability reflects the public product sites observed in December 2026.",
  "No invented proof: no customers, testimonials, metrics, certifications, pricing or SLAs appear anywhere.",
  "Working links only: internal routes resolve and product links point to live, canonical domains.",
];

const auditRows = [
  {
    area: "Structure",
    observed:
      "One long HTML page — roughly 84 KB with inline styles and scripts — carrying about 1,450 words.",
    why: "Every audience, whether buyer, candidate or partner, had to scan the same scroll.",
    response:
      "A multi-page App Router site: a homepage narrative, dedicated product pages and focused routes for solutions, company, careers, contact and privacy.",
  },
  {
    area: "Availability",
    observed:
      "All six products were tagged “Launching Soon”, even though InboxValid and Fincapo already had standalone websites.",
    why: "Uniform status hid the live products and made the whole portfolio look further away than it was.",
    response:
      "InboxValid and Fincapo are marked Available and linked to their live sites. The other four are marked In development, as observed at audit time.",
  },
  {
    area: "Typography",
    observed:
      "Four font families loaded from Google Fonts, mixing a serif display face with several sans faces.",
    why: "Extra network requests and mixed voices made the page feel assembled rather than designed.",
    response:
      "Two families — Geist Sans and Geist Mono — self-hosted at build time, with a documented scale and clear roles.",
  },
  {
    area: "Colour",
    observed:
      "Six accent colours, one per product card, sitting beside the default blue buttons.",
    why: "Nothing signalled where to act; colour carried decoration instead of meaning.",
    response:
      "One indigo accent for action, focus and state. Navy is reserved for technical surfaces; product identity comes from marks and labels, not rainbow fills.",
  },
  {
    area: "Product story",
    observed:
      "The email trio appeared as three small cards, while voice, data and finance became full-width cards with different internal layouts and tinted “where it fits” boxes.",
    why: "The layout implied a hierarchy the copy did not explain, and relationships lived in fine print.",
    response:
      "One consistent product-card system, an ecosystem map with labelled conceptual connections, and a plain list as an equivalent alternative.",
  },
  {
    area: "Privacy",
    observed:
      "The footer’s privacy link pointed to “#”, and /privacy.html returned a 404.",
    why: "A broken legal link is a trust problem on any site, and a sharper one for a technology company.",
    response:
      "A working privacy page that describes this concept’s actual behaviour: no analytics, no cookies, no storage of enquiries.",
  },
  {
    area: "Sharing",
    observed:
      "The social preview image, og.png, returned a 404, so shared links had no preview; favicon and metadata were minimal.",
    why: "First impressions happen in a chat window before they happen on the page.",
    response:
      "Page-level metadata, canonical URLs, a generated Open Graph image, an SVG favicon, a sitemap and robots directives.",
  },
  {
    area: "Weight & motion",
    observed:
      "The logo shipped as a 2 MB PNG (logo1.png) beside a looping domain marquee.",
    why: "Slow first paint, and moving text that a visitor could not pause or switch off.",
    response:
      "SVG brand marks, no oversized raster hero assets and no auto-playing motion. Transitions are brief and disabled under prefers-reduced-motion.",
  },
  {
    area: "Links",
    observed:
      "The domain strip linked inboxvalid.ai, which redirected to inboxvalid.com, and several destinations were not obvious.",
    why: "Every redirected or dead link is a small leak in credibility.",
    response:
      "Links point to the current canonical destinations, such as inboxvalid.com and fincapo.com, checked in December 2026.",
  },
];

const coreTokenNames = [
  "canvas",
  "surface",
  "border",
  "ink",
  "text-secondary",
  "accent",
  "tech",
];

const coreTokens = coreTokenNames.flatMap((name) => {
  const token = tokens.colors.find((colour) => colour.token === name);
  return token ? [token] : [];
});

const directionItems = [
  {
    index: "01",
    title: "Paper before decoration",
    text: "A warm off-white canvas, white surfaces and hairline rules replace tinted panels and shadow. The page is structured by alignment and line, not by effects.",
  },
  {
    index: "02",
    title: "One accent, with a job",
    text: "Indigo marks the primary action, the active state, index numbers and focus. It never fills a large surface or competes with the reading.",
  },
  {
    index: "03",
    title: "Dark only for the technical",
    text: "Deep navy appears where the content is infrastructure — the ecosystem map on the homepage and the closing call to action — so those moments read as a change of register.",
  },
  {
    index: "04",
    title: "Every layout earns its shape",
    text: "Editorial splits, indexed rows, hairline grids and sticky rails vary with the content, so no single card template is repeated down the page.",
  },
];

const inScope = [
  "Homepage, ecosystem map and portfolio index",
  "Six product pages built from one reusable template",
  "Solutions, company, careers, contact, privacy and these notes",
  "A documented design system with tokens and computed contrast",
  "Keyboard, screen-reader and reduced-motion support",
];

const outOfScope = [
  {
    lead: "Official status.",
    text: "This is not tvaram.com and has no affiliation with Tvaram Private Limited.",
  },
  {
    lead: "Invented proof.",
    text: "No customers, testimonials, revenue, metrics, certifications, pricing, SLAs or security guarantees are claimed.",
  },
  {
    lead: "Real product architecture.",
    text: "The ecosystem map is a conceptual model drawn from public product descriptions, not a published integration map.",
  },
  {
    lead: "Live messaging.",
    text: "The contact form composes an email for your own mail app. Nothing is sent, stored or logged by this site.",
  },
  {
    lead: "Product screenshots.",
    text: "Interface previews on product pages are labelled as illustrative samples, not captures of shipping software.",
  },
];

export default function ConceptPage() {
  return (
    <>
      <PageHeader
        eyebrow="Redesign notes · Independent project"
        title={
          <>
            A clearer front door for a{" "}
            <span className={styles.titleMuted}>six-product portfolio.</span>
          </>
        }
        description="This site is an independent redesign concept for tvaram.com — a self-directed study of how Tvaram’s portfolio could be presented with more clarity, structure and honesty. It is not affiliated with, commissioned by or endorsed by Tvaram Private Limited."
        actions={
          <>
            <Button href="/" withArrow>
              Open the homepage
            </Button>
            <Button href="/design-system" variant="secondary">
              Inspect the design system
            </Button>
          </>
        }
        aside={
          <div className={styles.glance}>
            <p className={styles.glanceEyebrow}>Project sheet</p>
            <dl className={styles.glanceList}>
              {projectFacts.map((fact) => (
                <div key={fact.label} className={styles.glanceRow}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.glanceNote}>
              Observations describe tvaram.com as it appeared when the audit was
              recorded. Details may have changed since.
            </p>
          </div>
        }
      />

      {/* ---------- 01 Context ---------- */}
      <section
        className={`section ${styles.context}`}
        aria-labelledby="concept-context-heading"
      >
        <div className="container">
          <SectionHeader
            index="01"
            eyebrow="Why this exists"
            headingId="concept-context-heading"
            align="split"
            title="Six products, one portfolio. The old page carried both in a single scroll."
            description="Tvaram’s public homepage introduced a broad portfolio — email infrastructure, voice AI, data intelligence and financial technology — in one long page that also carried the company story, careers and contact. This concept keeps the facts and reorganises them into pages that each do one job."
          />

          <div className={styles.contextGrid}>
            <ol className={styles.briefList}>
              {briefItems.map((item) => (
                <li key={item.index} className={styles.briefItem}>
                  <span className={styles.briefIndex} aria-hidden="true">
                    {item.index}
                  </span>
                  <div className={styles.briefBody}>
                    <h3 className={styles.briefTitle}>{item.title}</h3>
                    <p className={styles.briefText}>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <aside className={styles.rules} aria-labelledby="concept-rules-title">
              <p className={styles.rulesEyebrow}>Ground rules</p>
              <h3 id="concept-rules-title" className={styles.rulesTitle}>
                What this concept holds itself to
              </h3>
              <ul className={styles.rulesList}>
                {groundRules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------- 02 Audit ---------- */}
      <section
        className={`section ${styles.audit}`}
        aria-labelledby="concept-audit-heading"
      >
        <div className="container">
          <SectionHeader
            index="02"
            eyebrow="What the audit found"
            headingId="concept-audit-heading"
            align="split"
            title="A polished surface with structural gaps underneath."
            description="A read-only review of the public homepage, its assets and its links, recorded in December 2026. Each finding is paired with the response in this concept."
          />

          <div className={styles.auditWrap}>
            <table className={styles.auditTable}>
              <caption className="srOnly">
                Observations of tvaram.com recorded in December 2026 and the
                response in this redesign concept
              </caption>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Observed on tvaram.com</th>
                  <th scope="col">Why it matters</th>
                  <th scope="col">Response in this concept</th>
                </tr>
              </thead>
              <tbody>
                {auditRows.map((row) => (
                  <tr key={row.area}>
                    <th scope="row" className={styles.auditArea}>
                      {row.area}
                    </th>
                    <td className={styles.auditObserved} data-label="Observed">
                      {row.observed}
                    </td>
                    <td className={styles.auditWhy} data-label="Why it matters">
                      {row.why}
                    </td>
                    <td
                      className={styles.auditResponse}
                      data-label="Response in this concept"
                    >
                      {row.response}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={styles.auditNote}>
            Audit basis: the public homepage and its linked assets as fetched in
            December 2026. These are point-in-time design observations, not a
            security assessment, and details may have changed since.
          </p>
        </div>
      </section>

      {/* ---------- 03 Before & after ---------- */}
      <section
        className={`section ${styles.compareSection}`}
        aria-labelledby="concept-compare-heading"
      >
        <div className="container">
          <SectionHeader
            index="03"
            eyebrow="Before & after"
            headingId="concept-compare-heading"
            align="split"
            title="Same company. A different front door."
            description="The old homepage and this concept’s homepage at 1440px. The opening viewport is where a first-time visitor decides whether the portfolio is worth understanding."
          />

          <div className={styles.compareGrid}>
            <figure className={styles.shot}>
              <figcaption className={styles.shotHead}>
                <span className={styles.shotLabel}>
                  Before — tvaram.com, December 2026
                </span>
                <span className={styles.shotTag}>Observed</span>
              </figcaption>
              <div className={styles.shotFrame}>
                <Image
                  src="/concept/old-site-desktop.png"
                  alt="Top of the original tvaram.com homepage: a serif headline reading Enterprise Platforms Built for Growth, a short paragraph, two buttons and the start of a scrolling domain strip."
                  fill
                  unoptimized
                  sizes="(min-width: 900px) 600px, 100vw"
                  className={styles.shotImage}
                />
              </div>
              <div className={styles.shotFoot}>
                <p className={styles.shotCaption}>
                  A serif hero, four font families and a looping domain strip
                  above a portfolio of mixed card layouts. Shown cropped to the
                  opening viewport.
                </p>
                <a
                  href="/concept/old-site-desktop.png"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.shotLink}
                >
                  View the full-page capture
                  <ArrowUpRight size={13} />
                  <span className="srOnly"> (opens in a new tab)</span>
                </a>
              </div>
            </figure>

            <figure className={styles.shot}>
              <figcaption className={styles.shotHead}>
                <span className={styles.shotLabel}>
                  After — this concept’s homepage
                </span>
                <span className={`${styles.shotTag} ${styles.shotTagConcept}`}>
                  Concept
                </span>
              </figcaption>
              <div className={styles.shotFrame}>
                <Image
                  src="/concept/new-site-desktop.png"
                  alt="Top of this concept’s homepage at 1440px: the headline Technology that connects the dots. From intelligence to action., a short introduction, two actions and a portfolio index card."
                  fill
                  unoptimized
                  sizes="(min-width: 900px) 600px, 100vw"
                  className={styles.shotImage}
                />
              </div>
              <div className={styles.shotFoot}>
                <p className={styles.shotCaption}>
                  Geist Sans and Mono on a warm paper canvas, one indigo accent
                  and a clear route into the portfolio. Captured at 1440 × 900.
                </p>
                <Link href="/" className={styles.shotLink}>
                  Open the live homepage
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </figure>
          </div>

          <p className={styles.compareNote}>
            Both images are unretouched browser captures at 1440px wide. The
            before image is a full-page capture cropped here to its opening
            viewport.
          </p>
        </div>
      </section>

      {/* ---------- 04 Direction ---------- */}
      <section
        className={`section ${styles.direction}`}
        aria-labelledby="concept-direction-heading"
      >
        <div className="container">
          <SectionHeader
            index="04"
            eyebrow="The response: Daylight Grid 2.0"
            headingId="concept-direction-heading"
            align="split"
            title="Editorial clarity with engineered structure."
            description="Daylight Grid 2.0 is the design direction behind the rebuild: a warm paper canvas, a single ink, one indigo accent and deep navy held back for technical surfaces. Hairline rules, mono metadata and varied editorial layouts do the structuring that gradients and glass usually pretend to do."
          />

          <ul className={styles.tokenGrid} aria-label="Core colour tokens">
            {coreTokens.map((token) => (
              <li key={token.token} className={styles.token}>
                <span
                  className={styles.tokenChip}
                  style={{ background: token.value }}
                  aria-hidden="true"
                />
                <span className={styles.tokenMeta}>
                  <span className={styles.tokenName}>{token.name}</span>
                  <span className={styles.tokenHex}>{token.value}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className={styles.directionGrid}>
            {directionItems.map((item) => (
              <article key={item.index} className={styles.directionCard}>
                <span className={styles.directionIndex} aria-hidden="true">
                  {item.index}
                </span>
                <h3 className={styles.directionTitle}>{item.title}</h3>
                <p className={styles.directionText}>{item.text}</p>
              </article>
            ))}
          </div>

          <div className={styles.directionFoot}>
            <p className={styles.directionNote}>
              Every colour pair used for text in this concept is checked against
              WCAG 2.2 contrast thresholds and listed, with its computed ratio,
              on the design system page.
            </p>
            <Button href="/design-system" variant="secondary" withArrow>
              Open the design system
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- 05 Scope ---------- */}
      <section
        className={`section ${styles.scope}`}
        aria-labelledby="concept-scope-heading"
      >
        <div className="container">
          <SectionHeader
            index="05"
            eyebrow="Scope & limitations"
            headingId="concept-scope-heading"
            align="split"
            title="What this concept is — and what it deliberately is not."
            description="This is a self-directed portfolio project, not a commissioned redesign. The boundaries below are part of the work: they keep the concept useful without asking anyone to mistake it for Tvaram’s official site."
          />

          <div className={styles.scopeGrid}>
            <div className={styles.scopeCard}>
              <p className={styles.scopeEyebrow}>In scope</p>
              <h3 className={styles.scopeTitle}>What was designed and built</h3>
              <ul className={styles.scopeList}>
                {inScope.map((item) => (
                  <li key={item} className={styles.scopeInItem}>
                    <span className={styles.scopeInMark} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${styles.scopeCard} ${styles.scopeCardOut}`}>
              <p className={styles.scopeEyebrow}>Out of scope</p>
              <h3 className={styles.scopeTitle}>What this concept refuses to fake</h3>
              <ul className={styles.scopeOutList}>
                {outOfScope.map((item) => (
                  <li key={item.lead} className={styles.scopeOutItem}>
                    <strong>{item.lead}</strong> {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.credits}>
            <div className={styles.creditItem}>
              <span className={styles.creditLabel}>
                Concept, research, design &amp; build
              </span>
              <span className={styles.creditValue}>Sunil Kumar J</span>
            </div>
            <div className={styles.creditItem}>
              <span className={styles.creditLabel}>Basis</span>
              <span className={styles.creditValue}>
                Public information from tvaram.com and its linked product sites,
                December 2026
              </span>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel
        eyebrow="Explore the concept"
        title="Start with the homepage, or look under the hood."
        description="The homepage shows how the portfolio reads as one story. The design system documents the tokens, components and accessibility rules behind it."
        primary={{ label: "Open the homepage", href: "/" }}
        secondary={{ label: "Inspect the design system", href: "/design-system" }}
      />
    </>
  );
}
