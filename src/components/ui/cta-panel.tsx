import { Button } from "./button";
import styles from "./cta-panel.module.css";

type CtaPanelProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primary: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
};

export function CtaPanel({
  eyebrow = "Next step",
  title,
  description,
  primary,
  secondary,
}: CtaPanelProps) {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.inner}>
            <div className={styles.copy}>
              <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>
              <h2 id="cta-heading" className={`h2 ${styles.title}`}>
                {title}
              </h2>
            </div>
            <div className={styles.actionBlock}>
              <p className={styles.description}>{description}</p>
              <div className={styles.actions}>
                <Button
                  href={primary.href}
                  external={primary.external}
                  variant="inverse"
                  size="lg"
                  withArrow
                >
                  {primary.label}
                </Button>
                {secondary ? (
                  <Button
                    href={secondary.href}
                    external={secondary.external}
                    variant="outlineInverse"
                    size="lg"
                  >
                    {secondary.label}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
