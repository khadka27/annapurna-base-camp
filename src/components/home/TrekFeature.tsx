"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { TextReveal } from "@/components/animations/TextReveal";
import { EASE } from "@/components/animations/motion-config";

const ROUTE_STOPS = [
  { name: "Pokhara", alt: "820 m", x: 32, y: 120 },
  { name: "Ghorepani", alt: "2,860 m", x: 165, y: 74 },
  { name: "Chhomrong", alt: "2,170 m", x: 300, y: 92 },
  { name: "Deurali", alt: "3,200 m", x: 430, y: 52 },
  { name: "ABC", alt: "4,130 m", x: 568, y: 24, highlight: true },
];

export function TrekFeature() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.45"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[580px] sm:min-h-[680px] flex items-center justify-center text-center overflow-hidden bg-[#0E1422] py-24 px-5 sm:px-8"
    >
      <Image
        src="/images/gallery/himalayan-prayer-flags-abc.jpg"
        alt="Trekking route to Annapurna Base Camp"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,20,34,0.5) 0%, rgba(14,20,34,0.78) 100%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto space-y-8 text-white">
        <TextReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B9C8FF]">
            Pokhara (820 m) to Sanctuary (4,130 m) • 10 Days
          </p>
        </TextReveal>

        <TextReveal delay={0.08}>
          <h2 className="text-section-ref text-white">
            The Journey to{" "}
            <span className="font-italic-accent block">Annapurna.</span>
          </h2>
        </TextReveal>

        {/* Scroll-Driven Animated SVG Trekking Route */}
        <div className="w-full max-w-[600px] mx-auto pt-2">
          <svg
            viewBox="0 0 600 150"
            className="w-full h-auto overflow-visible"
            aria-label="Annapurna Base Camp elevation route from Pokhara to 4,130m"
          >
            {/* Subtle base path */}
            <path
              d="M 32 120 C 95 100, 115 80, 165 74 C 220 68, 248 98, 300 92 C 355 86, 382 60, 430 52 C 485 42, 520 30, 568 24"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            {/* Animated Route Draw */}
            <motion.path
              d="M 32 120 C 95 100, 115 80, 165 74 C 220 68, 248 98, 300 92 C 355 86, 382 60, 430 52 C 485 42, 520 30, 568 24"
              fill="none"
              stroke="#B9C8FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: shouldReduceMotion ? 1 : pathLength }}
            />

            {/* Waypoint Markers */}
            {ROUTE_STOPS.map((stop, idx) => (
              <motion.g
                key={stop.name}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.15 + idx * 0.12, ease: EASE }}
              >
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={stop.highlight ? 6 : 4}
                  fill={stop.highlight ? "#FFFFFF" : "#B9C8FF"}
                  stroke="#0E1422"
                  strokeWidth="2"
                />
                <text
                  x={stop.x}
                  y={stop.y + 20}
                  textAnchor="middle"
                  fill={stop.highlight ? "#FFFFFF" : "rgba(255,255,255,0.8)"}
                  fontSize="11"
                  fontWeight={stop.highlight ? "600" : "500"}
                >
                  {stop.name}
                </text>
                <text
                  x={stop.x}
                  y={stop.y + 34}
                  textAnchor="middle"
                  fill={stop.highlight ? "#B9C8FF" : "rgba(255,255,255,0.55)"}
                  fontSize="10"
                >
                  {stop.alt}
                </text>
              </motion.g>
            ))}
          </svg>
        </div>

        <TextReveal delay={0.16}>
          <p className="text-[16px] sm:text-[18px] text-white/85 leading-[1.6] max-w-[540px] mx-auto">
            Explore the complete day-by-day route itinerary, ACAP &amp; TIMS
            permit steps, gear checklist, and altitude safety guidance.
          </p>
        </TextReveal>

        <div className="pt-2">
          <Link
            href="/trek"
            className="inline-flex items-center justify-center h-[62px] px-9 rounded-full bg-white hover:bg-[#F2F3F5] text-[#0F141C] text-[16px] font-medium transition-transform duration-200 hover:-translate-y-0.5 shadow-xl"
          >
            Explore Trek Guide
          </Link>
        </div>
      </div>
    </section>
  );
}
