"use client";

import React from "react";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const TREK_FACTS = [
  {
    label: "Duration",
    renderValue: () => (
      <>
        <AnimatedCounter value={10} /> Days
      </>
    ),
    sub: "Pokhara loop itinerary",
  },
  {
    label: "Maximum Elevation",
    renderValue: () => (
      <>
        <AnimatedCounter value={4130} /> m
      </>
    ),
    sub: "13,549 ft at Base Camp",
    accent: true,
  },
  {
    label: "Start & Finish",
    renderValue: () => "Pokhara · 820 m",
    sub: "Via Nayapul & Chhomrong",
  },
  {
    label: "Trail Grade",
    renderValue: () => "Moderate",
    sub: "Well-established tea house route",
  },
  {
    label: "Required Permits",
    renderValue: () => "ACAP & TIMS",
    sub: "Verified at Birethanti & Chhomrong",
  },
];

export function TrekOverviewStrip() {
  return (
    <section
      id="trek-overview"
      aria-label="Annapurna Base Camp Trek overview"
      className="scroll-mt-24 w-full bg-[#F7F8FA] border-b border-[#E7E8EB]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <ScrollReveal y={18} scale={1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E7E8EB] py-5 sm:py-6">
            {TREK_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`py-3 sm:py-1 sm:px-5 first:sm:pl-0 last:sm:pr-0 ${
                  idx === TREK_FACTS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#8B919B]">
                  {fact.label}
                </p>
                <p
                  className={`mt-1 text-[20px] sm:text-[23px] font-medium tracking-[-0.03em] ${
                    fact.accent ? "text-[#C49552]" : "text-[#0F141C]"
                  }`}
                >
                  {fact.renderValue()}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#53616B]">
                  {fact.sub}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
