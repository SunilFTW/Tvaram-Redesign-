import Link from "next/link";
import type { Product } from "@/lib/products";
import { ArrowRight } from "./icons";
import { ProductMark } from "./product-mark";
import { StatusBadge } from "./status-badge";
import styles from "./product-card.module.css";

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <article className={[styles.card, className].filter(Boolean).join(" ")}>
      <Link
        href={`/products/${product.slug}`}
        className={styles.link}
        aria-label={`Explore ${product.name} — ${product.category}`}
      >
        <div className={styles.top}>
          <span className={styles.markWrap}>
            <ProductMark kind={product.preview.kind} />
          </span>
          <StatusBadge status={product.status} label={product.statusLabel} size="sm" />
        </div>

        <div className={styles.body}>
          <p className={styles.category}>
            <span className={styles.index}>{product.index}</span>
            {product.category}
          </p>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.description}>{product.description}</p>
        </div>

        <div className={styles.footer} aria-hidden="true">
          <span>Explore {product.name}</span>
          <ArrowRight className={styles.arrow} />
        </div>
      </Link>
    </article>
  );
}
