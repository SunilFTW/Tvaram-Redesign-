import { services } from "@/lib/site";
import styles from "./services-grid.module.css";

export function ServicesGrid() {
  return (
    <div className={styles.grid}>
      {services.map((service) => (
        <article key={service.index} className={styles.card}>
          <span className={styles.index} aria-hidden="true">
            {service.index}
          </span>
          <h3 className={styles.title}>{service.title}</h3>
          <p className={styles.description}>{service.description}</p>
        </article>
      ))}
    </div>
  );
}
