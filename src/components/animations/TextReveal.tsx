"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE, DURATIONS, useResponsiveMotion } from "./motion-config";

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function TextReveal({
  children,
  delay = 0,
  className = "",
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const { distanceFactor } = useResponsiveMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: Math.round(28 * distanceFactor) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: DURATIONS.text, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
