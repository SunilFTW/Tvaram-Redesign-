import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { ArrowRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal } from "@/components/ui/reveal";
import { StatusBadge } from "@/components/ui/status-badge";
import { layerGroups, products, type LayerId } from "@/lib/products";
import { createMetadata } from "@/lib/seo";
import styles from "./products.module.css";

export const metadata: Metadata = createMetadata({
  title: "Products",
  description:
    "Tvaram’s six products across four layers: email infrastructure, voice and communication, data intelligence and financial technology.",
  path: "/products",
});

const layerNumbers: Record<LayerId, string> = {
  email: "01",
  voice: "02",
  data: "03",
  finance: "04",
};

export default function ProductsPage() {
  const available = products.filter((product) => product.status === "available");
  const inDevelopment = products.filter(
    (product) => product.status !== "available",
  );

  return (
    <>
      <PageHeader
        eyebrow="All products"
        title={
          <>
            Six products. <span className={styles.titleMuted}>One connected view.</span>
          </>
        }
        description="Each product addresses a specific operational problem. Browse by layer — email infrastructure, voice and communication, data intelligence and financial technology."
        actions={
          <>
            <Button href="/ecosystem" withArrow>
              View the ecosystem map
            </Button>
            <Button href="/contact" variant="secondary">
              Talk to our team
            </Button>
          </>
        }
        aside={
          <div className={styles.glance}>
            <p className={styles.glanceEyebrow}>Portfolio at a glance</p>
            <div className={styles.glanceGroup}>
              <p className={styles.glanceLabel}>Available today</p>
              <ul className={styles.glanceList}>
                {available.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className={styles.glanceLink}
                    >
                      {product.name}
                      <StatusBadge
                        status={product.status}
                        label={product.statusLabel}
                        size="sm"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.glanceGroup}>
              <p className={styles.glanceLabel}>In development</p>
              <ul className={styles.glanceList}>
                {inDevelopment.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className={styles.glanceLink}
                    >
                      {product.name}
                      <StatusBadge
                        status={product.status}
                        label={product.statusLabel}
                        size="sm"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        }
      />

      <nav className={styles.jumpNav} aria-label="Product layers">
        <div className={`container ${styles.jumpInner}`}>
          <span className={styles.jumpLabel}>Jump to layer</span>
          <ul className={styles.jumpList}>
            {layerGroups.map((group) => (
              <li key={group.id}>
                <a href={`#layer-${group.id}`} className={styles.jumpLink}>
                  <span className={styles.jumpIndex}>
                    {layerNumbers[group.id]}
                  </span>
                  {group.label}
                  <span className={styles.jumpCount}>
                    {group.products.length}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className={styles.layers}>
        {layerGroups.map((group) => (
          <section
            key={group.id}
            id={`layer-${group.id}`}
            className={styles.layer}
            aria-labelledby={`layer-heading-${group.id}`}
          >
            <div className={`container ${styles.layerGrid}`}>
              <div className={styles.layerRail}>
                <p className={styles.layerMeta}>
                  <span className={styles.layerNumber}>
                    {layerNumbers[group.id]}
                  </span>
                  <span className="eyebrow">Layer</span>
                </p>
                <h2 id={`layer-heading-${group.id}`} className={`h2 ${styles.layerTitle}`}>
                  {group.label}
                </h2>
                <p className={styles.layerDescription}>{group.description}</p>
                <p className={styles.layerCount}>
                  {String(group.products.length).padStart(2, "0")}{" "}
                  {group.products.length === 1 ? "product" : "products"}
                </p>
              </div>

              <div className={styles.cards}>
                {group.products.map((product, index) => (
                  <Reveal
                    key={product.slug}
                    delay={index * 60}
                    className={styles.cardReveal}
                  >
                    <ProductCard product={product} className={styles.card} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className={styles.crossLink} aria-label="Explore the portfolio">
        <div className={`container ${styles.crossInner}`}>
          <div>
            <p className={`eyebrow ${styles.crossEyebrow}`}>See it together</p>
            <h2 className={`h2 ${styles.crossTitle}`}>
              The portfolio makes more sense as a map.
            </h2>
          </div>
          <div className={styles.crossAction}>
            <p className={styles.crossText}>
              See how the six products relate — and filter by availability.
            </p>
            <Link href="/ecosystem" className={styles.crossLinkBtn}>
              Open the ecosystem map
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CtaPanel
        eyebrow="Next step"
        title="Not sure which layer fits your problem?"
        description="Describe the problem, not the product. We will point you to the part of the portfolio that is closest."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />
    </>
  );
}
