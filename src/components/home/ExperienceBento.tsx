"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCms } from "@/context/CmsContext";
import { ArrowUpRight } from "lucide-react";
import { EASE, useResponsiveMotion } from "@/components/animations/motion-config";

type TabId = "Accommodation" | "Dining" | "Facilities";

const TAB_CONTENT: Record<
  TabId,
  { description: string; href: string; cta: string }
> = {
  Accommodation: {
    description:
      "Warm, insulated rooms with down duvets and sunrise views of Annapurna I and Machhapuchhre.",
    href: "/rooms",
    cta: "Explore Rooms",
  },
  Dining: {
    description:
      "Freshly cooked Nepali Dal Bhat, hot soups, bakery items, and masala tea in our heated dining hall.",
    href: "/services",
    cta: "View Dining",
  },
  Facilities: {
    description:
      "Hot gas & bucket showers, satellite Wi-Fi, 24/7 medical oxygen, and certified guide support.",
    href: "/services",
    cta: "See Facilities",
  },
};

export function ExperienceBento() {
  const { rooms, services } = useCms();
  const [activeTab, setActiveTab] = useState<TabId>("Accommodation");
  const shouldReduceMotion = useReducedMotion();
  const { isMobile, distanceFactor } = useResponsiveMotion();

  const maxCapacity = rooms.reduce(
    (max, r) => Math.max(max, r.capacity || 2),
    2
  );

  const dotsTotal = 10;
  const activeDots = 6;

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px]">
          {/* Card 1: Dark Interactive Card (slide up + -2deg rotate) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    y: Math.round(45 * distanceFactor),
                    rotate: isMobile ? 0 : -2,
                  }
            }
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0, ease: EASE }}
            whileHover={shouldReduceMotion || isMobile ? undefined : { y: -4 }}
            className="bg-[#1B2236] text-white rounded-[30px] p-7 sm:p-8 min-h-[340px] lg:h-[372px] flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_20px_44px_-16px_rgba(15,20,28,0.28)]"
          >
            <div className="space-y-5">
              <h3 className="text-[28px] sm:text-[32px] font-medium leading-[1.12] tracking-[-0.03em]">
                Your Mountain{" "}
                <span className="font-italic-accent block">Stay.</span>
              </h3>

              <div className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-white/10">
                {(["Accommodation", "Dining", "Facilities"] as TabId[]).map(
                  (tab) => {
                    const isActive = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "text-[#0F141C]"
                            : "text-white/75 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="bento-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-full bg-white -z-0"
                          />
                        )}
                        <span className="relative z-10">{tab}</span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="space-y-4 pt-4"
              >
                <p className="text-sm text-white/80 leading-[1.55]">
                  {TAB_CONTENT[activeTab].description}
                </p>
                <Link
                  href={TAB_CONTENT[activeTab].href}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-white hover:text-[#B9C8FF] transition-colors"
                >
                  <span>{TAB_CONTENT[activeTab].cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 2: Full Photography (0.92 -> 1 scale + vertical mask) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : isMobile
                ? { opacity: 0, y: 20 }
                : {
                    opacity: 0.5,
                    scale: 0.92,
                    clipPath: "inset(100% 0 0 0)",
                  }
            }
            whileInView={
              shouldReduceMotion
                ? { opacity: 1 }
                : isMobile
                ? { opacity: 1, y: 0 }
                : {
                    opacity: 1,
                    scale: 1,
                    clipPath: "inset(0% 0 0 0)",
                  }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            whileHover={shouldReduceMotion || isMobile ? undefined : { y: -4 }}
            className="relative rounded-[30px] overflow-hidden min-h-[300px] lg:h-[372px] bg-[#F3F4F6] group"
          >
            <Image
              src="/images/gallery/guest-house-lodge-patio.jpg"
              alt="Annapurna Guest House courtyard patio and peaks"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          </motion.div>

          {/* Card 3: Light Information Card (slide up + 2deg rotate) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    y: Math.round(45 * distanceFactor),
                    rotate: isMobile ? 0 : 2,
                  }
            }
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
            whileHover={shouldReduceMotion || isMobile ? undefined : { y: -4 }}
            className="bg-[#F3F4F6] text-[#0F141C] rounded-[30px] p-7 sm:p-8 min-h-[340px] lg:h-[372px] flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_20px_44px_-16px_rgba(15,20,28,0.12)]"
          >
            <div className="space-y-2">
              <h3 className="text-[28px] sm:text-[32px] font-medium leading-[1.12] tracking-[-0.03em]">
                Life at{" "}
                <span className="font-italic-accent block">Base Camp.</span>
              </h3>
              <p className="text-sm text-[#8B919B]">
                Annapurna Sanctuary • 4,130 m
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E7E8EB]">
                <div>
                  <span className="text-xs text-[#8B919B] block">Rooms</span>
                  <span className="text-2xl font-medium tracking-[-0.03em]">
                    {rooms.length} Types
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#8B919B] block">
                    Facilities
                  </span>
                  <span className="text-2xl font-medium tracking-[-0.03em]">
                    {services.length} Services
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#8B919B]">
                    Sanctuary Air Density (vs Sea Level)
                  </span>
                  <span className="font-medium text-[#0F141C]">~62%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: dotsTotal }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={shouldReduceMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: 0.35 + i * 0.04,
                        ease: EASE,
                      }}
                      className={`h-2 flex-1 rounded-full origin-left ${
                        i < activeDots ? "bg-[#1B2236]" : "bg-[#E7E8EB]"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[11px] text-[#8B919B]">
                  Up to {maxCapacity} guests per room • 24/7 medical oxygen
                  on-site
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
