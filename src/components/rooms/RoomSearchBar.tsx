"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  Calendar,
  Users,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { RoomDatePicker } from "./RoomDatePicker";
import { GuestSelector } from "./GuestSelector";
import {
  formatShortDate,
  calculateNights,
  addDaysToStr,
} from "./rooms-utils";
import { EASE } from "@/components/animations/motion-config";

interface RoomSearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  checkIn: string;
  checkOut: string;
  onDatesChange: (checkIn: string, checkOut: string) => void;
  guests: number;
  maxCapacity: number;
  onGuestsChange: (guests: number) => void;
  onSearchSubmit: () => void;
  onOpenFilters: () => void;
  activeFilterCount: number;
  embeddedInHero?: boolean;
  openCheckInSignal?: number;
}

export function RoomSearchBar({
  query,
  onQueryChange,
  checkIn,
  checkOut,
  onDatesChange,
  guests,
  maxCapacity,
  onGuestsChange,
  onSearchSubmit,
  onOpenFilters,
  activeFilterCount,
  embeddedInHero = false,
  openCheckInSignal = 0,
}: RoomSearchBarProps) {
  const [localInput, setLocalInput] = useState(query);
  const [dateOpen, setDateOpen] = useState(false);
  const [activePicker, setActivePicker] = useState<"checkIn" | "checkOut">(
    "checkIn"
  );
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const barWrapperRef = useRef<HTMLDivElement | null>(null);
  const searchAreaRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setLocalInput(query);
  }, [query]);

  // Open check-in calendar when triggered from hero "Check Availability" action
  useEffect(() => {
    if (!openCheckInSignal) return;
    barWrapperRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    setActivePicker("checkIn");
    setDateOpen(true);
    setGuestsOpen(false);
  }, [openCheckInSignal]);

  // 300ms debounced search
  useEffect(() => {
    const t = setTimeout(() => {
      if (localInput !== query) {
        onQueryChange(localInput);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [localInput, query, onQueryChange]);

  // Close popovers on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (
        searchAreaRef.current &&
        !searchAreaRef.current.contains(e.target as Node)
      ) {
        setDateOpen(false);
        setGuestsOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // Sticky toolbar visibility when scrolling past main bar
  useEffect(() => {
    const el = barWrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 80);
      },
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleSelectDate = (dateStr: string) => {
    if (activePicker === "checkIn") {
      const nextOut =
        !checkOut || dateStr >= checkOut ? addDaysToStr(dateStr, 1) : checkOut;
      onDatesChange(dateStr, nextOut);
      setActivePicker("checkOut");
    } else {
      if (!checkIn || dateStr > checkIn) {
        onDatesChange(checkIn || addDaysToStr(dateStr, -1), dateStr);
        setDateOpen(false);
      } else {
        onDatesChange(dateStr, addDaysToStr(dateStr, 1));
        setActivePicker("checkOut");
      }
    }
  };

  const hasDates = Boolean(checkIn && checkOut);
  const nights = hasDates ? calculateNights(checkIn, checkOut) : 0;

  return (
    <>
      {/* Floating Reservation & Keyword Search Bar */}
      <div
        ref={barWrapperRef}
        className={
          embeddedInHero
            ? "relative z-30 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20"
            : "relative z-30 -mt-10 sm:-mt-12 px-5 sm:px-8"
        }
      >
        <motion.div
          ref={searchAreaRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className={`relative w-full ${
            embeddedInHero ? "" : "max-w-[1280px] mx-auto"
          } bg-white rounded-[20px] border border-[#E7E8EB] shadow-[0_20px_50px_-14px_rgba(15,20,28,0.1)]`}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDateOpen(false);
              setGuestsOpen(false);
              onSearchSubmit();
            }}
            className="flex flex-col lg:flex-row lg:items-center lg:min-h-[96px] p-3 sm:p-4 lg:p-3 gap-3 lg:gap-0"
          >
            {/* 1. Search Rooms */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
              className="flex-[1.35] px-3 sm:px-4 py-1.5 flex items-center gap-3 min-w-0"
            >
              <Search className="w-4 h-4 text-[#53616B] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="room-keyword-search"
                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#53616B]"
                >
                  Search Rooms
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="room-keyword-search"
                    type="text"
                    value={localInput}
                    onChange={(e) => setLocalInput(e.target.value)}
                    placeholder="Search rooms, views or amenities..."
                    className="w-full text-sm sm:text-[15px] font-medium text-[#0F141C] placeholder:text-[#8B919B] bg-transparent focus:outline-none py-0.5"
                  />
                  {localInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setLocalInput("");
                        onQueryChange("");
                      }}
                      aria-label="Clear search"
                      className="p-1 rounded-full hover:bg-[#F2F3F5] text-[#8B919B] hover:text-[#0F141C] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            <div className="hidden lg:block w-px h-10 bg-[#E7E8EB] shrink-0" />

            {/* 2 & 3. Check-in & Check-out */}
            <div className="grid grid-cols-2 lg:flex lg:flex-[1.3] divide-x divide-[#E7E8EB] border-t lg:border-t-0 border-[#E7E8EB] pt-2 lg:pt-0">
              <motion.button
                type="button"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
                onClick={() => {
                  setActivePicker("checkIn");
                  setDateOpen(true);
                  setGuestsOpen(false);
                }}
                className="flex-1 px-3 sm:px-5 py-2 text-left rounded-xl hover:bg-[#F7F8FA] transition-colors cursor-pointer min-h-[48px]"
              >
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#53616B]">
                  <Calendar className="w-3.5 h-3.5" />
                  Check-in
                </span>
                <span className="block text-sm sm:text-[15px] font-medium text-[#0F141C] mt-0.5">
                  {checkIn ? formatShortDate(checkIn) : "Add date"}
                </span>
              </motion.button>

              <motion.button
                type="button"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
                onClick={() => {
                  setActivePicker("checkOut");
                  setDateOpen(true);
                  setGuestsOpen(false);
                }}
                className="flex-1 px-3 sm:px-5 py-2 text-left rounded-xl hover:bg-[#F7F8FA] transition-colors cursor-pointer min-h-[48px]"
              >
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#53616B]">
                  <Calendar className="w-3.5 h-3.5" />
                  Check-out
                </span>
                <span className="block text-sm sm:text-[15px] font-medium text-[#0F141C] mt-0.5">
                  {checkOut ? (
                    <>
                      {formatShortDate(checkOut)}{" "}
                      <span className="text-xs text-[#8B919B] font-normal">
                        ({nights}N)
                      </span>
                    </>
                  ) : (
                    "Add date"
                  )}
                </span>
              </motion.button>
            </div>

            <div className="hidden lg:block w-px h-10 bg-[#E7E8EB] shrink-0" />

            {/* 4. Guests */}
            <motion.button
              type="button"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
              onClick={() => {
                setGuestsOpen((v) => !v);
                setDateOpen(false);
              }}
              className="lg:flex-[0.8] px-3 sm:px-5 py-2 text-left rounded-xl hover:bg-[#F7F8FA] transition-colors cursor-pointer border-t lg:border-t-0 border-[#E7E8EB] min-h-[48px]"
            >
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#53616B]">
                <Users className="w-3.5 h-3.5" />
                Guests
              </span>
              <span className="block text-sm sm:text-[15px] font-medium text-[#0F141C] mt-0.5">
                {guests} {guests === 1 ? "Guest" : "Guests"}
              </span>
            </motion.button>

            {/* 5. Search Button */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
              className="lg:pl-2 shrink-0"
            >
              <button
                type="submit"
                className="w-full lg:w-auto h-[54px] lg:h-[60px] px-7 rounded-2xl bg-[#1B2236] hover:bg-[#0E1422] text-white text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Check Availability
              </button>
            </motion.div>
          </form>

          {dateOpen && (
            <RoomDatePicker
              checkIn={checkIn}
              checkOut={checkOut}
              activePicker={activePicker}
              setActivePicker={setActivePicker}
              onSelectDate={handleSelectDate}
              onClearDates={() => onDatesChange("", "")}
              onClose={() => setDateOpen(false)}
            />
          )}

          <AnimatePresence>
            {guestsOpen && (
              <GuestSelector
                guests={guests}
                maxCapacity={maxCapacity}
                onChange={onGuestsChange}
                onClose={() => setGuestsOpen(false)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Compact Sticky Search Toolbar below FloatingNavbar when scrolled */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed top-[78px] inset-x-0 z-40 px-4 sm:px-6 pointer-events-none flex justify-center"
          >
            <div className="pointer-events-auto w-full max-w-[920px] rounded-full bg-white/95 backdrop-blur-md border border-[#E7E8EB] shadow-[0_12px_32px_-12px_rgba(15,20,28,0.14)] px-4 sm:px-5 py-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  barWrapperRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                }}
                className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-[#0F141C] min-w-0 truncate cursor-pointer text-left"
              >
                <Search className="w-3.5 h-3.5 text-[#53616B] shrink-0" />
                <span className="font-medium truncate">
                  {query ? `"${query}"` : "All Rooms"}
                </span>
                <span className="text-[#E7E8EB]">|</span>
                <span className="text-[#53616B] shrink-0">
                  {hasDates
                    ? `${formatShortDate(checkIn)} – ${formatShortDate(checkOut)}`
                    : "Any dates"}
                </span>
                <span className="hidden sm:inline text-[#E7E8EB]">|</span>
                <span className="hidden sm:inline text-[#53616B] shrink-0">
                  {guests} {guests === 1 ? "Guest" : "Guests"}
                </span>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    barWrapperRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full bg-[#F7F8FA] hover:bg-[#E7E8EB]/60 text-xs font-medium text-[#0F141C] cursor-pointer"
                >
                  Edit Search
                </button>
                <button
                  type="button"
                  onClick={onOpenFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1B2236] text-white text-xs font-medium cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-white text-[#0F141C] text-[10px] font-semibold leading-none">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
