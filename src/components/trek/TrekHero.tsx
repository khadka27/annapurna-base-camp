"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  Clock,
  Compass,
  Flag,
  Gauge,
  MapPin,
  Mountain,
} from "lucide-react";
import { EASE } from "@/components/animations/motion-config";
import { ElevationIndicator } from "./hero/ElevationIndicator";
import { InteractiveTrekRoute } from "./hero/InteractiveTrekRoute";
import type { TrekHeroWaypoint } from "./hero/trek-hero-data";

const EXPEDITION_FACTS = [
  {
    icon: Clock,
    label: "Duration",
    value: "10 Days",
  },
  {
    icon: Mountain,
    label: "Maximum Elevation",
    value: "4,130 m",
  },
  {
    icon: MapPin,
    label: "Starting Point",
    value: "Pokhara",
  },
  {
    icon: Flag,
    label: "Destination",
    value: "Annapurna Base Camp",
  },
  {
    icon: Gauge,
    label: "Difficulty",
    value: "Moderate",
  },
] as const;

export function TrekHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [selectedWaypoint, setSelectedWaypoint] =
    useState<TrekHeroWaypoint | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.75,
  });

  // Coordinated parallax speeds: sky slow, peaks medium, typography recedes behind foreground ridge
  const skyLayerY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * 48
  );
  const mountainLayerY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * 110
  );
  const mountainLayerScale = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 1 : 1 + v * 0.08
  );
  const headingY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * 92
  );
  const headingOpacity = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 1 : Math.max(0.18, 1 - v * 1.15)
  );
  const foregroundRidgeY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * -56
  );
  const bottomStripY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * -24
  );

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToStep = useCallback((stepId: string) => {
    const el = document.getElementById(stepId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[85svh] lg:min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#081018] text-white pt-[98px] sm:pt-[110px] lg:pt-[118px]"
    >
      {/* LAYER 1 & 2: Full-bleed Himalayan Peaks + Slow Sky/Peak Parallax */}
      <motion.div
        style={{ y: mountainLayerY, scale: mountainLayerScale }}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <motion.div
          initial={{ scale: shouldReduceMotion ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 1.2, ease: EASE }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/Annapurna-Base-Camp.jpg"
            alt="Dramatic snow-covered Himalayan peaks surrounding Annapurna Base Camp at 4,130m"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_58%]"
          />
        </motion.div>
      </motion.div>

      {/* LAYER 1 ATMOSPHERE: Slow upper sky contrast veil for headline readability */}
      <motion.div
        aria-hidden="true"
        style={{ y: skyLayerY }}
        className="absolute inset-x-0 top-0 h-[62%] pointer-events-none bg-gradient-to-b from-[#060C14]/65 via-[#060C14]/28 to-transparent"
      />

      {/* FOREGROUND CONTAINER: Upper Editorial Stage + Interactive Route + Expedition Strip */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex-1 flex flex-col justify-between gap-8 lg:gap-10 pb-6 sm:pb-8 lg:pb-10">
        {/* TOP ROW (LAYER 3 + LAYER 5 ELEVATION): Oversized Editorial Heading + Right Elevation Scale */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-7 lg:gap-8 pt-2 sm:pt-4 lg:pt-6">
          <motion.div
            style={{ y: headingY, opacity: headingOpacity }}
            className="lg:col-span-9 min-w-0 will-change-transform"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.25,
                ease: EASE,
              }}
              className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#E2B46D]"
            >
              The Annapurna Sanctuary
            </motion.p>

            <h1 className="mt-3 sm:mt-4 text-[clamp(48px,13vw,76px)] sm:text-[clamp(64px,10vw,108px)] lg:text-[clamp(74px,8.6vw,160px)] xl:text-[clamp(74px,9.6vw,180px)] font-medium leading-[0.95] tracking-[-0.055em] text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: shouldReduceMotion ? 0 : "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.85,
                    delay: shouldReduceMotion ? 0 : 0.4,
                    ease: EASE,
                  }}
                >
                  Annapurna
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block font-italic-accent font-semibold"
                  initial={{ y: shouldReduceMotion ? 0 : "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.9,
                    delay: shouldReduceMotion ? 0 : 0.55,
                    ease: EASE,
                  }}
                >
                  Base Camp.
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Right Elevation Indicator (desktop right rail; stacks neatly below heading on mobile) */}
          <div className="lg:col-span-3 lg:pt-6">
            <ElevationIndicator
              scrollProgress={smoothScroll}
              activeWaypoint={selectedWaypoint}
            />
          </div>
        </div>

        {/* LOWER INTERACTIVE STAGE + BOTTOM EXPEDITION STRIP */}
        <motion.div
          style={{ y: bottomStripY }}
          className="relative z-30 space-y-6 sm:space-y-8"
        >
          {/* CTAs on Left + Interactive Trekking Route on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
            {/* Hero CTA + Animated Scroll Cue */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.65,
                delay: shouldReduceMotion ? 0 : 1.15,
                ease: EASE,
              }}
              className="lg:col-span-5 space-y-5"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection("elevation-profile")}
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 rounded-full bg-white hover:bg-[#F2F3F5] text-[#0B121B] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#081018]"
                >
                  <Compass className="w-4 h-4 text-[#1B2236]" />
                  <span>Explore the Route</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("itinerary")}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full border border-white/30 bg-white/10 hover:bg-white/18 text-white text-[15px] font-medium backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>View Itinerary</span>
                </button>
              </div>

              {/* Subtle Animated Scroll Indicator */}
              <button
                type="button"
                onClick={() => scrollToSection("trek-overview")}
                className="hidden sm:inline-flex items-center gap-2.5 text-[12px] font-medium tracking-[0.14em] uppercase text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <span className="relative flex h-6 w-4 items-center justify-center rounded-full border border-white/35">
                  <motion.span
                    animate={
                      shouldReduceMotion ? { y: 0 } : { y: [-3, 3, -3] }
                    }
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowDown className="w-2.5 h-2.5 text-[#E2B46D]" />
                  </motion.span>
                </span>
                <span>Scroll to explore expedition</span>
              </button>
            </motion.div>

            {/* Interactive SVG Trekking Route Overlay */}
            <div className="lg:col-span-7 flex lg:justify-end">
              <InteractiveTrekRoute
                scrollProgress={smoothScroll}
                selectedWaypoint={selectedWaypoint}
                onSelectWaypoint={setSelectedWaypoint}
                onJumpToStep={scrollToStep}
              />
            </div>
          </div>

          {/* BOTTOM EXPEDITION INFORMATION STRIP (No per-metric boxes) */}
          <div className="border-t border-white/20 pt-5 sm:pt-6">
            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-6 lg:gap-x-0 lg:divide-x lg:divide-white/20">
              {EXPEDITION_FACTS.map((fact, idx) => {
                const Icon = fact.icon;
                return (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.45,
                      delay: shouldReduceMotion ? 0 : 1.3 + idx * 0.1,
                      ease: EASE,
                    }}
                    className={`flex items-start gap-2.5 lg:px-5 first:lg:pl-0 last:lg:pr-0 ${
                      idx === EXPEDITION_FACTS.length - 1
                        ? "col-span-2 sm:col-span-1"
                        : ""
                    }`}
                  >
                    <Icon
                      className="w-4 h-4 text-[#E2B46D] shrink-0 mt-0.5"
                      strokeWidth={1.8}
                    />
                    <div className="min-w-0">
                      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/60">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 text-[14.5px] sm:text-[15.5px] font-medium text-white truncate">
                        {fact.value}
                      </dd>
                    </div>
                  </motion.div>
                );
              })}
            </dl>
          </div>
        </motion.div>
      </div>

      {/* LAYER 4: Faster-Moving Foreground Alpine Depth Scrim framing the bottom */}
      <motion.div
        aria-hidden="true"
        style={{ y: foregroundRidgeY }}
        className="absolute inset-x-0 -bottom-24 h-[52%] pointer-events-none z-10 bg-gradient-to-t from-[#060C14] via-[#060C14]/72 to-transparent will-change-transform"
      />
    </section>
  );
}
