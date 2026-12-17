"use client";

import React from "react";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";

interface AnimatedTimelineProps {
  topOffset: number;
  height: number;
  fillScaleY: MotionValue<number>;
  className?: string;
}

export function AnimatedTimeline({
  topOffset,
  height,
  fillScaleY,
  className = "",
}: AnimatedTimelineProps) {
  const shouldReduceMotion = useReducedMotion();

  if (height <= 0) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 w-[2px] bg-[#E7E8EB] rounded-full overflow-hidden ${className}`}
      style={{ top: topOffset, height }}
    >
      <motion.div
        style={{
          scaleY: shouldReduceMotion ? 1 : fillScaleY,
          transformOrigin: "top center",
        }}
        className="w-full h-full bg-[#C49552] rounded-full"
      />
    </div>
  );
}
