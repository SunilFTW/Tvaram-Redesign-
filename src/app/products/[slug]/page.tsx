import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InterfacePreview } from "@/components/products/interface-preview";
import { WorkflowDiagram } from "@/components/products/workflow-diagram";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { ProductCard } from "@/components/ui/product-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getProduct, getRelatedProducts, products } from "@/lib/products";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import styles from "./product.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return createMetadata({
    title: product.metaTitle,
    description: product.metaDescription,
    path: `/products/${product.slug}`,
    absoluteTitle: true,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);
  const isAvailable = product.status === "available";
  const externalHost = product.externalUrl
    ? new URL(product.externalUrl).hostname
    : undefined;

  const productUrl =
    product.externalUrl ?? `${site.url}/products/${product.slug}`;

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.metaDescription,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: productUrl,
    publisher: {
      "@type": "Organization",
      name: site.legalName,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${site.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${site.url}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${site.url}/products/${product.slug}`,
      },
    ],
  };

  return (
    <article className={styles.page}>
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      {/* ---------- Hero ---------- */}
      <header className={styles.hero}>
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <ol className={styles.crumbList}>
              <li>
                <Link href="/" className={styles.crumbLink}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className={styles.crumbSep}>
                /
              </li>
              <li>
                <Link href="/products" className={styles.crumbLink}>
                  Products
                </Link>
              </li>
              <li aria-hidden="true" className={styles.crumbSep}>
                /
              </li>
              <li aria-current="page" className={styles.crumbCurrent}>
                {product.name}
              </li>
            </ol>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.meta}>
                <span className={styles.metaIndex}>{product.index}</span>
                <span className="eyebrow eyebrowStrong">
                  {product.category}
                </span>
              </p>
              <h1 className={`display ${styles.title}`}>{product.hero.title}</h1>
              <p className={`lead ${styles.intro}`}>{product.hero.intro}</p>

              <div className={styles.actions}>
                {isAvailable && product.externalUrl ? (
                  <>
                    <Button
                      href={product.externalUrl}
                      external
                      size="lg"
                      withArrow
                    >
                      {product.externalLabel ?? `Visit ${product.name}`}
                    </Button>
                    <Button href="/contact" variant="secondary" size="lg">
                      Talk to our team
                    </Button>
                  </>
                ) : (
                  <>
                    <Button href="/contact" size="lg" withArrow>
                      Discuss {product.name}
                    </Button>
                    <Button href="/ecosystem" variant="secondary" size="lg">
                      See the ecosystem
                    </Button>
                  </>
                )}
              </div>
            </div>

            <aside
              className={styles.glance}
              aria-label={`${product.name} at a glance`}
            >
              <p className={styles.glanceEyebrow}>At a glance</p>
              <dl className={styles.glanceList}>
                <div className={styles.glanceRow}>
                  <dt>Status</dt>
                  <dd>
                    <StatusBadge
                      status={product.status}
                      label={product.statusLabel}
                    />
                  </dd>
                </div>
                <div className={styles.glanceRow}>
                  <dt>Layer</dt>
                  <dd>{product.layerLabel}</dd>
                </div>
                <div className={styles.glanceRow}>
                  <dt>Category</dt>
                  <dd>{product.category}</dd>
                </div>
                <div className={styles.glanceRow}>
                  <dt>Availability</dt>
                  <dd>
                    {isAvailable
                      ? "Publicly available today."
                      : "In development — not yet publicly available."}
                  </dd>
                </div>
                {product.externalUrl && externalHost ? (
                  <div className={styles.glanceRow}>
                    <dt>Official site</dt>
                    <dd>
                      <a
                        href={product.externalUrl}
                        className={styles.glanceLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {externalHost}
                        <ArrowUpRight size={13} />
                        <span className="srOnly"> (opens in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
        </div>
      </header>

      {/* ---------- Interface illustration ---------- */}
      <section
        className={styles.preview}
        aria-label={`${product.name} interface illustration`}
      >
        <div className="container">
          <InterfacePreview product={product} />
        </div>
      </section>

      {/* ---------- Problem ---------- */}
      <section
        className={`section ${styles.problem}`}
        aria-labelledby="problem-heading"
      >
        <div className={`container ${styles.problemGrid}`}>
          <div className={styles.problemHead}>
            <p className={styles.sectionLabel}>
              <span>01</span>
              The challenge
            </p>
            <h2 id="problem-heading" className={`h2 ${styles.problemTitle}`}>
              {product.problem.title}
            </h2>
          </div>
          <div className={styles.problemBody}>
            <p className={`lead ${styles.problemText}`}>
              {product.problem.body}
            </p>
            <ul className={styles.points}>
              {product.problem.points.map((point, index) => (
                <li key={point} className={styles.point}>
                  <span className={styles.pointIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Capabilities ---------- */}
      <section
        className={`section ${styles.capabilities}`}
        aria-labelledby="capabilities-heading"
      >
        <div className="container">
          <div className={styles.capHead}>
            <div>
              <p className={styles.sectionLabel}>
                <span>02</span>
                Capabilities
              </p>
              <h2 id="capabilities-heading" className={`h2 ${styles.capTitle}`}>
                What {product.name} does.
              </h2>
            </div>
            <p className={`lead ${styles.capLead}`}>
              Summarised from Tvaram’s public product information.{" "}
              {isAvailable
                ? "Current features are on the official product site."
                : "Final scope may change before launch."}
            </p>
          </div>

          <ol className={styles.capGrid}>
            {product.capabilities.map((capability, index) => (
              <li key={capability.title} className={styles.capCard}>
                <span className={styles.capIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.capName}>{capability.title}</h3>
                <p className={styles.capDesc}>{capability.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Workflow ---------- */}
      <section
        className={`section ${styles.workflow}`}
        aria-labelledby="workflow-heading"
      >
        <div className="container">
          <div className={styles.workflowHead}>
            <p className={styles.sectionLabel}>
              <span>03</span>
              Workflow
            </p>
            <h2 id="workflow-heading" className={`h2 ${styles.workflowTitle}`}>
              How the pieces fit together.
            </h2>
          </div>
          <WorkflowDiagram workflow={product.workflow} />
        </div>
      </section>

      {/* ---------- Related products ---------- */}
      <section
        className={styles.related}
        aria-labelledby="related-heading"
      >
        <div className="container">
          <div className={styles.relatedHead}>
            <div>
              <p className={styles.sectionLabel}>
                <span>04</span>
                In the portfolio
              </p>
              <h2 id="related-heading" className={`h2 ${styles.relatedTitle}`}>
                Works alongside.
              </h2>
            </div>
            <div className={styles.relatedAside}>
              <p className={styles.relatedText}>{product.ecosystemNote}</p>
              <Link href="/ecosystem" className={styles.inlineLink}>
                See the ecosystem map
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <ul className={styles.relatedGrid}>
            {related.map((item) => (
              <li key={item.slug} className={styles.relatedItem}>
                <ProductCard product={item} className={styles.relatedCard} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaPanel
        eyebrow={isAvailable ? "Get started" : "Shape what comes next"}
        title={
          isAvailable
            ? `Put ${product.name} to work.`
            : `Help shape ${product.name}.`
        }
        description={
          isAvailable
            ? `${product.name} is available today on its own site. Explore it there, or talk to our team about how it fits your stack.`
            : `${product.name} is in development. If this problem is on your roadmap, tell us what you need from it.`
        }
        primary={
          isAvailable && product.externalUrl
            ? {
                label: product.externalLabel ?? `Visit ${product.name}`,
                href: product.externalUrl,
                external: true,
              }
            : { label: "Talk to our team", href: "/contact" }
        }
        secondary={
          isAvailable
            ? { label: "Talk to our team", href: "/contact" }
            : { label: "Explore the ecosystem", href: "/ecosystem" }
        }
      />
    </article>
  );
}
