"use client";

import React, { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
  ariaLabel?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  debounceMs = 220,
  className = "",
  ariaLabel = "Search records",
}: SearchInputProps) {
  const [local, setLocal] = useState(value);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  useEffect(() => {
    if (local === value) return;
    const t = setTimeout(() => {
      onChange(local);
    }, debounceMs);
    return () => clearTimeout(t);
  }, [local, value, debounceMs, onChange]);

  return (
    <div className={`relative ${className}`}>
      <Search className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={local}
        aria-label={ariaLabel}
        onChange={(e) => setLocal(e.target.value)}
        placeholder={placeholder}
        className="w-full h-10 pl-9 pr-9 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] placeholder-[var(--adm-muted)] focus:outline-none focus:border-[var(--adm-accent)] focus:ring-2 focus:ring-[var(--adm-accent)]/15 transition-colors"
      />
      {local && (
        <button
          type="button"
          onClick={() => {
            setLocal("");
            onChange("");
          }}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
