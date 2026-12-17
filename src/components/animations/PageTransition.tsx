"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./motion-config";

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps <main> inner page content (never fixed navbars/modals) with a gentle,
 * non-blocking 400ms entrance fade & subtle settle.
 */
export function PageTransition({
  children,
  className = "",
}: PageTransitionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
