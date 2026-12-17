"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { RoomFilterState } from "./rooms-utils";

export interface FilterChip {
  key: string;
  label: string;
  onRemove: () => void;
}

interface ActiveFiltersProps {
  filters: RoomFilterState;
  onUpdate: (updater: (prev: RoomFilterState) => RoomFilterState) => void;
  onClearNonDateFilters: () => void;
}

export function buildFilterChips(
  filters: RoomFilterState,
  onUpdate: (updater: (prev: RoomFilterState) => RoomFilterState) => void
): FilterChip[] {
  const chips: FilterChip[] = [];

  if (filters.q.trim()) {
    chips.push({
      key: "q",
      label: `"${filters.q.trim()}"`,
      onRemove: () => onUpdate((p) => ({ ...p, q: "" })),
    });
  }

  if (filters.minPrice !== null || filters.maxPrice !== null) {
    const label =
      filters.minPrice !== null && filters.maxPrice !== null
        ? `$${filters.minPrice}–$${filters.maxPrice}`
        : filters.maxPrice !== null
        ? `Under $${filters.maxPrice}`
        : `From $${filters.minPrice}`;
    chips.push({
      key: "price",
      label,
      onRemove: () =>
        onUpdate((p) => ({ ...p, minPrice: null, maxPrice: null })),
    });
  }

  filters.capacities.forEach((cap) => {
    chips.push({
      key: `cap-${cap}`,
      label: cap >= 4 ? "4+ Guests" : `${cap} ${cap === 1 ? "Guest" : "Guests"}`,
      onRemove: () =>
        onUpdate((p) => ({
          ...p,
          capacities: p.capacities.filter((c) => c !== cap),
        })),
    });
  });

  filters.roomTypes.forEach((rt) => {
    chips.push({
      key: `rt-${rt}`,
      label: rt,
      onRemove: () =>
        onUpdate((p) => ({
          ...p,
          roomTypes: p.roomTypes.filter((x) => x !== rt),
        })),
    });
  });

  filters.bedTypes.forEach((bt) => {
    chips.push({
      key: `bt-${bt}`,
      label: bt,
      onRemove: () =>
        onUpdate((p) => ({
          ...p,
          bedTypes: p.bedTypes.filter((x) => x !== bt),
        })),
    });
  });

  filters.views.forEach((vw) => {
    chips.push({
      key: `vw-${vw}`,
      label: vw,
      onRemove: () =>
        onUpdate((p) => ({
          ...p,
          views: p.views.filter((x) => x !== vw),
        })),
    });
  });

  filters.amenities.forEach((am) => {
    chips.push({
      key: `am-${am}`,
      label: am,
      onRemove: () =>
        onUpdate((p) => ({
          ...p,
          amenities: p.amenities.filter((x) => x !== am),
        })),
    });
  });

  if (filters.minRating !== null) {
    chips.push({
      key: "rating",
      label: `${filters.minRating}+ Rating`,
      onRemove: () => onUpdate((p) => ({ ...p, minRating: null })),
    });
  }

  if (filters.onlySaved) {
    chips.push({
      key: "saved",
      label: "Saved Rooms",
      onRemove: () => onUpdate((p) => ({ ...p, onlySaved: false })),
    });
  }

  return chips;
}

export function ActiveFilters({
  filters,
  onUpdate,
  onClearNonDateFilters,
}: ActiveFiltersProps) {
  const chips = buildFilterChips(filters, onUpdate);
  if (chips.length === 0) return null;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <AnimatePresence mode="popLayout">
        {chips.map((chip) => (
          <motion.button
            key={chip.key}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            type="button"
            onClick={chip.onRemove}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] hover:border-[#0F141C]/30 text-xs font-medium text-[#0F141C] cursor-pointer"
          >
            <span>{chip.label}</span>
            <X className="w-3 h-3 text-[#53616B]" />
          </motion.button>
        ))}
      </AnimatePresence>

      <button
        type="button"
        onClick={onClearNonDateFilters}
        className="shrink-0 px-3 py-1.5 text-xs font-medium text-[#53616B] hover:text-[#0F141C] underline cursor-pointer"
      >
        Clear All
      </button>
    </div>
  );
}
