"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Mountain, ArrowDown } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

interface ElevationNode {
  day: number;
  label: string;
  stopName: string;
  elevation: number;
  oxygen: string;
  note: string;
}

const ELEVATION_POINTS: ElevationNode[] = [
  {
    day: 1,
    label: "Day 1",
    stopName: "Tikhedhunga",
    elevation: 1540,
    oxygen: "84% O₂",
    note: "Modi Khola valley & suspension bridges",
  },
  {
    day: 2,
    label: "Day 2",
    stopName: "Ghorepani",
    elevation: 2860,
    oxygen: "72% O₂",
    note: "3,300 Ulleri stone steps & rhododendrons",
  },
  {
    day: 3,
    label: "Day 3",
    stopName: "Poon Hill / Tadapani",
    elevation: 3210,
    oxygen: "68% O₂",
    note: "Dawn ridge overlooking Dhaulagiri & Annapurna I",
  },
  {
    day: 4,
    label: "Day 4",
    stopName: "Chhomrong",
    elevation: 2170,
    oxygen: "78% O₂",
    note: "Gurung village beneath sacred Machhapuchhre",
  },
  {
    day: 5,
    label: "Day 5",
    stopName: "Dovan",
    elevation: 2600,
    oxygen: "74% O₂",
    note: "Chhomrong steps & shaded bamboo gorge",
  },
  {
    day: 6,
    label: "Day 6",
    stopName: "Deurali",
    elevation: 3200,
    oxygen: "68% O₂",
    note: "Past Hinku Cave into the glacial canyon",
  },
  {
    day: 7,
    label: "Day 7",
    stopName: "Annapurna Base Camp",
    elevation: 4130,
    oxygen: "62% O₂",
    note: "Sanctuary arrival — stay at Annapurna Guest House",
  },
  {
    day: 8,
    label: "Day 8",
    stopName: "Bamboo",
    elevation: 2310,
    oxygen: "76% O₂",
    note: "Sunrise at 4,130m & steady valley descent",
  },
  {
    day: 9,
    label: "Day 9",
    stopName: "Jhinu Danda",
    elevation: 1780,
    oxygen: "82% O₂",
    note: "Riverside natural geothermal hot springs",
  },
  {
    day: 10,
    label: "Day 10",
    stopName: "Pokhara",
    elevation: 820,
    oxygen: "91% O₂",
    note: "Final Modi Khola walk & lakeside return",
  },
];

const SVG_WIDTH = 960;
const SVG_HEIGHT = 270;
const PAD_X = 48;
const PAD_TOP = 38;
const PAD_BOTTOM = 44;
const MAX_ALT = 4400;
const MIN_ALT = 600;

