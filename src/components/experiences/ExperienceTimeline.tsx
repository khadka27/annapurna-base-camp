"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";
import type { HeroExperienceMoment, TimeOfDayId } from "./experience-hero-data";

interface ExperienceTimelineProps {
  moments: HeroExperienceMoment[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

const ICONS: Record<TimeOfDayId, React.ComponentType<{ className?: string }>> =
  {
    sunrise: Sunrise,
    afternoon: Sun,
    evening: Sunset,
    night: Moon,
  };

export function ExperienceTimeline({
  moments,
  activeIndex,
  onSelect,
}: ExperienceTimelineProps) {
  const shouldReduceMotion = useReducedMotion();
  const progressRatio =
    moments.length > 1 ? activeIndex / (moments.length - 1) : 1;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.0, ease: EASE }}
      className="relative w-full"
    >
      {/* Desktop & Tablet Horizontal Connected Timeline Line */}
      <div
        aria-hidden="true"
        className="hidden sm:block relative h-[2px] w-full bg-white/25 rounded-full mb-5 overflow-visible"
      >
        <motion.div
          className="h-full bg-white rounded-full origin-left"
          animate={{ scaleX: Math.max(0.06, progressRatio) }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: EASE }
          }
        />
      </div>

      {/* Four Timeline Items */}
      <div
        role="tablist"
        aria-label="Time of day at Annapurna Base Camp"
        className="grid grid-cols-4 gap-2 sm:gap-6 relative"
      >
        {moments.map((moment, idx) => {
          const isActive = idx === activeIndex;
          const Icon = ICONS[moment.id];

          return (
            <button
              key={moment.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(idx)}
              className={`group relative text-left min-h-[48px] py-2 sm:py-1 transition-opacity duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg ${
                isActive ? "opacity-100" : "opacity-60 hover:opacity-90"
              }`}
            >
              {/* Animated Circular Marker sitting on connecting line (Desktop/Tablet) */}
              {isActive && (
                <motion.span
                  layoutId="experiences-hero-timeline-dot"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 260, damping: 26 }
                  }
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-[25px] left-2 w-2.5 h-2.5 rounded-full bg-white ring-4 ring-white/25"
                />
              )}

              {/* Mobile compact active underline */}
              {isActive && (
                <motion.span
                  layoutId="experiences-hero-timeline-mobile-bar"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 260, damping: 26 }
                  }
                  aria-hidden="true"
                  className="sm:hidden absolute top-0 left-0 right-0 h-[2px] bg-white rounded-full"
                />
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 pt-1 sm:pt-0">
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    isActive
                      ? "text-[#E9A34A] scale-110"
                      : "text-white/80 group-hover:text-white"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-[0.08em] text-white/75 tabular-nums hidden sm:block">
                    {moment.time}
                  </p>
                  <p className="text-[12.5px] sm:text-[15px] font-medium text-white truncate">
                    {moment.label}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
