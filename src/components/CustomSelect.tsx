"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  label?: string;
  className?: string;
  placeholder?: string;
  required?: boolean;
  id?: string;
  dark?: boolean;
}

export function CustomSelect({
  value,
  onChange,
  options,
  label,
  className = "",
  placeholder,
  required,
  id,
  dark = true,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`} id={id}>
      {label && (
        <label
          className={`text-xs font-medium block mb-1.5 ${
            dark ? "text-slate-300" : "text-[#53616B]"
          }`}
        >
          {label}
          {required && <span className="text-[#B93C3C] ml-0.5">*</span>}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer focus:outline-none min-h-[44px] ${
          dark
            ? open
              ? "border-[#4F9CF9] bg-[#4F9CF9]/10 text-white"
              : "border-white/20 bg-white/10 hover:bg-white/15 text-white"
            : open
            ? "border-[#112B3C] bg-white text-[#14242D]"
            : "border-[#E1E7EA] bg-white hover:border-[#112B3C]/50 text-[#14242D]"
        }`}
      >
        <span
          className={
            selected
              ? dark
                ? "text-white"
                : "text-[#14242D]"
              : dark
              ? "text-slate-400"
              : "text-[#697781]"
          }
        >
          {selected ? selected.label : placeholder || "Select an option"}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            dark ? "text-[#4F9CF9]" : "text-[#697781]"
          } ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          className={`absolute left-0 right-0 z-50 mt-1.5 rounded-xl border shadow-xl overflow-hidden ${
            dark
              ? "border-white/20 bg-[#0F172A] text-slate-200"
              : "border-[#E1E7EA] bg-white text-[#14242D]"
          }`}
        >
          <div className="py-1 max-h-60 overflow-y-auto">
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm text-left transition-colors cursor-pointer ${
                    dark
                      ? isSelected
                        ? "bg-[#4F9CF9]/20 text-[#4F9CF9]"
                        : "hover:bg-white/10"
                      : isSelected
                      ? "bg-[#F7F9FA] text-[#14242D] font-medium"
                      : "hover:bg-[#F7F9FA] text-[#53616B]"
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <Check
                      className={`w-4 h-4 shrink-0 ${
                        dark ? "text-[#4F9CF9]" : "text-[#112B3C]"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
