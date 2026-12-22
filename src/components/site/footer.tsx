import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { products } from "@/lib/products";
import { footerNavigation } from "@/lib/navigation";
import { site } from "@/lib/site";
import { Logo } from "./logo";
import styles from "./footer.module.css";

export function Footer() {
  // Kept static so the footer can be fully prerendered under cacheComponents.
  const year = 2026;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brand} aria-label="Tvaram — home">
              <Logo />
            </Link>
            <p className={styles.statement}>
              A connected portfolio of communication, data intelligence and
              financial technology for businesses that operate at scale.
            </p>
            <p className={styles.location}>
              <span className={styles.dot} aria-hidden="true" />
              Bengaluru, India
            </p>
          </div>

          <nav className={styles.col} aria-label="Products">
            <h2 className={styles.colTitle}>Products</h2>
            <ul className={styles.list}>
              {products.map((product) => (
                <li key={product.slug}>
                  <Link href={`/products/${product.slug}`} className={styles.link}>
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className={styles.link}>
                  All products
                </Link>
              </li>
            </ul>
          </nav>

          <nav className={styles.col} aria-label="Company">
            <h2 className={styles.colTitle}>Company</h2>
            <ul className={styles.list}>
              {footerNavigation.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>Contact</h2>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${site.email}`} className={`${styles.link} ${styles.email}`}>
                  {site.email}
                </a>
              </li>
              <li className={styles.address}>
                {site.legalName}
                <br />
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </li>
              <li>
                <a
                  href={site.mapsUrl}
                  className={styles.mapLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on Google Maps
                  <ArrowUpRight size={13} />
                  <span className="srOnly"> (opens in a new tab)</span>
                </a>
              </li>
              <li className={styles.cin}>CIN {site.cin}</li>
            </ul>
          </div>
        </div>

        <div className={styles.wordmarkRow} aria-hidden="true">
          <span className={styles.wordmark}>tvaram</span>
          <span className={`eyebrow ${styles.wordmarkCaption}`}>
            Enterprise technology · Est. {site.founded}
          </span>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>
            © {year} {site.legalName}.
          </p>
          <p className={styles.conceptNote}>
            Independent redesign concept, not affiliated with Tvaram.{" "}
            <Link href="/concept" className={styles.conceptLink}>
              Concept notes
            </Link>
            <span className={styles.sep} aria-hidden="true">
              ·
            </span>
            <Link href="/design-system" className={styles.conceptLink}>
              Design system
            </Link>
          </p>
          <Link href="/privacy" className={`${styles.legal} ${styles.privacyLink}`}>
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
