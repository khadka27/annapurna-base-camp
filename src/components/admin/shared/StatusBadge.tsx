import React from "react";

type StatusVariant = "success" | "warning" | "danger" | "neutral" | "info";

interface StatusBadgeProps {
  label: string;
  variant?: StatusVariant;
  className?: string;
}

const STATUS_MAP: Record<string, StatusVariant> = {
  confirmed: "success",
  available: "success",
  active: "success",
  included: "success",
  pending: "warning",
  "check-in": "info",
  cancelled: "danger",
  rejected: "danger",
  unavailable: "danger",
  booked: "warning",
  inactive: "neutral",
};

export function StatusBadge({
  label,
  variant,
  className = "",
}: StatusBadgeProps) {
  const resolved = variant ?? STATUS_MAP[label.toLowerCase()] ?? "neutral";

  const toneClasses =
    resolved === "success"
      ? "bg-[var(--adm-success-bg)] text-[var(--adm-success)]"
      : resolved === "warning"
        ? "bg-[var(--adm-warning-bg)] text-[var(--adm-warning)]"
        : resolved === "danger"
          ? "bg-[var(--adm-danger-bg)] text-[var(--adm-danger)]"
          : resolved === "info"
            ? "bg-[var(--adm-accent)]/12 text-[var(--adm-accent)]"
            : "bg-[var(--adm-active-nav)] text-[var(--adm-text-sec)]";

  const dotColor =
    resolved === "success"
      ? "bg-[var(--adm-success)]"
      : resolved === "warning"
        ? "bg-[var(--adm-warning)]"
        : resolved === "danger"
          ? "bg-[var(--adm-danger)]"
          : resolved === "info"
            ? "bg-[var(--adm-accent)]"
            : "bg-[var(--adm-muted)]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium whitespace-nowrap ${toneClasses} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      <span>{label}</span>
    </span>
  );
}
