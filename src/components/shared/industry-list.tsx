import { industries } from "@/lib/site";
import styles from "./industry-list.module.css";

export function IndustryList() {
  return (
    <ol className={styles.list}>
      {industries.map((industry) => (
        <li
          key={industry.index}
          className={styles.row}
          id={`industry-${industry.index}`}
        >
          <span className={styles.index} aria-hidden="true">
            {industry.index}
          </span>
          <div className={styles.main}>
            <h3 className={styles.name}>{industry.name}</h3>
            <p className={styles.description}>{industry.description}</p>
            <ul
              className={styles.tags}
              aria-label={`Typical applications in ${industry.name}`}
            >
              {industry.applications.map((application) => (
                <li key={application} className={styles.tag}>
                  {application}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
