"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { MapPin } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";
import {
  TREK_HERO_WAYPOINTS,
  TREK_SCHEMATIC_PATH,
  type TrekHeroWaypoint,
} from "./trek-hero-data";

interface InteractiveTrekRouteProps {
  scrollProgress: MotionValue<number>;
  selectedWaypoint: TrekHeroWaypoint | null;
  onSelectWaypoint: (waypoint: TrekHeroWaypoint | null) => void;
  onJumpToStep?: (stepId: string) => void;
}

const KEY_LABELED_IDS = new Set([
  "pokhara",
  "ghorepani",
  "chhomrong",
  "mbc",
  "abc",
]);

export function InteractiveTrekRoute({
  scrollProgress,
  selectedWaypoint,
  onSelectWaypoint,
  onJumpToStep,
}: InteractiveTrekRouteProps) {
  const shouldReduceMotion = useReducedMotion();

  // Separate scroll-linked golden highlight path (zero conflict with load draw on base path)
  const goldenPathLength = useTransform(scrollProgress, (v) =>
    shouldReduceMotion ? 1 : Math.min(1, 0.12 + v * 0.88)
  );

  const activePoint =
    selectedWaypoint ?? TREK_HERO_WAYPOINTS[TREK_HERO_WAYPOINTS.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.7,
        delay: shouldReduceMotion ? 0 : 0.95,
        ease: EASE,
      }}
      className="w-full"
    >
      {/* DESKTOP & LARGE TABLET SCHEMATIC ROUTE (>= lg) */}
      <div className="hidden lg:block w-full max-w-[620px]">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/65">
            Schematic Itinerary · Pokhara to 4,130m
          </span>
          <span className="text-[11px] text-white/50">
            Hover or click stops to inspect
          </span>
        </div>

        {/* Active Waypoint Inspection Popover / Strip above path */}
        <div className="min-h-[78px] mb-2 flex items-end">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activePoint.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="w-full rounded-2xl border border-white/15 bg-[#091018]/78 backdrop-blur-md px-4 py-3 text-left"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-[#E2B46D] shrink-0" />
                  <span className="text-[14px] font-medium text-white truncate">
                    {activePoint.name}
                  </span>
                  <span className="text-[11.5px] text-white/55 shrink-0">
                    · {activePoint.dayLabel}
                  </span>
                </div>
                <span className="text-[13px] font-semibold text-[#E2B46D] tabular-nums shrink-0">
                  {activePoint.elevation.toLocaleString("en-US")} m
                </span>
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.45] text-white/75 line-clamp-2">
                {activePoint.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SVG Schematic Route & Overlaid Accessible Dots */}
        <div className="relative w-full aspect-[600/210] select-none">
          <svg
            viewBox="0 0 600 210"
            fill="none"
            aria-label="Schematic itinerary path from Pokhara to Annapurna Base Camp"
            className="w-full h-full overflow-visible"
          >
            {/* Subtle Altitude Reference Lines */}
            <line
              x1="20"
              y1="26"
              x2="582"
              y2="26"
              stroke="rgba(255,255,255,0.09)"
              strokeDasharray="2 4"
            />
            <line
              x1="20"
              y1="108"
              x2="582"
              y2="108"
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="2 4"
            />
            <line
              x1="20"
              y1="184"
              x2="582"
              y2="184"
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="2 4"
            />

            {/* Progressive Base Dashed Route Draw (1000-2000ms) */}
            <motion.path
              d={TREK_SCHEMATIC_PATH}
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="1.75"
              strokeDasharray="4 5"
              strokeLinecap="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 1.0,
                delay: shouldReduceMotion ? 0 : 1.0,
                ease: EASE,
              }}
            />

            {/* Scroll-Linked Golden Route Overlay */}
            <motion.path
              d={TREK_SCHEMATIC_PATH}
              stroke="#E2B46D"
              strokeWidth="2.25"
              strokeLinecap="round"
              style={{ pathLength: goldenPathLength }}
            />
          </svg>

          {/* Interactive Marker Nodes positioned cleanly over SVG stops */}
          {TREK_HERO_WAYPOINTS.map((wp, idx) => {
            const isSelected = activePoint.id === wp.id;
            const showLabel = KEY_LABELED_IDS.has(wp.id) || isSelected;
            const leftPct = `${(wp.x / 600) * 100}%`;
            const topPct = `${(wp.y / 210) * 100}%`;

            return (
              <motion.div
                key={wp.id}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.35,
                  delay: shouldReduceMotion ? 0 : 1.05 + idx * 0.11,
                  ease: EASE,
                }}
                style={{ left: leftPct, top: topPct }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onMouseEnter={() => onSelectWaypoint(wp)}
                  onFocus={() => onSelectWaypoint(wp)}
                  onClick={() => {
                    onSelectWaypoint(wp);
                    if (wp.stepAnchor && onJumpToStep) {
                      onJumpToStep(wp.stepAnchor);
                    }
                  }}
                  aria-label={`${wp.name}, ${wp.elevation} metres, ${wp.dayLabel}`}
                  aria-pressed={isSelected}
                  className="group relative flex items-center justify-center w-9 h-9 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B46D]"
                >
                  {/* Soft pulse/glow halo when active */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute w-6 h-6 rounded-full bg-[#E2B46D]/25 border border-[#E2B46D]/60"
                    />
                  )}
                  <span
                    className={`relative z-10 rounded-full transition-all duration-200 ${
                      wp.id === "abc"
                        ? "w-3 h-3 border-2 border-[#091018] bg-[#E2B46D]"
                        : isSelected
                          ? "w-3 h-3 border-2 border-[#091018] bg-[#E2B46D]"
                          : "w-2 h-2 bg-white group-hover:scale-125 group-hover:bg-[#E2B46D]"
                    }`}
                  />
                </button>

                {showLabel && (
                  <span
                    className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-7 whitespace-nowrap text-[10.5px] font-medium tracking-tight transition-colors ${
                      isSelected ? "text-[#E2B46D]" : "text-white/70"
                    }`}
                  >
                    {wp.shortName}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* MOBILE & TABLET SIMPLIFIED ROUTE (< lg) */}
      <div className="lg:hidden space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
            Schematic Route · Tap a stop
          </span>
          <span className="text-[11px] font-semibold text-[#E2B46D] tabular-nums">
            {activePoint.elevation.toLocaleString("en-US")} m
          </span>
        </div>

        {/* Horizontal Interactive Stop Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {TREK_HERO_WAYPOINTS.map((wp) => {
            const isSelected = activePoint.id === wp.id;
            return (
              <button
                key={`mob-${wp.id}`}
                type="button"
                onClick={() => onSelectWaypoint(wp)}
                aria-pressed={isSelected}
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full border text-[12px] font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[#E2B46D] bg-[#E2B46D] text-[#091018]"
                    : "border-white/20 bg-white/10 text-white/85 hover:bg-white/15"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span>{wp.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Active Stop Card */}
        <div className="rounded-xl border border-white/15 bg-[#091018]/75 backdrop-blur-md px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13.5px] font-medium text-white">
              {activePoint.name}
            </span>
            <span className="text-[11.5px] font-medium text-[#E2B46D]">
              {activePoint.dayLabel}
            </span>
          </div>
          <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
            {activePoint.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
