"use client";

import { useState, useEffect } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING = {
  stiffness: 100,
  damping: 25,
  mass: 0.8,
} as const;

export const DURATIONS = {
  micro: 0.2,
  button: 0.3,
  card: 0.6,
  text: 0.75,
  image: 1.0,
  cinematic: 1.2,
} as const;

export function useResponsiveMotion() {
  const [device, setDevice] = useState<"mobile" | "tablet" | "desktop">(
    "desktop"
  );

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 768) setDevice("mobile");
      else if (w < 1024) setDevice("tablet");
      else setDevice("desktop");
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const distanceFactor =
    device === "mobile" ? 0.4 : device === "tablet" ? 0.7 : 1;

  return {
    device,
    isMobile: device === "mobile",
    isTablet: device === "tablet",
    isDesktop: device === "desktop",
    distanceFactor,
  };
}
