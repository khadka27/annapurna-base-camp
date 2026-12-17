"use client";

import React from "react";

interface PriceRangeSliderProps {
  absMin: number;
  absMax: number;
  minVal: number;
  maxVal: number;
  onChange: (min: number, max: number) => void;
  onReset: () => void;
}

export function PriceRangeSlider({
  absMin,
  absMax,
  minVal,
  maxVal,
  onChange,
  onReset,
}: PriceRangeSliderProps) {
  const safeSpan = Math.max(1, absMax - absMin);
  const leftPct = Math.max(0, Math.min(100, ((minVal - absMin) / safeSpan) * 100));
  const rightPct = Math.max(0, Math.min(100, ((maxVal - absMin) / safeSpan) * 100));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[#0F141C]">
          Nightly Price (USD)
        </span>
        {(minVal > absMin || maxVal < absMax) && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-[#53616B] hover:text-[#0F141C] underline cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {/* Dual Range Track */}
      <div className="relative h-6 flex items-center">
        <div className="w-full h-1.5 bg-[#E7E8EB] rounded-full relative">
          <div
            className="absolute top-0 bottom-0 bg-[#1B2236] rounded-full"
            style={{ left: `${leftPct}%`, right: `${100 - rightPct}%` }}
          />
        </div>
        <input
          type="range"
          min={absMin}
          max={absMax}
          value={minVal}
          aria-label="Minimum nightly price"
          onChange={(e) => {
            const v = Math.min(Number(e.target.value), maxVal);
            onChange(v, maxVal);
          }}
          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#1B2236] [&::-webkit-slider-thumb]:shadow cursor-pointer"
        />
        <input
          type="range"
          min={absMin}
          max={absMax}
          value={maxVal}
          aria-label="Maximum nightly price"
          onChange={(e) => {
            const v = Math.max(Number(e.target.value), minVal);
            onChange(minVal, v);
          }}
          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#1B2236] [&::-webkit-slider-thumb]:shadow cursor-pointer"
        />
      </div>

      {/* Editable Min / Max Inputs */}
      <div className="grid grid-cols-2 gap-3">
        <label className="block p-2.5 rounded-xl border border-[#E7E8EB] bg-[#F7F8FA]">
          <span className="block text-[10px] uppercase tracking-wider text-[#8B919B]">
            Minimum
          </span>
          <div className="flex items-center gap-1 text-sm font-medium text-[#0F141C]">
            <span>$</span>
            <input
              type="number"
              min={absMin}
              max={maxVal}
              value={minVal}
              onChange={(e) => {
                const v = Math.max(
                  absMin,
                  Math.min(maxVal, Number(e.target.value) || absMin)
                );
                onChange(v, maxVal);
              }}
              className="w-full bg-transparent focus:outline-none"
            />
          </div>
        </label>

        <label className="block p-2.5 rounded-xl border border-[#E7E8EB] bg-[#F7F8FA]">
          <span className="block text-[10px] uppercase tracking-wider text-[#8B919B]">
            Maximum
          </span>
          <div className="flex items-center gap-1 text-sm font-medium text-[#0F141C]">
            <span>$</span>
            <input
              type="number"
              min={minVal}
              max={absMax}
              value={maxVal}
              onChange={(e) => {
                const v = Math.min(
                  absMax,
                  Math.max(minVal, Number(e.target.value) || absMax)
                );
                onChange(minVal, v);
              }}
              className="w-full bg-transparent focus:outline-none"
            />
          </div>
        </label>
      </div>
    </div>
  );
}
