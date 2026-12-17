"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useResponsiveMotion } from "@/components/animations/motion-config";

export function ExpandingMountainReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "center 0.45"],
  });

  // Expand cleanly from ~75% width (12.5% inset + 32px radius) to 100% width (0px radius)
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(0% 12.5% 0% 12.5% round 32px)", "inset(0% 0% 0% 0% round 0px)"]
  );
  const innerScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.45, 0.95], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.45, 0.95], [24, 0]);

  return (
    <section ref={containerRef} className="py-10 sm:py-16 bg-white overflow-hidden">
      <motion.div
        style={{
          clipPath:
            shouldReduceMotion || isMobile
              ? "inset(0% 0% 0% 0% round 0px)"
              : clipPath,
        }}
        className="relative w-full h-[54svh] sm:h-[68svh] min-h-[380px] bg-[#0E1422] flex items-center justify-center overflow-hidden"
      >
        <motion.img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2400&q=85"
          alt="Panoramic Himalayan mountain ridge at Annapurna Base Camp"
          style={{
            scale: shouldReduceMotion || isMobile ? 1 : innerScale,
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,20,34,0.38) 0%, rgba(14,20,34,0.62) 100%)",
          }}
        />

        <motion.div
          style={{
            opacity: shouldReduceMotion || isMobile ? 1 : textOpacity,
            y: shouldReduceMotion || isMobile ? 0 : textY,
          }}
          className="relative z-10 text-center px-6 max-w-3xl mx-auto text-white space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B9C8FF]">
            Annapurna Sanctuary • 4,130 Metres
          </p>
          <h2 className="text-section-heading text-white">
            Where Trails Meet{" "}
            <span className="font-italic-accent">the Sky.</span>
          </h2>
        </motion.div>
      </motion.div>
    </section>
  );
}
