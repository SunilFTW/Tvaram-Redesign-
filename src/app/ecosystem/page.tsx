import type { Metadata } from "next";
import Link from "next/link";
import { EcosystemMap } from "@/components/ecosystem/ecosystem-map";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { ArrowRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  ecosystemEdges,
  getProduct,
  layerGroups,
  products,
} from "@/lib/products";
import { createMetadata } from "@/lib/seo";
import styles from "./ecosystem.module.css";

export const metadata: Metadata = createMetadata({
  title: "Ecosystem",
  description:
    "Explore a map of Tvaram’s six-product ecosystem — how email infrastructure, voice AI, data intelligence and financial technology could relate.",
  path: "/ecosystem",
});

const layerNumbers = ["01", "02", "03", "04"];

const notClaimed = [
  "Verified integrations or partnerships between products.",
  "Live data flows, shared pipelines or shared customer records.",
  "Performance, outcome or roadmap guarantees.",
];

export default function EcosystemPage() {
  const availableCount = products.filter(
    (product) => product.status === "available",
  ).length;

  const edges = ecosystemEdges
    .map((edge) => ({
      ...edge,
      fromName: getProduct(edge.from)?.name ?? edge.from,
      toName: getProduct(edge.to)?.name ?? edge.to,
    }))
    .filter((edge) => Boolean(edge.fromName && edge.toName));

  return (
    <>
      <PageHeader
        eyebrow="How it connects"
        title={
          <>
            One portfolio.{" "}
            <span className={styles.titleMuted}>A map of how it fits together.</span>
          </>
        }
        description="Tvaram’s public site describes products that reinforce one another. This page turns that idea into a map you can explore — and is clear about what is verified and what is illustrative."
        actions={
          <>
            <Button href="/products" withArrow>
              Explore the products
            </Button>
            <Button href="/contact" variant="secondary">
              Talk to our team
            </Button>
          </>
        }
        aside={
          <dl className={styles.statCard}>
            <p className={styles.statCardTitle}>Portfolio at a glance</p>
            <div className={styles.statRow}>
              <dt>Products</dt>
              <dd>06</dd>
            </div>
            <div className={styles.statRow}>
              <dt>Layers</dt>
              <dd>04</dd>
            </div>
            <div className={styles.statRow}>
              <dt>Available today</dt>
              <dd>
                0{availableCount}{" "}
                <span className={styles.statHint}>InboxValid, Fincapo</span>
              </dd>
            </div>
            <div className={styles.statRow}>
              <dt>In development</dt>
              <dd>
                0{products.length - availableCount}{" "}
                <span className={styles.statHint}>Two email, voice, data</span>
              </dd>
            </div>
          </dl>
        }
      />

      <section className={styles.mapSection} aria-labelledby="map-heading">
        <div className="container">
          <div className={styles.mapIntro}>
            <div>
              <p className={styles.mapEyebrow}>Interactive map</p>
              <h2 id="map-heading" className={styles.mapTitle}>
                Select a product. See its place in the picture.
              </h2>
            </div>
            <p className={styles.mapHint}>
              Choose any node to highlight related products and read what it
              does. On desktop, use Tab and Enter to move through nodes; press
              Escape to clear a selection.
            </p>
          </div>

          <Reveal>
            <EcosystemMap />
          </Reveal>
        </div>
      </section>

      <section
        className={`section ${styles.layerSection}`}
        aria-labelledby="layers-heading"
      >
        <div className="container">
          <SectionHeader
            index="01"
            eyebrow="The four layers"
            headingId="layers-heading"
            align="split"
            title="Four layers, each with a clear job."
            description="Email infrastructure carries three products; voice, data and finance each contribute one. Together they sketch a portfolio that can understand a customer, reach them and act on what it learns."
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
        </div>
      </section>

      <section
        className={`section ${styles.edgesSection}`}
        aria-labelledby="edges-heading"
      >
        <div className={`container ${styles.edgesGrid}`}>
          <div className={styles.edgesIntro}>
            <p className={styles.edgesEyebrow}>Reading the lines</p>
            <h2 id="edges-heading" className={`h2 ${styles.edgesTitle}`}>
              Connections are a thinking tool, not a promise.
            </h2>
            <p className={styles.edgesText}>
              The lines describe how the portfolio could work together. Each is
              a possible relationship inferred from the problem its products
              address.
            </p>
            <div className={styles.notClaimed}>
              <p className={styles.notClaimedTitle}>What this map does not claim</p>
              <ul className={styles.notList}>
                {notClaimed.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.edgesPanel}>
            <p className={styles.edgesPanelTitle}>
              Illustrative connections
              <span>{String(edges.length).padStart(2, "0")} shown</span>
            </p>
            <ul className={styles.edgeList}>
              {edges.map((edge) => (
                <li key={`${edge.from}-${edge.to}`} className={styles.edgeRow}>
                  <span className={styles.edgePair}>
                    <span className={styles.edgeProduct}>{edge.fromName}</span>
                    <ArrowRight size={14} className={styles.edgeArrow} />
                    <span className={styles.edgeProduct}>{edge.toName}</span>
                  </span>
                  <span className={styles.edgeLabel}>{edge.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaPanel
        eyebrow="Where to next"
        title="See where your problem fits."
        description="Start with the problem you are solving — email that lands, customers reachable in their language, data that guides action or credit decisions made earlier."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />
    </>
  );
}
