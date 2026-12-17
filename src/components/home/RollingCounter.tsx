"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useCms } from "@/context/CmsContext";

function AnimatedNumber({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setDisplay(value);
      }
    };

    const raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value, shouldReduceMotion]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export function RollingCounter() {
  const { rooms, services } = useCms();
  const availableCount = rooms.filter((r) => r.available !== false).length;
  const avgRating =
    rooms.length > 0
      ? rooms.reduce((sum, r) => sum + (r.rating || 4.8), 0) / rooms.length
      : 4.9;

  const stats = [
    {
      value: 4130,
      decimals: 0,
      suffix: " m",
      label: "Sanctuary Elevation",
    },
    {
      value: availableCount,
      decimals: 0,
      suffix: "",
      label: "Available Room Types",
    },
    {
      value: services.length,
      decimals: 0,
      suffix: "",
      label: "High-Altitude Facilities",
    },
    {
      value: avgRating,
      decimals: 1,
      suffix: " ★",
      label: "Average Room Rating",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-[#E7E8EB]">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-[40px] sm:text-[56px] font-medium tracking-[-0.04em] leading-none text-[#0F141C]">
                <AnimatedNumber
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </div>
              <p className="text-sm text-[#8B919B]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
