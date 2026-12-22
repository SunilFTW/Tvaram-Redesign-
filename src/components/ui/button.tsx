import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";
import styles from "./button.module.css";

type Variant = "primary" | "secondary" | "inverse" | "outlineInverse";
type Size = "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  children: ReactNode;
};

type LinkProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ActionProps = BaseProps & {
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function Button(props: LinkProps | ActionProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    withArrow = false,
    children,
  } = props;

  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? <ArrowRight className={styles.arrow} /> : null}
    </>
  );

  if ("href" in props) {
    if (props.external) {
      return (
        <a
          className={classes}
          href={props.href}
          target="_blank"
          rel="noreferrer"
        >
          {content}
          <span className="srOnly"> (opens in a new tab)</span>
        </a>
      );
    }

    return (
      <Link className={classes} href={props.href} onClick={props.onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {content}
    </button>
  );
}
