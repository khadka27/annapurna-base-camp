"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type PanInfo,
} from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCms, type ServiceItem } from "@/context/CmsContext";
import { EASE } from "@/components/animations/motion-config";
import { getServicePhoto } from "./service-photos";

interface ServicesHeroProps {
  onSelectService: (service: ServiceItem) => void;
  onExploreAllServices: () => void;
}

function getServiceStatusLabel(service: ServiceItem): string {
  if (service.included) return "Included with stay";
  if (service.price > 0) return `$${service.price} USD`;
  return "Available on request";
}

export function ServicesHero({
  onSelectService,
  onExploreAllServices,
}: ServicesHeroProps) {
  const { services } = useCms();
  const shouldReduceMotion = useReducedMotion();

  const directoryRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isPointerOverListRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);

  const serviceCount = services.length;
  const safeIndex =
    serviceCount > 0 ? ((activeIndex % serviceCount) + serviceCount) % serviceCount : 0;
  const activeService = services[safeIndex] || null;
  const activePhoto = useMemo(
    () => (activeService ? getServicePhoto(activeService) : null),
    [activeService]
  );

  // Scroll-linked vertical progress line along the desktop directory
  const { scrollYProgress } = useScroll({
    target: directoryRef,
    offset: ["start 65%", "end 65%"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.5,
  });

  // Scroll-driven active row detection on desktop (yields to active pointer hover)
  useEffect(() => {
    if (serviceCount <= 1) return;
    let rafId = 0;

    const updateActiveOnScroll = () => {
      rafId = 0;
      if (isPointerOverListRef.current || window.innerWidth < 1024) return;

      const dirEl = directoryRef.current;
      if (!dirEl) return;
      const dirRect = dirEl.getBoundingClientRect();
      // Only let scroll drive selection while the directory sits in the active reading band
      if (dirRect.top > window.innerHeight * 0.45 || dirRect.bottom < 160) {
        return;
      }

      const targetY = window.innerHeight * 0.4;
      let closestIdx = -1;
      let closestDist = Infinity;

      rowRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      if (closestIdx >= 0) {
        setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveOnScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [serviceCount]);

  const handleMobileSwipe = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (serviceCount <= 1) return;
      if (info.offset.x < -44 || info.velocity.x < -260) {
        setActiveIndex((prev) => (prev + 1) % serviceCount);
      } else if (info.offset.x > 44 || info.velocity.x > 260) {
        setActiveIndex((prev) => (prev - 1 + serviceCount) % serviceCount);
      }
    },
    [serviceCount]
  );

  const stepPrev = useCallback(() => {
    if (serviceCount <= 1) return;
    setActiveIndex((prev) => (prev - 1 + serviceCount) % serviceCount);
  }, [serviceCount]);

  const stepNext = useCallback(() => {
    if (serviceCount <= 1) return;
    setActiveIndex((prev) => (prev + 1) % serviceCount);
  }, [serviceCount]);

  return (
    <section className="relative w-full bg-[#FAFAF8] text-[#101418] overflow-x-clip border-b border-[#E5E7EB] pt-[106px] sm:pt-[118px] lg:pt-[132px] pb-14 sm:pb-20 lg:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Asymmetric Editorial Header */}
        <header className="pb-9 sm:pb-12 border-b border-[#E5E7EB]">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, ease: EASE }}
            className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.18em] text-[#B98A4B]"
          >
            Guesthouse Facilities
          </motion.p>

          <h1 className="mt-3.5 sm:mt-4 text-[clamp(40px,10.5vw,56px)] sm:text-[clamp(48px,6vw,100px)] font-medium leading-[1.03] tracking-[-0.045em] text-[#101418]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.65,
                  delay: shouldReduceMotion ? 0 : 0.05,
                  ease: EASE,
                }}
              >
                Comfort at
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block font-italic-accent font-semibold text-[#101418]"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.7,
                  delay: shouldReduceMotion ? 0 : 0.12,
                  ease: EASE,
                }}
              >
                Every Altitude.
              </motion.span>
            </span>
          </h1>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.19,
                ease: EASE,
              }}
              className="lg:col-span-7 text-[16px] sm:text-[18px] leading-[1.65] text-[#657078] max-w-[540px]"
            >
              From freshly prepared meals to a warm place to rest, discover the
              comforts of our mountain home.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.26,
                ease: EASE,
              }}
              className="lg:col-span-5 flex lg:justify-end"
            >
              <button
                type="button"
                onClick={onExploreAllServices}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-full border border-[#E5E7EB] bg-white hover:border-[#101418] hover:bg-[#101418] hover:text-white text-[14.5px] font-medium text-[#101418] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101418] focus-visible:ring-offset-2"
              >
                <span>Explore All Services</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>
        </header>

        {/* DESKTOP INTERACTIVE DIRECTORY (50% Directory / 50% Sticky Photo) */}
        <div
          ref={directoryRef}
          onMouseEnter={() => {
            isPointerOverListRef.current = true;
          }}
          onMouseLeave={() => {
            // Retain the last selected service photograph cleanly on leave
            isPointerOverListRef.current = false;
          }}
          className="hidden lg:flex items-start gap-12 xl:gap-16 pt-10 lg:pt-12"
        >
          {/* LEFT 50% — Editorial Service Index Rows + Thin Vertical Scroll Progress */}
          <div className="w-1/2 relative pl-7">
            {/* Vertical Progress Track & Fill Line */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#E5E7EB] rounded-full overflow-hidden"
            >
              <motion.div
                style={{
                  scaleY: shouldReduceMotion ? 1 : lineProgress,
                }}
                className="w-full h-full bg-[#B98A4B] origin-top rounded-full"
              />
            </div>

            <div role="list" aria-label="Guesthouse services directory">
              {services.map((service, idx) => {
                const isActive = idx === safeIndex;
                const rowNumber = String(idx + 1).padStart(2, "0");

                return (
                  <motion.div
                    key={service.id}
                    ref={(el) => {
                      rowRefs.current[idx] = el;
                    }}
                    role="listitem"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.55,
                      delay: shouldReduceMotion ? 0 : Math.min(0.15 + idx * 0.07, 0.65),
                      ease: EASE,
                    }}
                    className="border-b border-[#E5E7EB] first:border-t"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => {
                        setActiveIndex(idx);
                        onSelectService(service);
                      }}
                      aria-current={isActive ? "true" : undefined}
                      className="w-full py-6 xl:py-7 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B98A4B] rounded-lg"
                    >
                      <div className="flex items-start justify-between gap-5">
                        <div className="flex items-baseline gap-5 xl:gap-6 min-w-0 flex-1">
                          <span
                            className={`text-[13px] font-semibold tracking-[0.1em] tabular-nums transition-colors duration-300 shrink-0 ${
                              isActive ? "text-[#B98A4B]" : "text-[#657078]"
                            }`}
                          >
                            {rowNumber}
                          </span>

                          <motion.span
                            animate={{
                              x: isActive && !shouldReduceMotion ? 10 : 0,
                            }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className={`block text-[clamp(26px,2.2vw,38px)] xl:text-[clamp(28px,2.45vw,42px)] font-medium leading-[1.16] tracking-[-0.03em] transition-colors duration-300 ${
                              isActive
                                ? "text-[#101418]"
                                : "text-[#657078] group-hover:text-[#101418]"
                            }`}
                          >
                            {service.title}
                          </motion.span>
                        </div>

                        <motion.span
                          animate={{
                            x: isActive && !shouldReduceMotion ? 3 : 0,
                            y: isActive && !shouldReduceMotion ? -3 : 0,
                          }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className={`mt-1.5 shrink-0 transition-colors duration-300 ${
                            isActive
                              ? "text-[#101418]"
                              : "text-[#657078]/60 group-hover:text-[#101418]"
                          }`}
                        >
                          <ArrowUpRight className="w-5 h-5" />
                        </motion.span>
                      </div>

                      {/* Supporting Description Reveal on Active */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={
                              shouldReduceMotion
                                ? { opacity: 1, height: "auto" }
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: "auto" }}
                            exit={
                              shouldReduceMotion
                                ? { opacity: 0, height: 0 }
                                : { opacity: 0, height: 0 }
                            }
                            transition={{ duration: 0.34, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 pl-[40px] xl:pl-[44px] pr-8 space-y-2">
                              <p className="text-[14.5px] leading-[1.65] text-[#657078]">
                                {service.description}
                              </p>
                              <div className="flex items-center gap-3 text-[12.5px] font-medium">
                                <span className="text-[#B98A4B]">
                                  {service.category}
                                </span>
                                <span aria-hidden="true" className="text-[#E5E7EB]">
                                  •
                                </span>
                                <span className="text-[#101418]">
                                  {getServiceStatusLabel(service)}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT 50% — Sticky Crossfading Featured Photograph */}
          <div className="w-1/2 lg:sticky lg:top-[104px] self-start">
            {activeService && activePhoto && (
              <div>
                {/* Horizontal Clipping Mask Creative Initial Reveal */}
                <motion.div
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  animate={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.85,
                    delay: shouldReduceMotion ? 0 : 0.16,
                    ease: EASE,
                  }}
                  className="relative aspect-[5/4] w-full rounded-[20px] overflow-hidden bg-[#ECECE8]"
                >
                  <motion.div
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.95,
                      delay: shouldReduceMotion ? 0 : 0.16,
                      ease: EASE,
                    }}
                    className="relative w-full h-full"
                  >
                    <AnimatePresence mode="sync" initial={false}>
                      <motion.div
                        key={activeService.id}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{
                          duration: shouldReduceMotion ? 0.01 : 0.65,
                          ease: EASE,
                        }}
                        onClick={() => onSelectService(activeService)}
                        className="absolute inset-0 cursor-pointer"
                      >
                        <Image
                          src={activePhoto.src}
                          alt={activePhoto.alt}
                          fill
                          priority={safeIndex === 0}
                          sizes="(max-width: 1023px) 100vw, 45vw"
                          className="object-cover object-center"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </motion.div>

                {/* Minimal Editorial Caption */}
                <div className="mt-4 flex items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
                  <div className="min-w-0 flex items-baseline gap-3">
                    <span className="text-[12.5px] font-semibold text-[#B98A4B] tabular-nums shrink-0">
                      {String(safeIndex + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                          key={`cap-${activeService.id}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="text-[15px] font-medium text-[#101418] truncate"
                        >
                          {activeService.title}
                        </motion.p>
                      </AnimatePresence>
                      <p className="text-[13px] text-[#657078] truncate">
                        {activeService.category} · {getServiceStatusLabel(activeService)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(activeService)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#101418] hover:text-[#B98A4B] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>View details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE & TABLET LAYOUT (< 1024px) — Responsive Swipe Photo + Tap Directory */}
        <div className="lg:hidden pt-8 space-y-6">
          {activeService && activePhoto && (
            <div>
              {/* Swipeable 4:3 Photograph */}
              <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-[#ECECE8]">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={`mob-${activeService.id}`}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.55,
                      ease: EASE,
                    }}
                    drag={serviceCount > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleMobileSwipe}
                    className="absolute inset-0 cursor-grab active:cursor-grabbing"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      priority
                      sizes="100vw"
                      className="object-cover object-center pointer-events-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Caption & Swipe Controls */}
              <div className="mt-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[#B98A4B] uppercase tracking-[0.12em]">
                    {String(safeIndex + 1).padStart(2, "0")} · {activeService.category}
                  </p>
                  <p className="text-[16px] font-medium text-[#101418] truncate">
                    {activeService.title}
                  </p>
                </div>

                {serviceCount > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={stepPrev}
                      aria-label="Previous service"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E5E7EB] bg-white text-[#101418] hover:border-[#101418] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={stepNext}
                      aria-label="Next service"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E5E7EB] bg-white text-[#101418] hover:border-[#101418] cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tappable Service Index Selector / Accordion Directory */}
          <div className="border-t border-[#E5E7EB]">
            {services.map((service, idx) => {
              const isActive = idx === safeIndex;
              return (
                <div key={`mob-row-${service.id}`} className="border-b border-[#E5E7EB]">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="w-full py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`text-[12.5px] font-semibold tabular-nums shrink-0 ${
                          isActive ? "text-[#B98A4B]" : "text-[#657078]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-[20px] sm:text-[23px] font-medium tracking-[-0.025em] leading-snug ${
                          isActive ? "text-[#101418]" : "text-[#657078]"
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isActive ? "text-[#101418] rotate-45" : "text-[#657078]"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1, height: "auto" }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pl-8 space-y-3">
                          <p className="text-[14.5px] leading-[1.6] text-[#657078]">
                            {service.description}
                          </p>
                          <div className="flex items-center justify-between gap-3 flex-wrap">
                            <span className="text-[12.5px] font-medium text-[#B98A4B]">
                              {getServiceStatusLabel(service)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectService(service)}
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[#E5E7EB] bg-white text-[13.5px] font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                            >
                              <span>Service Details</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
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
