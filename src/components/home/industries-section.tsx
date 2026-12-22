import { IndustryList } from "@/components/shared/industry-list";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import styles from "./industries-section.module.css";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className={`section ${styles.section}`}
      aria-labelledby="industries-heading"
    >
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <SectionHeader
            index="04"
            eyebrow="Industries"
            headingId="industries-heading"
            title="Built for industries where communication is critical."
            description="The portfolio is designed around sectors where customer data, timely outreach and reliable delivery directly shape outcomes."
          />
          <Button href="/solutions" variant="secondary" withArrow>
            Explore solutions
          </Button>
        </div>

        <div className={styles.listWrap}>
          <IndustryList />
        </div>
      </div>
    </section>
  );
}
