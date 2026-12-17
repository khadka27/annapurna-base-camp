"use client";

import React, { useEffect, useState } from "react";
import {
  animate,
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { EASE } from "@/components/animations/motion-config";
import type { TrekHeroWaypoint } from "./trek-hero-data";

interface ElevationIndicatorProps {
  scrollProgress: MotionValue<number>;
  activeWaypoint: TrekHeroWaypoint | null;
}

const ELEVATION_TICKS = [
  { meters: "4,130m", label: "ABC", highlight: true },
  { meters: "3,200m", label: "Deurali", highlight: false },
  { meters: "2,170m", label: "Chhomrong", highlight: false },
  { meters: "820m", label: "Pokhara", highlight: false },
];

export function ElevationIndicator({
  scrollProgress,
  activeWaypoint,
}: ElevationIndicatorProps) {
  const shouldReduceMotion = useReducedMotion();
  const [introMeters, setIntroMeters] = useState(4130);

  // Initial ascent counter animation 820 -> 4,130 (800-1600ms documentary window)
  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }
    const controls = animate(820, 4130, {
      duration: 0.9,
      delay: 0.75,
      ease: EASE,
      onUpdate: (latest) => setIntroMeters(Math.round(latest)),
    });
    return () => controls.stop();
  }, [shouldReduceMotion]);

  // Scroll-driven marker vertical position along the 150px rail (from 820m near bottom -> 4,130m near top)
  const markerY = useTransform(scrollProgress, (v) =>
    shouldReduceMotion ? 0 : 124 - Math.min(Math.max(v, 0), 1) * 124
  );

  const displayElevation = activeWaypoint
    ? activeWaypoint.elevation
    : introMeters;
  const displayName = activeWaypoint
    ? activeWaypoint.name
    : "Annapurna Base Camp";

  return (
    <motion.aside
      aria-label="Schematic ascent profile from 820m to 4,130m"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.7,
        delay: shouldReduceMotion ? 0 : 0.75,
        ease: EASE,
      }}
      className="flex flex-col items-start lg:items-end text-left lg:text-right select-none"
    >
      <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#E2B46D]">
        Route Elevation Profile
      </span>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-[36px] sm:text-[44px] xl:text-[52px] font-medium leading-none tracking-[-0.04em] text-white tabular-nums">
          {displayElevation.toLocaleString("en-US")}
        </span>
        <span className="text-[16px] sm:text-[18px] font-medium text-[#E2B46D]">
          m
        </span>
      </div>

      <p className="mt-1 text-[13.5px] font-medium text-white/90">
        {displayName}
      </p>
      <p className="mt-0.5 text-[11px] text-white/55">
        Schematic ascent · 820m → 4,130m
      </p>

      {/* Desktop Vertical Altitude Scale */}
      <div className="hidden lg:flex items-center gap-4 mt-5 pr-1">
        <div className="flex flex-col justify-between h-[136px] text-[11px] font-medium tabular-nums text-white/60">
          {ELEVATION_TICKS.map((tick) => (
            <div key={tick.meters} className="flex items-center justify-end gap-2">
              <span className={tick.highlight ? "text-[#E2B46D]" : "text-white/55"}>
                {tick.label}
              </span>
              <span className={tick.highlight ? "text-white font-semibold" : ""}>
                {tick.meters}
              </span>
            </div>
          ))}
        </div>

        {/* Thin Vertical Measurement Line + Scroll-Linked Circular Indicator */}
        <div className="relative w-3 h-[136px] flex justify-center">
          <div className="w-px h-full bg-white/25" />

          {/* Top 4,130m Golden Summit Pin */}
          <span
            aria-hidden="true"
            className="absolute top-0 w-2 h-2 rounded-full bg-[#E2B46D] -translate-y-1/2"
          />

          {/* Scroll-driven active location marker */}
          <motion.span
            aria-hidden="true"
            style={{ y: markerY }}
            className="absolute top-0 w-3 h-3 rounded-full border-2 border-[#E2B46D] bg-[#0B121B] shadow-[0_0_0_4px_rgba(226,180,109,0.18)]"
          />
        </div>
      </div>
    </motion.aside>
  );
}
