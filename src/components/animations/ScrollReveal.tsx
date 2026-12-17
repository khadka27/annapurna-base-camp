"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE, DURATIONS, useResponsiveMotion } from "./motion-config";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  scale?: number;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
  y = 32,
  scale = 0.98,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const { distanceFactor } = useResponsiveMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: Math.round(y * distanceFactor), scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: DURATIONS.card,
        delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
