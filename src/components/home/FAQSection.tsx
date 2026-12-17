"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { EASE } from "@/components/animations/motion-config";

const FAQS = [
  {
    q: "Is advance booking required?",
    a: "Booking is recommended during spring (March–May) and autumn (October–November) trekking seasons due to high demand at 4,130 metres.",
  },
  {
    q: "Do you provide meals?",
    a: "Yes, our heated restaurant serves breakfast, lunch, dinner, hot drinks, and snacks throughout the day, including traditional Dal Bhat with unlimited refills.",
  },
  {
    q: "Is Wi-Fi available?",
    a: "Yes, Wi-Fi connectivity is available in the dining hall and guest rooms, though speed and availability can vary with high-altitude weather.",
  },
  {
    q: "Can I charge my devices?",
    a: "Yes, solar and power charging facilities are available for phones, cameras, and power banks.",
  },
];

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <TextReveal className="lg:col-span-5 space-y-5">
            <h2 className="text-section-heading text-[#0F141C]">
              Before Your{" "}
              <span className="font-italic-accent block">Journey.</span>
            </h2>
            <p className="text-[16px] sm:text-[18px] text-[#8B919B] leading-[1.6] max-w-[380px]">
              Essential details on room reservations, meals, charging, and
              staying at Annapurna Base Camp.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-[46px] px-6 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] text-sm font-medium text-[#0F141C] transition-colors"
              >
                Ask a Question
              </Link>
            </div>
          </TextReveal>

          <div className="lg:col-span-7 divide-y divide-[#E7E8EB] border-t border-b border-[#E7E8EB]">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <motion.div
                  key={idx}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: EASE,
                    layout: { duration: 0.28, ease: EASE },
                  }}
                  className="py-6"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer min-h-[44px]"
                  >
                    <span className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#0F141C]">
                      {item.q}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F2F3F5] text-[#0F141C] flex items-center justify-center shrink-0">
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="inline-flex"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </motion.span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.3, ease: EASE },
                          opacity: { duration: 0.22 },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-[15px] sm:text-[16px] text-[#272E3B] leading-[1.6]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
