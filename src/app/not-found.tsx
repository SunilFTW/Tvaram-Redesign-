import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
};

const helpfulLinks = [
  { label: "All products", href: "/products" },
  { label: "Ecosystem map", href: "/ecosystem" },
  { label: "Solutions", href: "/solutions" },
  { label: "Company", href: "/company" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className={styles.wrap} aria-labelledby="not-found-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.meta}>
            <span className={styles.code}>Error 404</span>
            <span className={styles.metaText}>Page not found</span>
          </p>
          <h1 id="not-found-heading" className={`display ${styles.title}`}>
            This page is{" "}
            <span className={styles.muted}>off the map.</span>
          </h1>
          <p className={`lead ${styles.text}`}>
            The address may be mistyped, or the page may have moved. Try one of
            these instead.
          </p>
          <div className={styles.actions}>
            <Button href="/" size="lg" withArrow>
              Back to home
            </Button>
            <Button href="/products" variant="secondary" size="lg">
              Explore the products
            </Button>
          </div>
        </div>

        <aside className={styles.linksCard} aria-label="Helpful links">
          <p className={styles.linksLabel}>Or jump to</p>
          <ul className={styles.linksList}>
            {helpfulLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  <span>{link.label}</span>
                  <ArrowRight size={14} className={styles.linkArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
