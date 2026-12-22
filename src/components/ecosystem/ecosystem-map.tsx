"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  ecosystemEdges,
  getProduct,
  layerGroups,
  products,
  type Product,
} from "@/lib/products";
import styles from "./ecosystem-map.module.css";

const CANVAS_WIDTH = 840;
const CANVAS_HEIGHT = 620;

const nodePositions: Record<string, { x: number; y: number }> = {
  inboxvalid: { x: 128, y: 158 },
  inboxready: { x: 382, y: 158 },
  mailtitan: { x: 636, y: 158 },
  tasvam: { x: 382, y: 332 },
  clearbol: { x: 172, y: 502 },
  fincapo: { x: 650, y: 502 },
};

const availableNames = products
  .filter((product) => product.status === "available")
  .map((product) => product.name)
  .join(", ");

const developmentNames = products
  .filter((product) => product.status !== "available")
  .map((product) => product.name)
  .join(", ");

function NodeContent({ product }: { product: Product }) {
  return (
    <>
      <span className={styles.nodeCategory}>{product.category}</span>
      <span className={styles.nodeName}>{product.name}</span>
      <span className={styles.nodeStatus}>
        <span
          className={`${styles.nodeDot} ${
            product.status === "available" ? styles.nodeDotOn : ""
          }`}
          aria-hidden="true"
        />
        {product.statusLabel}
      </span>
    </>
  );
}

