import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { products } from "@/lib/products";
import styles from "./hero.module.css";

const layers = [
  {
    index: "01",
    name: "Email infrastructure",
    note: "Validation, deliverability, relay",
  },
  {
    index: "02",
    name: "Voice AI",
    note: "Multilingual customer calling",
  },
  {
    index: "03",
    name: "Data intelligence",
    note: "Audiences, enrichment, insight",
  },
  {
    index: "04",
    name: "Financial technology",
    note: "Credit, recovery, wellness",
  },
];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrowRow}>
            <span className="eyebrow eyebrowStrong">
              Tvaram · Enterprise technology portfolio
            </span>
            <span className={styles.eyebrowNote}>Bengaluru, India</span>
          </p>

          <h1 id="hero-heading" className={`display ${styles.title}`}>
            Technology that connects the dots<span className={styles.dot}>.</span>
          </h1>

          <p className={styles.supporting}>From intelligence to action.</p>

          <p className={`lead ${styles.description}`}>
            A connected portfolio of communication, data intelligence and
            financial technology for businesses that operate at scale.
          </p>

          <div className={styles.actions}>
            <Button href="/ecosystem" size="lg" withArrow>
              Explore the ecosystem
            </Button>
            <Button href="/contact" size="lg" variant="secondary">
              Talk to our team
            </Button>
          </div>
        </div>

        <aside className={styles.indexCard} aria-label="Portfolio index">
          <div className={styles.indexHead}>
            <span className="eyebrow">Portfolio index</span>
            <span className={styles.indexCount}>06 products</span>
          </div>

          <ul className={styles.indexList}>
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className={styles.indexRow}
                >
                  <span className={styles.indexNum}>{product.index}</span>
                  <span className={styles.indexMain}>
                    <span className={styles.indexName}>{product.name}</span>
                    <span className={styles.indexCategory}>
                      {product.category}
                    </span>
                  </span>
                  <span className={styles.indexStatus}>
                    <span
                      className={`${styles.statusDot} ${
                        product.status === "available" ? styles.statusAvailable : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span className="srOnly">Status: </span>
                    {product.statusLabel}
                  </span>
                  <ArrowRight size={14} className={styles.indexArrow} />
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.indexFooter}>
            <span className={styles.indexFootLabel}>Four layers</span>
            <span className={styles.indexFootText}>
              Email · Voice · Data · Finance
            </span>
          </div>
        </aside>
      </div>

      <div className={`container ${styles.layers}`} aria-label="Portfolio layers">
        {layers.map((layer) => (
          <div key={layer.index} className={styles.layer}>
            <span className={styles.layerIndex}>{layer.index}</span>
            <span className={styles.layerName}>{layer.name}</span>
            <span className={styles.layerNote}>{layer.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
