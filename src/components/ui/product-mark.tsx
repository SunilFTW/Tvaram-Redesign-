import type { PreviewKind } from "@/lib/products";

type ProductMarkProps = {
  kind: PreviewKind;
  size?: number;
};

export function ProductMark({ kind, size = 26 }: ProductMarkProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (kind === "validation") {
    return (
      <svg {...common}>
        <circle cx="6" cy="6" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="14" cy="6" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="22" cy="6" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="6" cy="14" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="14" cy="14" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="22" cy="14" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="6" cy="22" r="1.3" fill="currentColor" stroke="none" />
        <path d="m12.5 21.5 3 3 6-7" strokeWidth="1.6" />
      </svg>
    );
  }

  if (kind === "warmup") {
    return (
      <svg {...common}>
        <path d="M3 23h22" opacity="0.35" />
        <path d="M4 20c4.5 0 5.5-2 8.5-5.5S18 7.5 24 5" strokeWidth="1.6" />
        <path d="M19 5h5v5" strokeWidth="1.6" />
        <circle cx="12.5" cy="14.5" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === "relay") {
    return (
      <svg {...common}>
        <path d="M3 9h17" />
        <path d="m16 5 4 4-4 4" />
        <path d="M25 19H8" />
        <path d="m12 15-4 4 4 4" />
        <circle cx="14" cy="14" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === "voice") {
    return (
      <svg {...common}>
        <path d="M4 14v0" />
        <path d="M6.5 10.5v7" />
        <path d="M10 7v14" />
        <path d="M13.5 10v8" />
        <path d="M17 5v18" />
        <path d="M20.5 10.5v7" />
        <path d="M24 13v2" />
      </svg>
    );
  }

  if (kind === "audience") {
    return (
      <svg {...common}>
        <circle cx="14" cy="14" r="9.5" opacity="0.35" />
        <circle cx="14" cy="14" r="5" />
        <circle cx="14" cy="14" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="23.5" cy="14" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="14" cy="4.5" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="7.2" cy="20.8" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M4 23h20" opacity="0.35" />
      <rect x="5" y="14" width="4" height="6" rx="0.8" />
      <rect x="11" y="10" width="4" height="10" rx="0.8" />
      <rect x="17" y="6" width="4" height="14" rx="0.8" />
      <path d="M5 6l5 2.5" opacity="0.6" />
    </svg>
  );
}
