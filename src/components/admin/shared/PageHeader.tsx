import React from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--adm-border)]">
      <div className="min-w-0">
        <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[var(--adm-text)] leading-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-[14px] text-[var(--adm-muted)] leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
