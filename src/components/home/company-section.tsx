import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { site } from "@/lib/site";
import styles from "./company-section.module.css";

const facts = [
  { label: "Founded", value: site.founded },
  { label: "Headquarters", value: "Bengaluru, Karnataka" },
  { label: "Legal entity", value: site.legalName },
  { label: "CIN", value: site.cin, mono: true },
  { label: "Portfolio", value: "Six products, four layers" },
  { label: "Contact", value: site.email, href: `mailto:${site.email}` },
];

const applicationLinks = [
  { label: "Founding Engineers", href: site.careers.engineers },
  { label: "Internships", href: site.careers.internships },
];

export function CompanySection() {
  return (
    <section
      id="company"
      className={`section ${styles.section}`}
      aria-labelledby="company-heading"
    >
      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          <SectionHeader
            index="06"
            eyebrow="Company & careers"
            headingId="company-heading"
            title="A young company building for the long term."
            description="Tvaram Private Limited was founded in 2025 and is headquartered in Bengaluru. Its portfolio spans four layers of enterprise technology — email infrastructure, voice AI, data intelligence and financial technology."
          />

          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd
                  className={`${styles.factValue} ${
                    "mono" in fact && fact.mono ? styles.factMono : ""
                  }`}
                >
                  {"href" in fact && fact.href ? (
                    <a href={fact.href} className={styles.factLink}>
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className={styles.card} aria-labelledby="careers-card-heading">
          <p className={styles.cardEyebrow}>Careers at Tvaram</p>
          <h3 id="careers-card-heading" className={styles.cardTitle}>
            Build the next layer with us.
          </h3>
          <p className={styles.cardText}>
            Tvaram’s public careers page invites applications for Founding
            Engineers and Internships through its official forms.
          </p>

          <ul className={styles.applyList}>
            {applicationLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={styles.applyRow}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{link.label}</span>
                  <span className={styles.applyAction}>
                    Apply
                    <ArrowUpRight size={14} />
                    <span className="srOnly"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.cardAction}>
            <Button href="/careers" variant="primary" withArrow>
              View careers
            </Button>
          </div>
        </aside>
      </div>
    </section>
  );
}
