import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import styles from "./portfolio.module.css";

export function Portfolio() {
  return (
    <section
      id="products"
      className={`section ${styles.section}`}
      aria-labelledby="portfolio-heading"
    >
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Product portfolio"
          headingId="portfolio-heading"
          align="split"
          title="Six products. One standard of craft."
          description="From validating a single address to relaying mission-critical mail, understanding customers and supporting credit decisions — each product is aimed at a distinct operational problem."
          action={
            <Button href="/products" variant="secondary" withArrow>
              All products
            </Button>
          }
        />

        <ul className={styles.grid}>
          {products.map((product, i) => (
            <li key={product.slug} className={styles.item}>
              <Reveal delay={(i % 3) * 70} className={styles.reveal}>
                <ProductCard product={product} className={styles.card} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className={styles.legend}>
          <p>
            <span className={styles.legendDot} aria-hidden="true" />
            <strong>Available today</strong> — InboxValid and Fincapo are live on
            their own sites. The other four products are in development.
          </p>
        </div>
      </div>
    </section>
  );
}