export function ElevationChart() {
  const chartRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(chartRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const [selectedDay, setSelectedDay] = useState<number>(7);
  const [showTable, setShowTable] = useState(false);

  const coords = useMemo(() => {
    const innerW = SVG_WIDTH - PAD_X * 2;
    const innerH = SVG_HEIGHT - PAD_TOP - PAD_BOTTOM;

    return ELEVATION_POINTS.map((pt, i) => {
      const x = PAD_X + (i / (ELEVATION_POINTS.length - 1)) * innerW;
      const ratio = (pt.elevation - MIN_ALT) / (MAX_ALT - MIN_ALT);
      const y = PAD_TOP + innerH - ratio * innerH;
      return { ...pt, x, y };
    });
  }, []);

  const linePath = useMemo(() => {
    return coords
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
  }, [coords]);

  const areaPath = useMemo(() => {
    if (coords.length === 0) return "";
    const baselineY = SVG_HEIGHT - PAD_BOTTOM;
    const first = coords[0];
    const last = coords[coords.length - 1];
    return `${linePath} L ${last.x.toFixed(1)} ${baselineY} L ${first.x.toFixed(1)} ${baselineY} Z`;
  }, [coords, linePath]);

  const activePoint =
    ELEVATION_POINTS.find((p) => p.day === selectedDay) ?? ELEVATION_POINTS[6];

  const scrollToItineraryDay = (dayNum: number) => {
    setSelectedDay(dayNum);
    const el = document.getElementById(`step-${dayNum}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <section
      id="elevation-profile"
      ref={chartRef}
      aria-label="10-Day Elevation Profile"
      className="scroll-mt-24 w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 pt-14 sm:pt-20 pb-4"
    >
      <div className="rounded-[24px] border border-[#E7E8EB] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(15,20,28,0.04)]">
        {/* Header & Active Day Readout */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E7E8EB]">
          <div>
            <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
              Elevation Profile
            </p>
            <h2 className="mt-2 text-[26px] sm:text-[34px] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.12]">
              Ascend Gradually to{" "}
              <span className="font-italic-accent font-semibold">
                4,130 Metres.
              </span>
            </h2>
            <p className="mt-2 text-[14.5px] sm:text-[15.5px] text-[#53616B] max-w-[56ch]">
              Select any day along the ridge to inspect altitude, ambient oxygen,
              or jump straight to that stage of the itinerary.
            </p>
          </div>

          {/* Interactive Selected Day Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-[18px] bg-[#F7F8FA] border border-[#E7E8EB] px-4 py-3.5 shrink-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11.5px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                  {activePoint.label}
                </span>
                <span className="text-[#E7E8EB]">•</span>
                <span className="text-[12.5px] font-medium text-[#53616B]">
                  {activePoint.oxygen}
                </span>
              </div>
              <p className="text-[17px] font-medium text-[#0F141C] mt-0.5">
                {activePoint.stopName} ·{" "}
                <span className="tabular-nums text-[#1B2236]">
                  {activePoint.elevation.toLocaleString("en-US")} m
                </span>
              </p>
              <p className="text-[12.5px] text-[#53616B] mt-0.5">
                {activePoint.note}
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToItineraryDay(activePoint.day)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[13px] font-medium text-white transition-colors shrink-0 cursor-pointer"
            >
              Jump to Day {activePoint.day}
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* SVG Profile Graph */}
        <div className="mt-6 overflow-x-auto pb-2">
          <div className="min-w-[680px]">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="Annapurna Base Camp trek altitude chart from 820 metres in Pokhara peaking at 4,130 metres on Day 7"
            >
              <defs>
                <linearGradient
                  id="trek-elevation-fill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#C49552" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#C49552" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines (1000m, 2000m, 3000m, 4000m) */}
              {[1000, 2000, 3000, 4000].map((alt) => {
                const ratio = (alt - MIN_ALT) / (MAX_ALT - MIN_ALT);
                const y =
                  PAD_TOP + (SVG_HEIGHT - PAD_TOP - PAD_BOTTOM) * (1 - ratio);
                return (
                  <g key={alt}>
                    <line
                      x1={PAD_X}
                      x2={SVG_WIDTH - PAD_X}
                      y1={y}
                      y2={y}
                      stroke="#E7E8EB"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={PAD_X - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#8B919B] text-[11px] tabular-nums"
                    >
                      {alt}m
                    </text>
                  </g>
                );
              })}

              {/* Area Fill */}
              <motion.path
                d={areaPath}
                fill="url(#trek-elevation-fill)"
                initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
                animate={{ opacity: inView ? 1 : 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
              />

              {/* Animated Elevation Path */}
              <motion.path
                d={linePath}
                fill="none"
                stroke="#1B2236"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                animate={{ pathLength: inView ? 1 : 0 }}
                transition={{ duration: 1.2, ease: EASE }}
              />

              {/* Interactive Day Nodes */}
              {coords.map((pt) => {
                const isSelected = pt.day === selectedDay;
                const isABC = pt.day === 7;
                return (
                  <g
                    key={pt.day}
                    className="cursor-pointer group"
                    onMouseEnter={() => setSelectedDay(pt.day)}
                    onClick={() => scrollToItineraryDay(pt.day)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${pt.label}: ${pt.stopName}, ${pt.elevation} metres. Click to jump to itinerary.`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        scrollToItineraryDay(pt.day);
                      }
                    }}
                  >
                    {/* Active vertical hairline */}
                    {isSelected && (
                      <line
                        x1={pt.x}
                        x2={pt.x}
                        y1={pt.y}
                        y2={SVG_HEIGHT - PAD_BOTTOM}
                        stroke="#C49552"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                    )}

                    {/* Outer ring for Base Camp Day 7 or Active */}
                    {(isSelected || isABC) && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isABC ? 11 : 9}
                        fill={isABC ? "rgba(196,149,82,0.18)" : "rgba(27,34,54,0.12)"}
                      />
                    )}

                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isABC ? 6 : isSelected ? 5.5 : 4.2}
                      fill={isABC ? "#C49552" : isSelected ? "#1B2236" : "#FFFFFF"}
                      stroke={isABC ? "#C49552" : "#1B2236"}
                      strokeWidth="2.2"
                    />

                    {/* Elevation Label above Day 7 & Selected */}
                    {(isABC || isSelected) && (
                      <text
                        x={pt.x}
                        y={pt.y - 16}
                        textAnchor="middle"
                        className={`text-[11.5px] font-semibold tabular-nums ${
                          isABC ? "fill-[#C49552]" : "fill-[#0F141C]"
                        }`}
                      >
                        {pt.elevation.toLocaleString("en-US")}m
                      </text>
                    )}

                    {/* Day Label along X axis */}
                    <text
                      x={pt.x}
                      y={SVG_HEIGHT - 16}
                      textAnchor="middle"
                      className={`text-[11.5px] font-medium ${
                        isSelected || isABC
                          ? "fill-[#0F141C] font-semibold"
                          : "fill-[#8B919B]"
                      }`}
                    >
                      D{pt.day}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Accessible Day-by-Day Bar & Text Table Toggle */}
        <div className="mt-4 pt-4 border-t border-[#E7E8EB] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px] text-[#53616B]">
            <Mountain className="w-4 h-4 text-[#C49552]" />
            <span>
              Day 7 marks the <strong className="text-[#0F141C]">4,130 m</strong>{" "}
              Annapurna Base Camp milestone before descending safely.
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            aria-expanded={showTable}
            className="text-[13px] font-medium text-[#1B2236] underline underline-offset-4 hover:text-[#0F141C] cursor-pointer"
          >
            {showTable ? "Hide Elevation Table" : "View Accessible Elevation Table"}
          </button>
        </div>

        {showTable && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[13.5px] border-collapse">
              <thead>
                <tr className="border-b border-[#E7E8EB] text-[#8B919B] text-[12px] uppercase tracking-wider">
                  <th className="py-2 pr-4">Day</th>
                  <th className="py-2 pr-4">Stop</th>
                  <th className="py-2 pr-4">Elevation</th>
                  <th className="py-2 pr-4">Oxygen</th>
                  <th className="py-2">Stage Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E8EB]">
                {ELEVATION_POINTS.map((p) => (
                  <tr key={p.day}>
                    <td className="py-2.5 pr-4 font-medium text-[#0F141C]">
                      {p.label}
                    </td>
                    <td className="py-2.5 pr-4 text-[#0F141C]">{p.stopName}</td>
                    <td className="py-2.5 pr-4 tabular-nums font-medium text-[#1B2236]">
                      {p.elevation.toLocaleString("en-US")} m
                    </td>
                    <td className="py-2.5 pr-4 tabular-nums text-[#53616B]">
                      {p.oxygen}
                    </td>
                    <td className="py-2.5 text-[#53616B]">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
