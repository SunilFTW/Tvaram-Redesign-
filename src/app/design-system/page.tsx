import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { PageHeader } from "@/components/ui/page-header";
import { ProductMark } from "@/components/ui/product-mark";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { products } from "@/lib/products";
import { createMetadata } from "@/lib/seo";
import tokens from "../../../design/tokens.json";
import styles from "./design-system.module.css";

export const metadata: Metadata = createMetadata({
  title: "Design system",
  description:
    "Daylight Grid 2.0 — the design tokens, typography, components, principles and accessibility rules behind this independent Tvaram redesign concept.",
  path: "/design-system",
});

/* ---------- colour helpers (server-rendered, no dependencies) ---------- */

function luminance(hex: string): number {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((start) => {
    const channel = parseInt(value.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(a: string, b: string): number {
  const [lighter, darker] = [luminance(a), luminance(b)].sort(
    (x, y) => y - x,
  );
  return (lighter + 0.05) / (darker + 0.05);
}

const hexByToken = Object.fromEntries(
  tokens.colors.map((color) => [color.token, color.value]),
) as Record<string, string>;

const contrastPairs = [
  { fg: "ink", bg: "canvas", label: "Ink on canvas" },
  { fg: "ink", bg: "surface", label: "Ink on surface" },
  { fg: "text-secondary", bg: "canvas", label: "Secondary on canvas" },
  { fg: "text-secondary", bg: "surface", label: "Secondary on surface" },
  { fg: "accent", bg: "canvas", label: "Accent on canvas" },
  { fg: "accent", bg: "surface", label: "Accent on surface" },
  { fg: "on-dark", bg: "tech", label: "On-dark on tech" },
  { fg: "on-dark-muted", bg: "tech", label: "Muted on tech" },
  { fg: "accent-on-dark", bg: "tech", label: "Accent-on-dark on tech" },
  { fg: "data-ok", bg: "data-ok-bg", label: "Data OK on its tint" },
  { fg: "data-warn", bg: "data-warn-bg", label: "Data warning on its tint" },
  { fg: "data-bad", bg: "data-bad-bg", label: "Data bad on its tint" },
].map((pair) => {
  const ratio = contrastRatio(hexByToken[pair.fg], hexByToken[pair.bg]);
  return {
    ...pair,
    ratio,
    fgHex: hexByToken[pair.fg],
    bgHex: hexByToken[pair.bg],
    grade: ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "AA large",
  };
});

const colorGroups = Array.from(new Set(tokens.colors.map((color) => color.group)));

const typeSpecimens = [
  {
    name: "Display",
    values: "clamp(3.15rem, 7vw, 6.25rem) · 600 · 0.96 · -0.045em",
    sample: "Technology that connects the dots.",
    className: "display",
    specimenClass: "specDisplay",
  },
  {
    name: "Heading 2",
    values: "clamp(2.05rem, 3.9vw, 3.4rem) · 600 · 1.03 · -0.035em",
    sample: "Four layers, six products, one direction.",
    className: "h2",
    specimenClass: "specH2",
  },
  {
    name: "Heading 3",
    values: "clamp(1.25rem, 1.7vw, 1.6rem) · 600 · 1.16 · -0.02em",
    sample: "Prepare the domain before the first send.",
    className: "h3",
    specimenClass: "specH3",
  },
  {
    name: "Lead",
    values: "clamp(1.05rem, 1.35vw, 1.25rem) · 400 · 1.6",
    sample:
      "A connected portfolio of communication, data intelligence and financial technology for businesses that operate at scale.",
    className: "lead",
    specimenClass: "specLead",
  },
  {
    name: "Body",
    values: "1rem · 400 · 1.68 · secondary ink",
    sample:
      "Each product in the Tvaram portfolio addresses a specific operational problem. Supporting paragraphs stay narrow, calm and readable at every width.",
    className: "body",
    specimenClass: "specBody",
  },
  {
    name: "Eyebrow",
    values: "0.6875rem · Geist Mono · 500 · 0.14em · uppercase",
    sample: "Email infrastructure · Voice AI · Data · Finance",
    className: "eyebrow",
    specimenClass: "specEyebrow",
  },
  {
    name: "Data & captions",
    values: "0.55rem – 0.8rem · Geist Mono · tabular numerals",
    sample: "06 products · 04 layers · 08 illustrative connections",
    className: "mono",
    specimenClass: "specMono",
  },
];

const componentCount = 25;
const iconCount = 7;

export default function DesignSystemPage() {
  return (
    <>
      <PageHeader
        eyebrow="Daylight Grid 2.0"
        title={
          <>
            The system behind{" "}
            <span className={styles.titleMuted}>the screen.</span>
          </>
        }
        description="Design tokens, typography, components, principles and accessibility rules used across this Tvaram redesign concept — gathered on one page so the system can be inspected, not just admired."
        actions={
          <>
            <Button href="/concept" withArrow>
              Read the case study
            </Button>
            <Button href="/design-tokens.json" external variant="secondary">
              Tokens JSON
            </Button>
          </>
        }
        aside={
          <div className={styles.glance}>
            <p className={styles.glanceEyebrow}>System at a glance</p>
            <dl className={styles.glanceList}>
              <div className={styles.glanceRow}>
                <dt>Name</dt>
                <dd>Daylight Grid 2.0</dd>
              </div>
              <div className={styles.glanceRow}>
                <dt>Colour tokens</dt>
                <dd>{tokens.colors.length}</dd>
              </div>
              <div className={styles.glanceRow}>
                <dt>Typefaces</dt>
                <dd>Geist Sans · Geist Mono</dd>
              </div>
              <div className={styles.glanceRow}>
                <dt>Components</dt>
                <dd>
                  {componentCount} + {iconCount} icons
                </dd>
              </div>
              <div className={styles.glanceRow}>
                <dt>Motion libraries</dt>
                <dd>0 — CSS only</dd>
              </div>
              <div className={styles.glanceRow}>
                <dt>Target</dt>
                <dd>WCAG 2.2 AA</dd>
              </div>
            </dl>
            <p className={styles.glanceNote}>
              Tokens live in <code>design/tokens.json</code> and{" "}
              <code>globals.css</code>.
            </p>
          </div>
        }
      />

      {/* ---------------- 01 Colour ---------------- */}
      <section
        className={`section ${styles.colour}`}
        aria-labelledby="ds-colour-heading"
      >
        <div className="container">
          <SectionHeader
            index="01"
            eyebrow="Colour"
            headingId="ds-colour-heading"
            align="split"
            title="One ink, one accent, plenty of paper."
            description="Warm off-white and white carry the layout. Indigo is a scalpel, not a paint roller. Deep navy appears only where the content is infrastructure."
          />

          <div className={styles.colorGroups}>
            {colorGroups.map((group) => (
              <div key={group}>
                <h3 className={styles.colorGroupTitle}>{group}</h3>
                <ul className={styles.swatchGrid}>
                  {tokens.colors
                    .filter((color) => color.group === group)
                    .map((color) => (
                      <li key={color.token}>
                        <article className={styles.swatchCard}>
                          <div
                            className={styles.swatchChip}
                            style={{ background: color.value }}
                            aria-hidden="true"
                          />
                          <div className={styles.swatchBody}>
                            <p className={styles.swatchName}>{color.name}</p>
                            <p className={styles.swatchMeta}>
                              <code>{color.cssVar}</code>
                              <span>{color.value}</span>
                            </p>
                            <p className={styles.swatchUsage}>{color.usage}</p>
                          </div>
                        </article>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.contrastBlock}>
            <div className={styles.contrastHead}>
              <h3 className={styles.contrastTitle}>Key contrast pairs</h3>
              <p className={styles.contrastNote}>
                Computed from token hex values · WCAG 2.2 relative luminance
              </p>
            </div>
            <ul className={styles.contrastGrid}>
              {contrastPairs.map((pair) => (
                <li
                  key={`${pair.fg}-${pair.bg}`}
                  className={styles.contrastRow}
                >
                  <span
                    className={styles.contrastSample}
                    style={{ background: pair.bgHex, color: pair.fgHex }}
                    aria-hidden="true"
                  >
                    Aa
                  </span>
                  <span className={styles.contrastText}>
                    <span className={styles.contrastName}>{pair.label}</span>
                    <span className={styles.contrastTokens}>
                      --{pair.fg} on --{pair.bg}
                    </span>
                  </span>
                  <span className={styles.contrastRight}>
                    <span className={styles.contrastRatio}>
                      {pair.ratio.toFixed(2)} : 1
                    </span>
                    <span className={styles.grade}>{pair.grade}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.contrastFoot}>
              Secondary text on the muted surface (4.41:1) falls just below AA
              for small type, so the system never places body copy on that
              pairing.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- 02 Typography ---------------- */}
      <section
        className={`section ${styles.band} ${styles.typography}`}
        aria-labelledby="ds-type-heading"
      >
        <div className="container">
          <SectionHeader
            index="02"
            eyebrow="Typography"
            headingId="ds-type-heading"
            align="split"
            title="Editorial scale, engineered labels."
            description="Geist Sans sets tight, confident headlines and calm body copy. Geist Mono handles the metadata layer — indices, eyebrows, captions and data — with tabular numerals throughout."
          />

          <div className={styles.specimens}>
            {typeSpecimens.map((type) => (
              <div key={type.name} className={styles.specimenRow}>
                <div className={styles.specimenMeta}>
                  <p className={styles.specimenName}>{type.name}</p>
                  <p className={styles.specimenValues}>{type.values}</p>
                </div>
                <div className={styles.specimenSample}>
                  <p
                    className={`${type.className} ${styles[type.specimenClass]}`}
                  >
                    {type.sample}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.familyGrid}>
            {tokens.typography.families.map((family) => (
              <article key={family.token} className={styles.familyCard}>
                <p className={styles.familyToken}>{family.token}</p>
                <h3 className={styles.familyName}>{family.name}</h3>
                <p className={styles.familyRole}>{family.role}</p>
                <p className={styles.familySource}>{family.source}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 03 Components ---------------- */}
      <section
        className={`section ${styles.components}`}
        aria-labelledby="ds-components-heading"
      >
        <div className="container">
          <SectionHeader
            index="03"
            eyebrow="Components"
            headingId="ds-components-heading"
            align="split"
            title="A small kit, used consistently."
            description="Buttons, badges, marks, fields and section furniture are shared across every page. Static specimens below show each state as rendered by the same code the site uses."
          />

          <div className={styles.specimenGrid}>
            <article className={styles.specimenCard}>
              <p className={styles.specimenLabel}>Buttons · light</p>
              <div className={styles.specimenItems}>
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className={styles.specimenItems}>
                <Button size="lg" withArrow>
                  Primary large
                </Button>
                <Button variant="secondary" size="lg">
                  Secondary large
                </Button>
              </div>
              <p className={styles.specimenHint}>
                44px minimum height; 52px at large size. Hover lifts by 1px and
                nudges the arrow 3px.
              </p>
            </article>

            <article className={styles.specimenCard}>
              <p className={styles.specimenLabel}>Buttons · on technical</p>
              <div className={styles.specimenDark}>
                <div className={styles.specimenItems}>
                  <Button variant="inverse" size="lg" withArrow>
                    Inverse
                  </Button>
                  <Button variant="outlineInverse" size="lg">
                    Outline inverse
                  </Button>
                </div>
              </div>
              <p className={`${styles.specimenHint} ${styles.onDarkHint}`}>
                Dark surfaces use the inverse pair and the light focus ring.
              </p>
            </article>

            <article className={styles.specimenCard}>
              <p className={styles.specimenLabel}>Status badges</p>
              <div className={styles.specimenItems}>
                <StatusBadge status="available" />
                <StatusBadge status="in-development" />
                <StatusBadge status="available" size="sm" />
                <StatusBadge status="in-development" size="sm" />
              </div>
              <p className={styles.specimenHint}>
                Availability is always written out in text — never colour alone.
                Status reflects public product sites at the time of this
                concept.
              </p>
            </article>

            <article className={`${styles.specimenCard} ${styles.specimenWide}`}>
              <p className={styles.specimenLabel}>Product marks · inline SVG</p>
              <ul className={styles.markGrid}>
                {products.map((product) => (
                  <li key={product.slug} className={styles.markItem}>
                    <span className={styles.markIcon}>
                      <ProductMark kind={product.preview.kind} />
                    </span>
                    <span>
                      <span className={styles.markName}>{product.name}</span>
                      <span className={styles.markCategory}>
                        {product.index} · {product.category}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className={`${styles.specimenCard} ${styles.specimenWide}`}>
              <p className={styles.specimenLabel}>
                Form fields <span className={styles.specimenTag}>Shared pattern</span>
              </p>
              <div className={styles.fieldGrid}>
                <div className={styles.demoField}>
                  <label htmlFor="ds-demo-email" className={styles.demoLabel}>
                    Email <span className={styles.optional}>required</span>
                  </label>
                  <input
                    id="ds-demo-email"
                    className={styles.demoInput}
                    type="email"
                    placeholder="you@company.com"
                    readOnly
                  />
                  <p className={styles.demoHelp}>
                    Labels sit above controls; help text sits below.
                  </p>
                </div>
                <div className={styles.demoField}>
                  <label htmlFor="ds-demo-company" className={styles.demoLabel}>
                    Company <span className={styles.optional}>optional</span>
                  </label>
                  <input
                    id="ds-demo-company"
                    className={styles.demoInput}
                    type="text"
                    placeholder="Organisation name"
                    readOnly
                  />
                  <p className={styles.demoHelp}>
                    Optional fields say so in mono micro-type.
                  </p>
                </div>
                <div className={styles.demoField}>
                  <label htmlFor="ds-demo-error" className={styles.demoLabel}>
                    Invalid state
                  </label>
                  <input
                    id="ds-demo-error"
                    className={`${styles.demoInput} ${styles.demoInputInvalid}`}
                    type="text"
                    defaultValue="not-an-email"
                    aria-invalid="true"
                    aria-describedby="ds-demo-error-note"
                    readOnly
                  />
                  <p id="ds-demo-error-note" className={styles.demoError}>
                    Enter a valid email address, like name@company.com.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------- 04 Layout, shape & motion ---------------- */}
      <section
        className={`section ${styles.band} ${styles.shape}`}
        aria-labelledby="ds-shape-heading"
      >
        <div className="container">
          <SectionHeader
            index="04"
            eyebrow="Layout, shape & motion"
            headingId="ds-shape-heading"
            align="split"
            title="A quiet grid with a few sharp edges."
            description="Spacing steps follow a loose 4/8 rhythm. Radii stay between 3px and 14px. Elevation is mostly a hairline; shadows are saved for the few surfaces that need lift."
          />

          <div className={styles.layoutGrid}>
            <div className={styles.panel}>
              <p className={styles.panelTitle}>Spacing scale</p>
              <ul className={styles.spaceList}>
                {tokens.space.map((space) => (
                  <li key={space.token} className={styles.spaceRow}>
                    <span className={styles.spaceToken}>{space.token}</span>
                    <span className={styles.spaceValue}>
                      {space.value} · {space.px}px
                    </span>
                    <span className={styles.spaceTrack} aria-hidden="true">
                      <span
                        className={styles.spaceBar}
                        style={{ width: `${space.px}px` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.panel}>
              <p className={styles.panelTitle}>Layout constants</p>
              <dl className={styles.factList}>
                {tokens.layout.map((fact) => (
                  <div key={fact.token} className={styles.factRow}>
                    <dt>{fact.name}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <p className={`${styles.panelTitle} ${styles.panelTitleSpaced}`}>
                Radius
              </p>
              <ul className={styles.radiusGrid}>
                {tokens.radius.map((radius) => (
                  <li key={radius.token} className={styles.radiusItem}>
                    <span
                      className={styles.radiusTile}
                      style={{ borderRadius: radius.value }}
                      aria-hidden="true"
                    />
                    <span className={styles.radiusName}>{radius.name}</span>
                    <span className={styles.radiusValue}>{radius.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.panel}>
              <p className={styles.panelTitle}>Elevation</p>
              <ul className={styles.elevationGrid}>
                {tokens.elevation.map((level) => (
                  <li key={level.token}>
                    <span
                      className={styles.elevationTile}
                      style={{
                        boxShadow:
                          level.token === "--shadow-sm"
                            ? "var(--shadow-sm)"
                            : level.token === "--shadow-md"
                              ? "var(--shadow-md)"
                              : undefined,
                        borderStyle:
                          level.token === "--border" ? "solid" : "solid",
                      }}
                      aria-hidden="true"
                    >
                      {level.name}
                    </span>
                    <span className={styles.elevationNote}>{level.usage}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.panel}>
              <p className={styles.panelTitle}>Motion</p>
              <ul className={styles.motionList}>
                {tokens.motion.map((motion) => (
                  <li key={motion.token} className={styles.motionRow}>
                    <span className={styles.motionName}>{motion.name}</span>
                    <span className={styles.motionValue}>{motion.value}</span>
                    <span className={styles.motionUse}>{motion.usage}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.motionNote}>
                <strong>Reduced motion:</strong> under{" "}
                <code>prefers-reduced-motion: reduce</code> every duration
                collapses to 0.01ms, smooth scrolling is disabled and scroll
                reveals are skipped before they start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 05 Principles ---------------- */}
      <section
        className={`section ${styles.principlesSection}`}
        aria-labelledby="ds-principles-heading"
      >
        <div className="container">
          <SectionHeader
            index="05"
            eyebrow="Principles"
            headingId="ds-principles-heading"
            align="split"
            title="Six rules that kept the redesign honest."
            description="When a page felt busy, these were the tie-breakers: strip decoration first, protect the accent, and say plainly what is real and what is illustrative."
          />

          <ol className={styles.principles}>
            {tokens.principles.map((principle, index) => (
              <li key={principle.title} className={styles.principle}>
                <span className={styles.principleNum} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleText}>{principle.text}</p>
              </li>
            ))}
          </ol>

          <div className={styles.a11yBand}>
            <p className={styles.a11yEyebrow}>Accessibility commitments</p>
            <div className={styles.a11yGrid}>
              <div>
                <h3 className={styles.a11yTitle}>Focus</h3>
                <p className={styles.a11yText}>
                  2px solid indigo with a 3px offset on light surfaces; the
                  lighter ring on technical panels. Focus is never removed
                  without a replacement.
                </p>
              </div>
              <div>
                <h3 className={styles.a11yTitle}>Reduced motion</h3>
                <p className={styles.a11yText}>
                  All animation and transition durations collapse to 0.01ms;
                  scroll reveals are skipped and smooth scrolling is disabled.
                </p>
              </div>
              <div>
                <h3 className={styles.a11yTitle}>Contrast</h3>
                <p className={styles.a11yText}>
                  Text and label pairings meet WCAG 2.2 AA on canvas and surface.
                  Secondary text is not placed on the muted fill, where it
                  would drop to 4.41:1.
                </p>
              </div>
              <div>
                <h3 className={styles.a11yTitle}>Targets & semantics</h3>
                <p className={styles.a11yText}>
                  Interactive controls keep a 44px minimum hit area, land in
                  logical DOM order and carry visible text or labels alongside
                  icons.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.outro}>
            <p className={styles.outroText}>
              Want the rationale, the audit and the honesty notes behind these
              choices?
            </p>
            <div className={styles.outroLinks}>
              <Button href="/concept" withArrow>
                Read the case study
              </Button>
              <Button href="/design-tokens.json" external variant="secondary">
                View tokens JSON
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel
        eyebrow="Use the system"
        title="See it working as a portfolio."
        description="The homepage, the ecosystem map and all six product pages are built from these tokens and components — nothing is a one-off mock."
        primary={{ label: "View the homepage", href: "/" }}
        secondary={{ label: "Explore the ecosystem", href: "/ecosystem" }}
      />
    </>
  );
}
