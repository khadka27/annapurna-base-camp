"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { RoomItem, BookingRecord } from "@/context/CmsContext";
import { X, Check, Star } from "lucide-react";
import { PriceRangeSlider } from "./PriceRangeSlider";
import {
  RoomFilterState,
  extractBedType,
  extractRoomType,
  filterAndSortRooms,
} from "./rooms-utils";
import { EASE } from "@/components/animations/motion-config";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  rooms: RoomItem[];
  bookings: BookingRecord[];
  filters: RoomFilterState;
  savedIds: string[];
  onApply: (next: RoomFilterState) => void;
  onClearAll: () => void;
}

export function FilterDrawer({
  open,
  onClose,
  rooms,
  bookings,
  filters,
  savedIds,
  onApply,
  onClearAll,
}: FilterDrawerProps) {
  const [draft, setDraft] = useState<RoomFilterState>(filters);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (open) setDraft(filters);
  }, [open, filters]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const {
    absMinPrice,
    absMaxPrice,
    availableCapacities,
    availableRoomTypes,
    availableBedTypes,
    availableAmenities,
    availableViews,
    hasRatings,
  } = useMemo(() => {
    if (rooms.length === 0) {
      return {
        absMinPrice: 0,
        absMaxPrice: 500,
        availableCapacities: [],
        availableRoomTypes: [],
        availableBedTypes: [],
        availableAmenities: [],
        availableViews: [],
        hasRatings: false,
      };
    }

    const prices = rooms.map((r) => r.pricePerNight);
    const caps = Array.from(
      new Set(rooms.map((r) => (r.capacity >= 4 ? 4 : r.capacity)))
    ).sort((a, b) => a - b);
    const types = Array.from(new Set(rooms.map(extractRoomType)));
    const beds = Array.from(new Set(rooms.map(extractBedType)));
    const amSet = new Set<string>();
    rooms.forEach((r) => r.amenities.forEach((a) => amSet.add(a)));
    const viewsSet = new Set<string>();
    rooms.forEach((r) => {
      if (r.view && r.view.trim()) viewsSet.add(r.view.trim());
    });
    const ratingsExist = rooms.some((r) => typeof r.rating === "number" && r.rating > 0);

    return {
      absMinPrice: Math.min(...prices),
      absMaxPrice: Math.max(...prices),
      availableCapacities: caps,
      availableRoomTypes: types,
      availableBedTypes: beds,
      availableAmenities: Array.from(amSet),
      availableViews: Array.from(viewsSet),
      hasRatings: ratingsExist,
    };
  }, [rooms]);

  const previewCount = useMemo(
    () => filterAndSortRooms(rooms, bookings, draft, savedIds).length,
    [rooms, bookings, draft, savedIds]
  );

  const toggleArr = <T,>(arr: T[], val: T): T[] =>
    arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];

  const handleClearDraft = () => {
    setDraft((prev) => ({
      ...prev,
      minPrice: null,
      maxPrice: null,
      capacities: [],
      roomTypes: [],
      bedTypes: [],
      amenities: [],
      views: [],
      minRating: null,
      availabilityTab: "all",
      onlySaved: false,
    }));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0E1422]/55 backdrop-blur-sm flex items-end md:items-stretch md:justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Room Filters"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { x: "100%", opacity: 0.8 }
            }
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { x: "100%", opacity: 0.8 }
            }
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full md:max-w-[460px] h-[88svh] md:h-full bg-white rounded-t-[24px] md:rounded-none shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E7E8EB] flex items-center justify-between">
              <h2 className="text-lg font-medium text-[#0F141C]">Filters</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="w-9 h-9 rounded-full hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {/* Price Range */}
              {absMaxPrice > absMinPrice && (
                <PriceRangeSlider
                  absMin={absMinPrice}
                  absMax={absMaxPrice}
                  minVal={draft.minPrice ?? absMinPrice}
                  maxVal={draft.maxPrice ?? absMaxPrice}
                  onChange={(min, max) =>
                    setDraft((p) => ({
                      ...p,
                      minPrice: min <= absMinPrice ? null : min,
                      maxPrice: max >= absMaxPrice ? null : max,
                    }))
                  }
                  onReset={() =>
                    setDraft((p) => ({ ...p, minPrice: null, maxPrice: null }))
                  }
                />
              )}

              {/* Availability */}
              <div className="space-y-3 pt-6 border-t border-[#E7E8EB]">
                <span className="text-sm font-medium text-[#0F141C] block">
                  Availability
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "all" as const, label: "All rooms" },
                    {
                      id: "available" as const,
                      label:
                        draft.checkIn && draft.checkOut
                          ? "Available for selected dates"
                          : "Available now",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({ ...p, availabilityTab: opt.id }))
                      }
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        draft.availabilityTab === opt.id
                          ? "bg-[#1B2236] border-[#1B2236] text-white"
                          : "bg-white border-[#E7E8EB] text-[#0F141C] hover:bg-[#F7F8FA]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  {savedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({ ...p, onlySaved: !p.onlySaved }))
                      }
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        draft.onlySaved
                          ? "bg-[#1B2236] border-[#1B2236] text-white"
                          : "bg-white border-[#E7E8EB] text-[#0F141C] hover:bg-[#F7F8FA]"
                      }`}
                    >
                      Saved ({savedIds.length})
                    </button>
                  )}
                </div>
              </div>

              {/* Guest Capacity */}
              {availableCapacities.length > 1 && (
                <div className="space-y-3 pt-6 border-t border-[#E7E8EB]">
                  <span className="text-sm font-medium text-[#0F141C] block">
                    Guest Capacity
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {availableCapacities.map((cap) => {
                      const active = draft.capacities.includes(cap);
                      return (
                        <button
                          key={cap}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              capacities: toggleArr(p.capacities, cap),
                            }))
                          }
                          className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#1B2236] border-[#1B2236] text-white"
                              : "bg-white border-[#E7E8EB] text-[#0F141C] hover:bg-[#F7F8FA]"
                          }`}
                        >
                          {cap >= 4
                            ? "4+ guests"
                            : `${cap} ${cap === 1 ? "guest" : "guests"}`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Room Type */}
              {availableRoomTypes.length > 1 && (
                <div className="space-y-3 pt-6 border-t border-[#E7E8EB]">
                  <span className="text-sm font-medium text-[#0F141C] block">
                    Room Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {availableRoomTypes.map((rt) => {
                      const active = draft.roomTypes.includes(rt);
                      return (
                        <button
                          key={rt}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              roomTypes: toggleArr(p.roomTypes, rt),
                            }))
                          }
                          className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#1B2236] border-[#1B2236] text-white"
                              : "bg-white border-[#E7E8EB] text-[#0F141C] hover:bg-[#F7F8FA]"
                          }`}
                        >
                          {rt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bed Type */}
              {availableBedTypes.length > 1 && (
                <div className="space-y-3 pt-6 border-t border-[#E7E8EB]">
                  <span className="text-sm font-medium text-[#0F141C] block">
                    Bed Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {availableBedTypes.map((bt) => {
                      const active = draft.bedTypes.includes(bt);
                      return (
                        <button
                          key={bt}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              bedTypes: toggleArr(p.bedTypes, bt),
                            }))
                          }
                          className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#1B2236] border-[#1B2236] text-white"
                              : "bg-white border-[#E7E8EB] text-[#0F141C] hover:bg-[#F7F8FA]"
                          }`}
                        >
                          {bt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Room View */}
              {availableViews.length > 0 && (
                <div className="space-y-3 pt-6 border-t border-[#E7E8EB]">
                  <span className="text-sm font-medium text-[#0F141C] block">
                    Mountain View
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {availableViews.map((vw) => {
                      const active = draft.views.includes(vw);
                      return (
                        <button
                          key={vw}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              views: toggleArr(p.views, vw),
                            }))
                          }
                          className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer text-left ${
                            active
                              ? "bg-[#1B2236] border-[#1B2236] text-white"
                              : "bg-white border-[#E7E8EB] text-[#0F141C] hover:bg-[#F7F8FA]"
                          }`}
                        >
                          {vw}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Amenities (AND logic) */}
              {availableAmenities.length > 0 && (
                <div className="space-y-3 pt-6 border-t border-[#E7E8EB]">
                  <span className="text-sm font-medium text-[#0F141C] block">
                    Amenities
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {availableAmenities.map((am) => {
                      const active = draft.amenities.includes(am);
                      return (
                        <button
                          key={am}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              amenities: toggleArr(p.amenities, am),
                            }))
                          }
                          className="flex items-center justify-between py-2 text-left text-sm text-[#0F141C] cursor-pointer"
                        >
                          <span>{am}</span>
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                              active
                                ? "bg-[#1B2236] border-[#1B2236] text-white"
                                : "border-[#CBD5DC] bg-white"
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Rating */}
              {hasRatings && (
                <div className="space-y-3 pt-6 border-t border-[#E7E8EB]">
                  <span className="text-sm font-medium text-[#0F141C] block">
                    Minimum Rating
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[4.5, 4.8, 4.9].map((r) => {
                      const active = draft.minRating === r;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              minRating: active ? null : r,
                            }))
                          }
                          className={`px-4 py-2 rounded-full text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            active
                              ? "bg-[#1B2236] border-[#1B2236] text-white"
                              : "bg-white border-[#E7E8EB] text-[#0F141C] hover:bg-[#F7F8FA]"
                          }`}
                        >
                          <Star className="w-3.5 h-3.5 fill-[#C49552] text-[#C49552]" />
                          <span>{r}+</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-[#E7E8EB] bg-white flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  handleClearDraft();
                  onClearAll();
                }}
                className="text-sm font-medium text-[#53616B] hover:text-[#0F141C] underline cursor-pointer"
              >
                Clear All
              </button>

              <button
                type="button"
                onClick={() => {
                  onApply(draft);
                  onClose();
                }}
                className="px-7 py-3 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Show {previewCount} {previewCount === 1 ? "Room" : "Rooms"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
