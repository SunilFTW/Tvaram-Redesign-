import type { Product } from "@/lib/products";
import styles from "./workflow-diagram.module.css";

type WorkflowDiagramProps = {
  workflow: Product["workflow"];
};

export function WorkflowDiagram({ workflow }: WorkflowDiagramProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.head}>
        <div>
          <p className={styles.eyebrow}>Workflow illustration</p>
          <h3 className={styles.title}>{workflow.title}</h3>
        </div>
        <span className={styles.tag}>Illustrative</span>
      </div>

      <ol className={styles.steps}>
        {workflow.steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.marker} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.stepDesc}>{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