export function EcosystemMap() {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedProduct = selected ? getProduct(selected) : undefined;

  const activeEdges = selected
    ? ecosystemEdges.filter(
        (edge) => edge.from === selected || edge.to === selected,
      )
    : [];

  const relatedSlugs = new Set(
    activeEdges.flatMap((edge) => [edge.from, edge.to]),
  );

  const connectedNames = selected
    ? Array.from(relatedSlugs)
        .filter((slug) => slug !== selected)
        .map((slug) => getProduct(slug)?.name)
        .filter((name): name is string => Boolean(name))
    : [];

  const selectProduct = (slug: string) => {
    setSelected((current) => (current === slug ? null : slug));
  };

  const getNodeClasses = (slug: string) => {
    const isRelated = relatedSlugs.has(slug);

    return [
      styles.node,
      selected === slug ? styles.nodeSelected : "",
      selected && selected !== slug && !isRelated ? styles.nodeDimmed : "",
      selected && selected !== slug && isRelated ? styles.nodeConnected : "",
    ]
      .filter(Boolean)
      .join(" ");
  };

  const getMobileNodeClasses = (slug: string) => {
    const isRelated = relatedSlugs.has(slug);

    return [
      styles.mobileNode,
      selected === slug ? styles.nodeSelected : "",
      selected && selected !== slug && !isRelated ? styles.nodeDimmed : "",
      selected && selected !== slug && isRelated ? styles.nodeConnected : "",
    ]
      .filter(Boolean)
      .join(" ");
  };

  return (
    <div className={styles.panel}>
      <div className={styles.panelBar}>
        <span className={styles.barTitle}>
          <span className={styles.barPulse} aria-hidden="true" />
          Ecosystem map
        </span>
        <span className={styles.barNote}>Illustrative relationships</span>
      </div>

      <div
        className={styles.body}
        onKeyDown={(event) => {
          if (event.key === "Escape") setSelected(null);
        }}
      >
        <div className={styles.mapArea}>
          <div className={styles.diagram}>
            <svg
              className={styles.svg}
              viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
              role="presentation"
              aria-hidden="true"
            >
              <text x="44" y="86" className={styles.groupLabel}>
                EMAIL INFRASTRUCTURE
              </text>
              <text x="472" y="338" className={styles.groupLabel}>
                DATA INTELLIGENCE
              </text>
              <text x="172" y="428" textAnchor="middle" className={styles.groupLabel}>
                VOICE &amp; COMMUNICATION
              </text>
              <text x="650" y="428" textAnchor="middle" className={styles.groupLabel}>
                FINANCIAL TECHNOLOGY
              </text>

              {ecosystemEdges.map((edge) => {
                const from = nodePositions[edge.from];
                const to = nodePositions[edge.to];
                if (!from || !to) return null;

                const isActive =
                  selected !== null &&
                  (edge.from === selected || edge.to === selected);

                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    className={`${styles.edge} ${
                      isActive ? styles.edgeActive : ""
                    } ${selected && !isActive ? styles.edgeDim : ""}`}
                  />
                );
              })}
            </svg>

            {products.map((product) => {
              const position = nodePositions[product.slug];
              if (!position) return null;

              return (
                <button
                  key={product.slug}
                  type="button"
                  className={getNodeClasses(product.slug)}
                  style={{
                    left: `${(position.x / CANVAS_WIDTH) * 100}%`,
                    top: `${(position.y / CANVAS_HEIGHT) * 100}%`,
                  }}
                  aria-pressed={selected === product.slug}
                  aria-controls="ecosystem-panel"
                  onClick={() => selectProduct(product.slug)}
                >
                  <NodeContent product={product} />
                </button>
              );
            })}
          </div>

          <div className={styles.mobileMap}>
            {layerGroups.map((group) => (
              <div key={group.id} className={styles.mobileGroup}>
                <p className={styles.mobileGroupLabel}>{group.label}</p>
                <div className={styles.mobileNodes}>
                  {group.products.map((product) => (
                    <button
                      key={product.slug}
                      type="button"
                      className={getMobileNodeClasses(product.slug)}
                      aria-pressed={selected === product.slug}
                      aria-controls="ecosystem-panel"
                      onClick={() => selectProduct(product.slug)}
                    >
                      <NodeContent product={product} />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside
          className={styles.info}
          id="ecosystem-panel"
          aria-live="polite"
          aria-atomic="true"
        >
          {selectedProduct ? (
            <>
              <p className={styles.infoEyebrow}>{selectedProduct.category}</p>
              <h3 className={styles.infoTitle}>{selectedProduct.name}</h3>
              <div className={styles.infoBadge}>
                <StatusBadge
                  status={selectedProduct.status}
                  label={selectedProduct.statusLabel}
                />
              </div>
              <p className={styles.infoDescription}>
                {selectedProduct.description}
              </p>
              <p className={styles.infoNote}>{selectedProduct.ecosystemNote}</p>
              {connectedNames.length > 0 ? (
                <p className={styles.infoLinks}>
                  <span>Related products</span>
                  {connectedNames.join(" · ")}
                </p>
              ) : null}
              <div className={styles.infoAction}>
                <Button
                  href={`/products/${selectedProduct.slug}`}
                  variant="inverse"
                  withArrow
                >
                  Explore {selectedProduct.name}
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className={styles.infoEyebrow}>Portfolio overview</p>
              <h3 className={styles.infoTitle}>
                Start anywhere. See how it connects.
              </h3>
              <p className={styles.infoDescription}>
                Select a product on the map to see what it does, its
                availability and how it relates to the rest of the portfolio.
              </p>
              <ul className={styles.legend}>
                <li>
                  <span className={`${styles.legendDot} ${styles.legendSolid}`} aria-hidden="true" />
                  <span>
                    <strong>Available</strong> — {availableNames}
                  </span>
                </li>
                <li>
                  <span className={`${styles.legendDot} ${styles.legendHollow}`} aria-hidden="true" />
                  <span>
                    <strong>In development</strong> — {developmentNames}
                  </span>
                </li>
              </ul>
            </>
          )}
        </aside>
      </div>

      <details className={styles.alt}>
        <summary className={styles.altSummary}>
          <span>View products as a plain list</span>
          <span className={styles.altHint}>Plain list</span>
          <span className={styles.altIcon} aria-hidden="true">
            +
          </span>
        </summary>
        <ul className={styles.altList}>
          {products.map((product) => (
            <li key={product.slug} className={styles.altItem}>
              <div className={styles.altHead}>
                <Link
                  href={`/products/${product.slug}`}
                  className={styles.altName}
                >
                  {product.name}
                  <ArrowRight size={13} />
                </Link>
                <StatusBadge
                  status={product.status}
                  label={product.statusLabel}
                  size="sm"
                />
              </div>
              <p className={styles.altCategory}>{product.category}</p>
              <p className={styles.altDesc}>{product.description}</p>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
