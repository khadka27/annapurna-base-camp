"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE, DURATIONS } from "./motion-config";

export interface StickyStoryItem {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  badge?: string;
  image: string;
  imageAlt: string;
  meta?: string;
}

interface StickyScrollRevealProps {
  items: StickyStoryItem[];
  className?: string;
}

export function StickyScrollReveal({
  items,
  className = "",
}: StickyScrollRevealProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the intersecting item closest to the upper-center viewport band
        let bestIdx: number | null = null;
        let bestDistance = Infinity;
        const targetY = window.innerHeight * 0.42;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxStr = entry.target.getAttribute("data-story-index");
          if (idxStr === null) continue;
          const rect = entry.boundingClientRect;
          const centerY = rect.top + rect.height / 2;
          const dist = Math.abs(centerY - targetY);
          if (dist < bestDistance) {
            bestDistance = dist;
            bestIdx = Number(idxStr);
          }
        }

        if (bestIdx !== null) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: "-25% 0px -35% 0px",
        threshold: [0.1, 0.4, 0.7],
      }
    );

    for (const el of stepRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items.length]);

  const activeItem = items[Math.min(activeIndex, items.length - 1)] ?? items[0];
  if (!activeItem) return null;

  return (
    <div className={className}>
      {/* Desktop Sticky 2-Column Storytelling */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        {/* Left Sticky Visual */}
        <div className="lg:col-span-6 lg:sticky lg:top-[110px]">
          <div className="relative aspect-[4/4.3] w-full rounded-[24px] overflow-hidden bg-[#F7F8FA] border border-[#E7E8EB]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 1.04 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98 }
                }
                transition={{ duration: 0.55, ease: EASE }}
                className="absolute inset-0"
              >
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F141C]/55 via-transparent to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[12px] uppercase tracking-[0.14em] font-semibold text-white/80">
                      {activeItem.eyebrow}
                    </span>
                    {activeItem.badge && (
                      <span className="inline-flex items-center rounded-full bg-white/92 text-[#0F141C] px-3 py-1 text-[12px] font-medium">
                        {activeItem.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[22px] font-medium tracking-[-0.025em] leading-snug">
                    {activeItem.title}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Scrollable Narrative Steps */}
        <div className="lg:col-span-6 relative">
          <div className="space-y-6">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-story-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative pl-7 pr-6 py-7 rounded-[20px] border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#C49552]/70 shadow-[0_14px_36px_rgba(15,20,28,0.06)]"
                      : "bg-[#F7F8FA]/65 border-[#E7E8EB] opacity-75 hover:opacity-100"
                  }`}
                >
                  {/* Vertical indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-3 top-7 bottom-7 w-[2.5px] rounded-full transition-colors duration-300 ${
                      isActive ? "bg-[#C49552]" : "bg-[#E7E8EB]"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <span className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                      0{idx + 1} · {item.eyebrow || "Service"}
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[12.5px] font-medium ${
                          item.badge.toLowerCase().includes("included")
                            ? "text-[#15805A]"
                            : "text-[#0F141C]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[24px] xl:text-[28px] font-medium tracking-[-0.03em] text-[#0F141C] leading-[1.2]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[16px] leading-[1.7] text-[#53616B]">
                    {item.description}
                  </p>

                  {item.meta && (
                    <p className="mt-3 text-[13.5px] font-medium text-[#1B2236]">
                      {item.meta}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Experience */}
      <div className="lg:hidden space-y-6">
        {items.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: DURATIONS.card, ease: EASE }}
            className="rounded-[20px] border border-[#E7E8EB] bg-white overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full bg-[#F7F8FA]">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {item.badge && (
                <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium text-[#0F141C] shadow-sm">
                  {item.badge}
                </span>
              )}
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[11.5px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                0{idx + 1} · {item.eyebrow}
              </p>
              <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.025em] text-[#0F141C]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#53616B]">
                {item.description}
              </p>
              {item.meta && (
                <p className="mt-3 text-[13px] font-medium text-[#1B2236]">
                  {item.meta}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
