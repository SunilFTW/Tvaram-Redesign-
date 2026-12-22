import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { ArrowUpRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { layerGroups } from "@/lib/products";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import styles from "./company.module.css";

export const metadata: Metadata = createMetadata({
  title: "Company",
  description:
    "Tvaram Private Limited was founded in 2025 and is headquartered in Bengaluru. Its portfolio spans email infrastructure, voice AI, data intelligence and financial technology.",
  path: "/company",
});

const layerNumbers = ["01", "02", "03", "04"];

const facts = [
  { label: "Founded", value: site.founded },
  { label: "Headquarters", value: "Bengaluru, Karnataka" },
  { label: "Legal entity", value: site.legalName },
  { label: "CIN", value: site.cin, mono: true },
  { label: "Portfolio", value: "06 products · 04 layers" },
  {
    label: "Public website",
    value: "tvaram.com",
    href: "https://tvaram.com/",
    external: true,
  },
];

const tracks = [
  {
    index: "01",
    title: "Founding Engineers",
    href: site.careers.engineers,
    description:
      "Tvaram lists a Founding Engineers track on its public careers page. Current responsibilities, expectations and location details are set out in the official application form.",
  },
  {
    index: "02",
    title: "Internships",
    href: site.careers.internships,
    description:
      "Tvaram lists Internships alongside its engineering roles. Duration, scope and requirements are described in the official application form.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Tvaram"
        title={
          <>
            A young company,{" "}
            <span className={styles.titleMuted}>building across four layers.</span>
          </>
        }
        description="Tvaram Private Limited was founded in 2025 and is headquartered in Bengaluru. Its portfolio spans four layers: email infrastructure, voice AI, data intelligence and financial technology."
        actions={
          <>
            <Button href="/careers" withArrow>
              See careers
            </Button>
            <Button href="/contact" variant="secondary">
              Talk to our team
            </Button>
          </>
        }
        aside={
          <div className={styles.glance}>
            <p className={styles.glanceEyebrow}>Company at a glance</p>
            <dl className={styles.glanceList}>
              {facts.map((fact) => (
                <div key={fact.label} className={styles.glanceRow}>
                  <dt>{fact.label}</dt>
                  <dd className={fact.mono ? styles.mono : undefined}>
                    {fact.href ? (
                      <a
                        href={fact.href}
                        className={styles.glanceLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {fact.value}
                        <ArrowUpRight size={13} />
                        <span className="srOnly"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className={styles.glanceNote}>
              Company details as published on tvaram.com.
            </p>
          </div>
        }
      />

      {/* ---------- 01 Portfolio ---------- */}
      <section
        className={`section ${styles.portfolio}`}
        aria-labelledby="company-portfolio-heading"
      >
        <div className="container">
          <SectionHeader
            index="01"
            eyebrow="What Tvaram builds"
            headingId="company-portfolio-heading"
            align="split"
            title="Four layers, six products, one direction."
            description="Tvaram’s public site describes a portfolio that reinforces itself — products addressing how a business understands, reaches and acts on its customers."
          />

          <div className={styles.layerGrid}>
            {layerGroups.map((group, index) => (
              <article key={group.id} className={styles.layerCard}>
                <span className={styles.layerNum} aria-hidden="true">
                  {layerNumbers[index]}
                </span>
                <h3 className={styles.layerName}>{group.label}</h3>
                <p className={styles.layerDesc}>{group.description}</p>
                <ul className={styles.layerProducts}>
                  {group.products.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/products/${product.slug}`}
                        className={styles.layerProduct}
                      >
                        <span className={styles.layerProductName}>
                          {product.name}
                        </span>
                        <StatusBadge
                          status={product.status}
                          label={product.statusLabel}
                          size="sm"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className={styles.smallNote}>
            InboxValid and Fincapo are available today; the other four products
            are in development.
          </p>
        </div>
      </section>

      {/* ---------- 02 Where ---------- */}
      <section
        className={`section ${styles.where}`}
        aria-labelledby="company-where-heading"
      >
        <div className={`container ${styles.whereGrid}`}>
          <div className={styles.whereIntro}>
            <p className={styles.sectionLabel}>
              <span>02</span>
              Where Tvaram is based
            </p>
            <h2 id="company-where-heading" className={`h2 ${styles.whereTitle}`}>
              Founded in 2025. Based in Bengaluru.
            </h2>
            <p className={styles.whereText}>
              Tvaram lists its office at Cowork91 on Church Street, in the heart
              of Bengaluru’s central business district. The company was
              incorporated in 2025 as Tvaram Private Limited, with the corporate
              identity number shown alongside.
            </p>
            <div className={styles.whereActions}>
              <Button href={site.mapsUrl} external variant="secondary" withArrow>
                Open in Google Maps
              </Button>
            </div>
          </div>

          <div className={styles.addressCard}>
            <p className={styles.addressEyebrow}>Office</p>
            <address className={styles.address}>
              <span className={styles.addressEntity}>{site.legalName}</span>
              <br />
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
              <br />
              {site.address.country}
            </address>
            <dl className={styles.addressFacts}>
              <div className={styles.addressRow}>
                <dt>Corporate identity number</dt>
                <dd className={styles.mono}>{site.cin}</dd>
              </div>
              <div className={styles.addressRow}>
                <dt>General enquiries</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className={styles.addressLink}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className={styles.addressRow}>
                <dt>Careers</dt>
                <dd>
                  <Link href="/careers" className={styles.addressLink}>
                    View application tracks
                  </Link>
                </dd>
              </div>
            </dl>
            <p className={styles.addressNote}>
              Address, CIN and email as published on tvaram.com and Tvaram’s
              public business listing.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 03 Careers ---------- */}
      <section
        className={`section ${styles.careers}`}
        aria-labelledby="company-careers-heading"
      >
        <div className="container">
          <SectionHeader
            index="03"
            eyebrow="Careers"
            headingId="company-careers-heading"
            align="split"
            title="Build the next layer with us."
            description="Tvaram’s public careers page invites applications for Founding Engineers and Internships through official Google Forms."
            action={
              <Button href="/careers" variant="secondary" withArrow>
                View careers
              </Button>
            }
          />

          <ul className={styles.trackGrid}>
            {tracks.map((track) => (
              <li key={track.title}>
                <article className={styles.trackCard}>
                  <div className={styles.trackHead}>
                    <span className={styles.trackIndex} aria-hidden="true">
                      {track.index}
                    </span>
                    <h3 className={styles.trackTitle}>{track.title}</h3>
                  </div>
                  <p className={styles.trackText}>{track.description}</p>
                  <a
                    href={track.href}
                    className={styles.trackLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open official application form
                    <ArrowUpRight size={14} />
                    <span className="srOnly"> (opens in a new tab)</span>
                  </a>
                </article>
              </li>
            ))}
          </ul>

          <p className={styles.smallNote}>
            Application forms are hosted by Google on behalf of Tvaram. This
            site does not collect or review applications.
          </p>
        </div>
      </section>

      <CtaPanel
        eyebrow="Start a conversation"
        title="Have a problem that fits the portfolio?"
        description="Whether you are evaluating a product, planning a deployment or trying to understand where Tvaram fits, the next step is a short conversation about the problem."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Explore the products", href: "/products" }}
      />
    </>
  );
}
