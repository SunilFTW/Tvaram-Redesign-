import type { ReactNode } from "react";
import styles from "./section-header.module.css";

type SectionHeaderProps = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "stack" | "split";
  headingId?: string;
  action?: ReactNode;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "stack",
  headingId,
  action,
}: SectionHeaderProps) {
  return (
    <header
      className={`${styles.header} ${align === "split" ? styles.split : ""}`}
    >
      <div className={styles.titleBlock}>
        <p className={styles.meta}>
          {index ? <span className={styles.index}>{index}</span> : null}
          <span className="eyebrow">{eyebrow}</span>
        </p>
        <h2 id={headingId} className={`h2 ${styles.title}`}>
          {title}
        </h2>
      </div>
      {description || action ? (
        <div className={styles.aside}>
          {description ? <p className={`lead ${styles.description}`}>{description}</p> : null}
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
      ) : null}
    </header>
  );
}
