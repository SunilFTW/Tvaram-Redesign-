import Link from "next/link";
import { EcosystemMap } from "@/components/ecosystem/ecosystem-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { ArrowRight } from "@/components/ui/icons";
import styles from "./ecosystem-explorer.module.css";

export function EcosystemExplorer() {
  return (
    <section
      id="ecosystem"
      className={`section ${styles.section}`}
      aria-labelledby="ecosystem-heading"
    >
      <div className="container">
        <SectionHeader
          index="01"
          eyebrow="The ecosystem"
          headingId="ecosystem-heading"
          align="split"
          title="Six products. Different challenges. Connected thinking."
          description="Each product stands on its own. Together they show how communication, data and finance can reinforce one another."
        />

        <Reveal className={styles.mapWrap}>
          <EcosystemMap />
        </Reveal>

        <div className={styles.footnote}>
          <p>
            <span className={styles.footnoteLabel}>How to read this map</span>
            Nodes are Tvaram products; lines show illustrative relationships.
            Select a node to see what it could relate to.
          </p>
          <Link href="/ecosystem" className={styles.footnoteLink}>
            Ecosystem in detail
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
