import React from "react";
import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="rounded-[12px] border border-dashed border-[var(--adm-border)] bg-[var(--adm-card)] px-6 py-12 text-center flex flex-col items-center justify-center">
      <div className="w-11 h-11 rounded-[10px] bg-[var(--adm-subtle)] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)]">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="mt-4 text-[15px] font-semibold text-[var(--adm-text)]">
        {title}
      </h3>
      <p className="mt-1 text-[13.5px] text-[var(--adm-muted)] max-w-[44ch]">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
