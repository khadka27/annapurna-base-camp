"use client";

import React from "react";
import { LayoutGrid, List } from "lucide-react";
import { ViewMode } from "./rooms-utils";

export function ViewSwitcher({
  value,
  onChange,
}: {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}) {
  return (
    <div
      className="hidden md:inline-flex items-center p-1 rounded-full bg-[#F7F8FA] border border-[#E7E8EB]"
      role="group"
      aria-label="View layout"
    >
      <button
        type="button"
        onClick={() => onChange("grid")}
        aria-label="Grid view"
        aria-pressed={value === "grid"}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
          value === "grid"
            ? "bg-white text-[#0F141C] shadow-sm"
            : "text-[#53616B] hover:text-[#0F141C]"
        }`}
      >
        <LayoutGrid className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onChange("list")}
        aria-label="List view"
        aria-pressed={value === "list"}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
          value === "list"
            ? "bg-white text-[#0F141C] shadow-sm"
            : "text-[#53616B] hover:text-[#0F141C]"
        }`}
      >
        <List className="w-4 h-4" />
      </button>
    </div>
  );
}
