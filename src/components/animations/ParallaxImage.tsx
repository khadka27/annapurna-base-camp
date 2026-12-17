"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useResponsiveMotion } from "./motion-config";

interface ParallaxImageProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxImage({
  children,
  offset = 36,
  className = "",
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { isMobile, distanceFactor } = useResponsiveMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const travel = Math.round(offset * distanceFactor);
  const y = useTransform(scrollYProgress, [0, 1], [-travel, travel]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ y: shouldReduceMotion || isMobile ? 0 : y }}
        className="w-full h-full scale-[1.08]"
      >
        {children}
      </motion.div>
    </div>
  );
}
