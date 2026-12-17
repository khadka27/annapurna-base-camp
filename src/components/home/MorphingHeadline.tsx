"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/animations/motion-config";

const PHRASES = [
  "Above the Clouds.",
  "Beneath the Peaks.",
  "At Base Camp.",
  "In the Himalayas.",
];

export function MorphingHeadline() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="text-hero-ref text-white text-center mx-auto select-none">
      <span className="block overflow-hidden">
        <motion.span
          initial={shouldReduceMotion ? { opacity: 1 } : { y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
          className="block"
        >
          Annapurna Guest House
        </motion.span>
      </span>
      <motion.span
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.5, ease: EASE }}
        className="relative block min-h-[1.22em] overflow-hidden mt-1"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={PHRASES[index]}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, filter: "blur(6px)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -14, filter: "blur(6px)" }
            }
            transition={{
              duration: 0.7,
              ease: EASE,
            }}
            className="font-italic-accent inline-block text-white"
          >
            {PHRASES[index]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </h1>
  );
}
