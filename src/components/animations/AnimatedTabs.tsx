"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface AnimatedTabItem {
  id: string;
  label: string;
  count?: number;
}

interface AnimatedTabsProps {
  tabs: AnimatedTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  layoutId?: string;
  ariaLabel?: string;
  className?: string;
}

export function AnimatedTabs({
  tabs,
  activeId,
  onChange,
  layoutId = "shared-animated-tab",
  ariaLabel = "Filter categories",
  className = "",
}: AnimatedTabsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1 p-1 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] overflow-x-auto max-w-full ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative px-4 py-2 min-h-[40px] rounded-full text-[13.5px] sm:text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] ${
              isActive
                ? "text-[#0F141C]"
                : "text-[#53616B] hover:text-[#0F141C]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 120, damping: 26, mass: 0.8 }
                }
                className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(15,20,28,0.08)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={`text-[12px] tabular-nums ${
                    isActive ? "text-[#53616B]" : "text-[#8B919B]"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
