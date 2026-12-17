"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { HeroExperienceMoment } from "./experience-hero-data";

interface ExperiencePreviewProps {
  nextMoment: HeroExperienceMoment;
  onAdvance: () => void;
}

export function ExperiencePreview({
  nextMoment,
  onAdvance,
}: ExperiencePreviewProps) {
  return (
    <button
      type="button"
      onClick={onAdvance}
      aria-label={`Advance to next moment: ${nextMoment.label} at ${nextMoment.time}`}
      className="hidden xl:flex group items-center gap-3.5 p-2 rounded-[14px] border border-white/18 bg-black/30 hover:bg-black/45 hover:border-white/40 backdrop-blur-md transition-all duration-300 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
    >
      <div className="relative w-[166px] aspect-[16/10] rounded-[10px] overflow-hidden bg-black/40 shrink-0">
        <Image
          src={nextMoment.image}
          alt={nextMoment.imageAlt}
          fill
          sizes="170px"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
        />
      </div>

      <div className="pr-2 min-w-[125px] space-y-1 transition-transform duration-300 group-hover:translate-x-0.5">
        <p className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#E9A34A]">
          Up Next
        </p>
        <p className="text-[15px] font-medium text-white leading-tight">
          {nextMoment.label}
        </p>
        <p className="text-[12px] text-white/75 tabular-nums">
          {nextMoment.time}
        </p>
      </div>

      <span className="w-8 h-8 mr-1.5 rounded-full border border-white/25 bg-white/10 group-hover:bg-white group-hover:text-[#1B2236] text-white flex items-center justify-center transition-colors shrink-0">
        <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}
