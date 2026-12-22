import type { Metadata } from "next";
import { IndustryList } from "@/components/shared/industry-list";
import { ServicesGrid } from "@/components/shared/services-grid";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { createMetadata } from "@/lib/seo";
import styles from "./solutions.module.css";

export const metadata: Metadata = createMetadata({
  title: "Solutions",
  description:
    "How Tvaram’s portfolio applies across banking, SaaS, healthcare, retail and telecom — plus the enterprise services that support deployment.",
  path: "/solutions",
});

const engagementPath = [
  {
    title: "Scope",
    description:
      "Start with the problem, the systems already in place and the constraints that matter — from deliverability and data quality to language coverage or compliance.",
  },
  {
    title: "Configure",
    description:
      "Implement and integrate the relevant platform with existing CRM, data warehouse or marketing infrastructure, and prepare it for live business use.",
  },
  {
    title: "Operate",
    description:
      "Move into production with a deployment plan, governance and support appropriate to the scale of the operation — then refine as outcomes come in.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="By industry and need"
        title={
          <>
            Technology that meets your industry{" "}
            <span className={styles.titleMuted}>where it works.</span>
          </>
        }
        description="The portfolio fits sectors where customer data, reliable delivery and timely communication shape outcomes. Explore industry contexts, enterprise services and a simple path to getting started."
        actions={
          <>
            <Button href="/contact" withArrow>
              Talk to our team
            </Button>
            <Button href="/products" variant="secondary">
              Explore the products
            </Button>
          </>
        }
      />

      <section
        className={`section ${styles.industries}`}
        aria-labelledby="solutions-industries-heading"
      >
        <div className={`container ${styles.industriesGrid}`}>
          <div className={styles.industriesIntro}>
            <SectionHeader
              index="01"
              eyebrow="Industries"
              headingId="solutions-industries-heading"
              title="Where the portfolio fits."
              description="Five sector contexts where Tvaram’s products address recurring operational problems."
            />
            <p className={styles.smallNote}>
              Typical use cases, not customer case studies or performance
              claims.
            </p>
          </div>

          <div className={styles.industriesList}>
            <IndustryList />
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.services}`}
        aria-labelledby="solutions-services-heading"
      >
        <div className="container">
          <SectionHeader
            index="02"
            eyebrow="Enterprise services"
            headingId="solutions-services-heading"
            align="split"
            title="Support beyond the software."
            description="Implementation, integration, deployment and advisory support for teams that need more than a product licence."
            action={
              <Button href="/contact" variant="secondary" withArrow>
                Discuss a deployment
              </Button>
            }
          />

          <ServicesGrid />

          <p className={styles.smallNote}>
            Service descriptions follow Tvaram’s public positioning. Scope,
            timelines and commercial terms are confirmed directly with Tvaram.
          </p>
        </div>
      </section>

      <section
        className={`section ${styles.path}`}
        aria-labelledby="solutions-path-heading"
      >
        <div className="container">
          <SectionHeader
            index="03"
            eyebrow="How engagements take shape"
            headingId="solutions-path-heading"
            align="split"
            title="From first conversation to production."
            description="A simple, illustrative path — every engagement is shaped around your systems, constraints and goals."
          />

          <ol className={styles.steps}>
            {engagementPath.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNum} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </li>
            ))}
          </ol>

          <p className={styles.pathNote}>
            Illustrative only, not a contractual delivery process.
          </p>
        </div>
      </section>

      <CtaPanel
        eyebrow="Start with your context"
        title="Tell us what your industry needs to get right."
        description="Share the problem, the systems you already run and the outcome you are aiming for. The conversation starts there, not with a product demo."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Explore the ecosystem", href: "/ecosystem" }}
      />
    </>
  );
}
