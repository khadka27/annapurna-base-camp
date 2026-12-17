"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { EASE, useResponsiveMotion } from "@/components/animations/motion-config";
import type { HeroExperienceMoment } from "./experience-hero-data";

interface ExperienceBackgroundProps {
  moments: HeroExperienceMoment[];
  activeMoment: HeroExperienceMoment;
  hasNavigated: boolean;
  scrollY: MotionValue<number>;
  scrollScale: MotionValue<number>;
}

export function ExperienceBackground({
  moments,
  activeMoment,
  hasNavigated,
  scrollY,
  scrollScale,
}: ExperienceBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});

  return (
    <motion.div
      style={
        shouldReduceMotion || isMobile
          ? undefined
          : {
              y: scrollY,
              scale: scrollScale,
            }
      }
      className="absolute inset-0 bg-[#0B1018] pointer-events-none overflow-hidden"
    >
      {/* Preload non-active images quietly in hidden Image tags for flash-free crossfade */}
      <div className="sr-only" aria-hidden="true">
        {moments.map((m) => (
          <Image
            key={`preload-${m.id}`}
            src={m.image}
            alt=""
            width={64}
            height={40}
            onLoad={() =>
              setLoadedMap((prev) =>
                prev[m.id] ? prev : { ...prev, [m.id]: true }
              )
            }
          />
        ))}
      </div>

      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={activeMoment.id}
          initial={
            shouldReduceMotion
              ? { opacity: 1, scale: 1 }
              : hasNavigated
                ? { opacity: 0, scale: 1.08 }
                : { opacity: 1, scale: 1.12 }
          }
          animate={{ opacity: 1, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.06 }
          }
          transition={{
            duration: hasNavigated ? 1.2 : 1.0,
            ease: EASE,
          }}
          className="absolute inset-0"
        >
          <Image
            src={activeMoment.image}
            alt={activeMoment.imageAlt}
            fill
            priority={activeMoment.id === "sunrise"}
            sizes="100vw"
            onLoad={() =>
              setLoadedMap((prev) =>
                prev[activeMoment.id]
                  ? prev
                  : { ...prev, [activeMoment.id]: true }
              )
            }
            className={`object-cover transition-opacity duration-300 ${
              loadedMap[activeMoment.id] === false ? "opacity-95" : "opacity-100"
            }`}
            style={{ objectPosition: activeMoment.objectPosition }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Cinematic Directional Scrims for Legibility Without Dimming Peaks */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(10,16,26,0.72) 0%, rgba(10,16,26,0.42) 52%, rgba(10,16,26,0.16) 100%), linear-gradient(180deg, rgba(10,16,26,0.42) 0%, rgba(10,16,26,0.12) 42%, rgba(10,16,26,0.68) 82%, rgba(10,16,26,0.84) 100%)",
        }}
      />
    </motion.div>
  );
}
