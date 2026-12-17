"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";
import { SortOption } from "./rooms-utils";
import { EASE } from "@/components/animations/motion-config";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Highest Rated" },
  { value: "capacity-desc", label: "Guest Capacity" },
  { value: "size-desc", label: "Room Size" },
  { value: "availability", label: "Availability" },
];

export function RoomSorting({
  value,
  onChange,
}: {
  value: SortOption;
  onChange: (val: SortOption) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const current =
    SORT_OPTIONS.find((o) => o.value === value) || SORT_OPTIONS[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="h-10 px-4 rounded-full border border-[#E7E8EB] bg-white hover:bg-[#F7F8FA] text-xs sm:text-sm font-medium text-[#0F141C] inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
      >
        <ArrowUpDown className="w-3.5 h-3.5 text-[#53616B]" />
        <span className="hidden sm:inline text-[#53616B]">Sort:</span>
        <span>{current.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#53616B] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-[#E7E8EB] shadow-[0_18px_40px_-12px_rgba(15,20,28,0.16)] py-1.5 z-40"
          >
            {SORT_OPTIONS.map((opt) => {
              const active = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between cursor-pointer transition-colors ${
                    active
                      ? "bg-[#F7F8FA] text-[#0F141C] font-medium"
                      : "text-[#53616B] hover:bg-[#F7F8FA] hover:text-[#0F141C]"
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && <Check className="w-3.5 h-3.5 text-[#1B2236]" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
