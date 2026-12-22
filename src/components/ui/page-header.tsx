import type { ReactNode } from "react";
import styles from "./page-header.module.css";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  aside,
}: PageHeaderProps) {
  return (
    <section className={styles.wrap}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.meta}>
            <span className="eyebrow eyebrowStrong">{eyebrow}</span>
          </p>
          <h1 className={`display ${styles.title}`}>{title}</h1>
          <p className={`lead ${styles.description}`}>{description}</p>
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        {aside ? <div className={styles.aside}>{aside}</div> : null}
      </div>
    </section>
  );
}
