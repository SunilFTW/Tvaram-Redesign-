import styles from "./approach.module.css";

const steps = [
  {
    index: "01",
    title: "Understand",
    layer: "Data & intelligence",
    description:
      "Begin with a clear picture: who the customer is, what the data says and where the gaps are. Clean inputs and unified context make every later decision sharper.",
    products: "InboxValid · Tasvam · Fincapo",
  },
  {
    index: "02",
    title: "Communicate",
    layer: "Email & voice",
    description:
      "Reach people through infrastructure built for the message — validated lists and prepared domains, high-volume relay, and multilingual voice that speaks the customer’s language.",
    products: "InboxReady · MailTitan · ClearBol",
  },
  {
    index: "03",
    title: "Act",
    layer: "Engagement & outcomes",
    description:
      "Close the loop. Turn insight into the next best action, follow through across channels and use what happens next to refine the approach.",
    products: "Tasvam · ClearBol · Fincapo",
  },
];

export function Approach() {
  return (
    <section
      id="approach"
      className={`section ${styles.section}`}
      aria-labelledby="approach-heading"
    >
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.meta}>
            <span className={styles.metaIndex}>03</span>
            <span className="eyebrow">Our approach</span>
          </p>
          <h2 id="approach-heading" className={`h2 ${styles.title}`}>
            Understand.
            <br />
            Communicate.
            <br />
            <span className={styles.titleAccent}>Act.</span>
          </h2>
          <p className={`lead ${styles.lead}`}>
            Technology only matters when it moves a business decision forward.
            The portfolio is organised around three connected movements — not
            six separate tools.
          </p>
        </div>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.index} className={styles.step}>
              <span className={styles.stepIndex}>{step.index}</span>
              <div className={styles.stepBody}>
                <div className={styles.stepHead}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <span className={styles.stepLayer}>{step.layer}</span>
                </div>
                <p className={styles.stepDesc}>{step.description}</p>
                <p className={styles.stepProducts}>
                  <span>Products in view</span>
                  {step.products}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
