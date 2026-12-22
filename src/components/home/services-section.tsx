import { ServicesGrid } from "@/components/shared/services-grid";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import styles from "./services-section.module.css";

export function ServicesSection() {
  return (
    <section
      id="services"
      className={`section ${styles.section}`}
      aria-labelledby="services-heading"
    >
      <div className="container">
        <SectionHeader
          index="05"
          eyebrow="Enterprise services"
          headingId="services-heading"
          align="split"
          title="From first deployment to full-scale operations."
          description="Support for teams that need more than software — implementation, integration and deployment planning shaped around existing systems and constraints."
          action={
            <Button href="/contact" variant="secondary" withArrow>
              Talk to our team
            </Button>
          }
        />

        <ServicesGrid />
      </div>
    </section>
  );
}
