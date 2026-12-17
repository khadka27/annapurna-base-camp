"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

const TREK_FAQS = [
  {
    q: "Can I adjust my trek itinerary around weather or acclimatization?",
    a: "Yes. Above Bamboo and Deurali, staying flexible helps prevent Acute Mountain Sickness. If you feel fatigued or weather shifts, adding an extra rest night at Chhomrong, Dovan, or MBC keeps the ascent enjoyable and safe.",
  },
  {
    q: "Where are ACAP and TIMS permits checked along the trail?",
    a: "Officials check permits at Birethanti near the Nayapul trailhead and again above Chhomrong before entering the Annapurna Sanctuary canyon. Carry physical passport-sized photos and copies with your permits.",
  },
  {
    q: "Should I book my room at Annapurna Base Camp in advance?",
    a: "During peak spring (March–May) and autumn (October–November) months, Base Camp lodges fill quickly. Reserving ahead with Annapurna Guest House secures heated bedding and panoramic sanctuary access when you arrive at 4,130m.",
  },
  {
    q: "Is hiring a guide or porter helpful for the ABC route?",
    a: "While the trail is well-marked through established Gurung villages and bamboo forests, a licensed local guide enhances weather planning, permit checks, and altitude monitoring, while a porter lightens heavy climbs like the Ulleri and Chhomrong steps.",
  },
];

export function TrekFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-white border-t border-[#E7E8EB] py-14 sm:py-20">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
              Trail Questions
            </p>
            <h2 className="mt-2.5 text-[clamp(28px,3.6vw,42px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.12] text-balance">
              Frequently Asked{" "}
              <span className="font-italic-accent font-semibold">
                on the Trail.
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#53616B] max-w-[44ch]">
              Key answers covering permit checks, seasonal windows, acclimatization
              pacing, and booking your stay at 4,130m.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {TREK_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-[18px] border transition-colors bg-[#F7F8FA]/60 ${
                    isOpen ? "border-[#C49552]/70 bg-white" : "border-[#E7E8EB]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] rounded-[18px]"
                  >
                    <span className="text-[16px] sm:text-[17px] font-medium text-[#0F141C]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#53616B] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#0F141C]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-0 text-[15px] leading-[1.7] text-[#53616B]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
