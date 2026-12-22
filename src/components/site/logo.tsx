import styles from "./logo.module.css";

type LogoProps = {
  className?: string;
  wordmark?: boolean;
  markOnly?: boolean;
};

export function Logo({ className, wordmark = true, markOnly = false }: LogoProps) {
  return (
    <span className={[styles.logo, className].filter(Boolean).join(" ")}>
      <svg
        aria-hidden="true"
        className={styles.mark}
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <circle cx="4.2" cy="4.6" r="2.3" />
        <circle cx="12" cy="4.6" r="2.3" />
        <circle cx="19.8" cy="4.6" r="2.3" />
        <circle cx="12" cy="12" r="2.3" />
        <circle cx="12" cy="19.4" r="2.3" />
      </svg>
      {markOnly ? null : (
        <span className={wordmark ? styles.wordmark : "srOnly"}>tvaram</span>
      )}
    </span>
  );
}
