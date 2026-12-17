"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE, DURATIONS, useResponsiveMotion } from "./motion-config";

interface ImageRevealProps {
  children: React.ReactNode;
  direction?: "up" | "left";
  className?: string;
  delay?: number;
}

export function ImageReveal({
  children,
  direction = "up",
  className = "",
  delay = 0,
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();

  const initialClip =
    direction === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={
        isMobile
          ? { opacity: 0, y: 18 }
          : { clipPath: initialClip, opacity: 0.4 }
      }
      whileInView={
        isMobile
          ? { opacity: 1, y: 0 }
          : { clipPath: "inset(0% 0 0 0)", opacity: 1 }
      }
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: isMobile ? DURATIONS.card : DURATIONS.image,
        delay,
        ease: EASE,
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={isMobile ? { scale: 1 } : { scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: isMobile ? DURATIONS.card : DURATIONS.cinematic,
          delay,
          ease: EASE,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
