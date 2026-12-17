"use client";

import React from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

interface GuestSelectorProps {
  guests: number;
  maxCapacity: number;
  onChange: (val: number) => void;
  onClose: () => void;
}

export function GuestSelector({
  guests,
  maxCapacity,
  onChange,
  onClose,
}: GuestSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.98 }}
      transition={{ duration: 0.22, ease: EASE }}
      onClick={(e) => e.stopPropagation()}
      className="absolute right-0 top-full mt-3 z-50 w-full sm:w-[300px] bg-white rounded-[20px] border border-[#E7E8EB] shadow-[0_24px_60px_-15px_rgba(15,20,28,0.18)] p-5 space-y-4"
      role="dialog"
      aria-label="Select guests"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#0F141C]">Guests</p>
          <p className="text-xs text-[#8B919B]">
            Max room capacity: {maxCapacity}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={guests <= 1}
            onClick={() => onChange(Math.max(1, guests - 1))}
            aria-label="Decrease guests"
            className="w-9 h-9 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] disabled:opacity-35 flex items-center justify-center text-[#0F141C] cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>

          <span className="w-6 text-center text-sm font-medium text-[#0F141C]">
            {guests}
          </span>

          <button
            type="button"
            disabled={guests >= Math.max(maxCapacity, 8)}
            onClick={() =>
              onChange(Math.min(Math.max(maxCapacity, 8), guests + 1))
            }
            aria-label="Increase guests"
            className="w-9 h-9 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] disabled:opacity-35 flex items-center justify-center text-[#0F141C] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {guests > maxCapacity && (
        <p className="text-xs text-[#C49552]">
          Individual rooms accommodate up to {maxCapacity} guests.
        </p>
      )}

      <div className="pt-3 border-t border-[#E7E8EB] flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-xs font-medium cursor-pointer"
        >
          Apply
        </button>
      </div>
    </motion.div>
  );
}
