"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

interface HeroSlideControlsProps {
  activeIndex: number;
  total: number;
  paused: boolean;
  onTogglePause: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function HeroSlideControls({
  activeIndex,
  total,
  paused,
  onTogglePause,
  onPrev,
  onNext,
}: HeroSlideControlsProps) {
  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous experience"
        className="w-9 h-9 rounded-full border border-white/20 bg-black/25 hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={onTogglePause}
        aria-label={paused ? "Play experience slideshow" : "Pause experience slideshow"}
        aria-pressed={paused}
        className="w-9 h-9 rounded-full border border-white/20 bg-black/25 hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {paused ? (
          <Play className="w-3.5 h-3.5 fill-white" />
        ) : (
          <Pause className="w-3.5 h-3.5" />
        )}
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next experience"
        className="w-9 h-9 rounded-full border border-white/20 bg-black/25 hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <span className="ml-1.5 text-[12px] font-medium text-white/80 tabular-nums">
        0{activeIndex + 1} / 0{total}
      </span>
    </div>
  );
}
