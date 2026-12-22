import styles from "./status-badge.module.css";

type StatusBadgeProps = {
  status: "available" | "in-development";
  label?: string;
  size?: "sm" | "md";
  className?: string;
};

export function StatusBadge({
  status,
  label,
  size = "md",
  className,
}: StatusBadgeProps) {
  const text = label ?? (status === "available" ? "Available" : "In development");

  return (
    <span
      className={[styles.badge, styles[size], styles[status], className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={styles.dot} aria-hidden="true" />
      <span className="srOnly">Status: </span>
      {text}
    </span>
  );
}
