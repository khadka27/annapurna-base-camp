"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

const FAQ_ITEMS = [
  {
    q: "What are check-in and check-out times at Annapurna Base Camp?",
    a: "Standard check-in begins at 12:00 PM Nepal Time, and check-out is by 9:30 AM so trekkers can descend comfortably after sunrise. Early bag drop and warm tea in our dining hall are always available upon arrival.",
  },
  {
    q: "How warm are the rooms at 4,130 metres?",
    a: "Every room is fitted with insulated timber walls, double-layer mountain blankets, and thick pillows. The central dining room features a heated stone stove, and extra blankets or hot water bottles are gladly provided on request.",
  },
  {
    q: "Are hot showers, Wi-Fi, and device charging included?",
    a: "Solar and gas-heated hot showers, high-altitude satellite Wi-Fi, and power charging outlets are maintained year-round at the guesthouse. Room listings clearly indicate whether an attached bath or private charging point is included.",
  },
  {
    q: "What if our trekking schedule shifts due to weather or altitude?",
    a: "Mountain conditions can be unpredictable. If your itinerary changes while on the Annapurna Sanctuary trail, message us directly on WhatsApp or by email as early as possible so our hosts can help adjust your stay dates.",
  },
];

export function RoomFAQ() {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full border-t border-[#E7E8EB] bg-[#F7F8FA] py-14 sm:py-16 lg:py-20">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Title + Help Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
                Practical Notes
              </p>
              <h2 className="mt-2.5 text-[30px] sm:text-[38px] lg:text-[42px] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.12] text-balance">
                Good to Know{" "}
                <span className="font-italic-accent font-semibold">
                  Before Your Stay.
                </span>
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#53616B] max-w-[44ch]">
                Thoughtful preparation makes sleeping at 4,130 metres restful
                and effortless.
              </p>
            </div>

            {/* Support Box */}
            <div className="rounded-[20px] border border-[#E7E8EB] bg-white p-6">
              <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#0F141C]">
                Need help choosing a room?
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#53616B]">
                Planning a family trek, private photography sunrise trip, or
                group stay? Reach our hosts directly before you set out.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href="https://wa.me/9779846063557"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[13.5px] font-medium text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Concierge
                </a>

                <a
                  href="tel:+9779866060057"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#53616B]" />
                  +977 9866060057
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#53616B]" />
                  Contact Page
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Expandable FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-[18px] border transition-colors bg-white ${
                    isOpen ? "border-[#C49552]/60" : "border-[#E7E8EB]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] rounded-[18px]"
                  >
                    <span className="text-[16px] sm:text-[17px] font-medium tracking-[-0.015em] text-[#0F141C]">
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
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-0 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#53616B] max-w-[66ch]">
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
