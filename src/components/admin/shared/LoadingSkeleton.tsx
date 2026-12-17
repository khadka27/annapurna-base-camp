import React from "react";

export function LoadingSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] overflow-hidden animate-pulse"
      aria-busy="true"
      aria-label="Loading records"
    >
      <div className="h-11 bg-[var(--adm-subtle)] border-b border-[var(--adm-border)]" />
      <div className="divide-y divide-[var(--adm-border)]">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="px-4 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-8 h-8 rounded-lg bg-[var(--adm-subtle)]" />
              <div className="h-4 w-44 rounded bg-[var(--adm-subtle)]" />
            </div>
            <div className="h-4 w-24 rounded bg-[var(--adm-subtle)] hidden sm:block" />
            <div className="h-6 w-20 rounded-full bg-[var(--adm-subtle)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
