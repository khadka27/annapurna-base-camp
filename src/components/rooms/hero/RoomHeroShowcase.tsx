"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { RoomItem } from "@/context/CmsContext";
import { EASE } from "@/components/animations/motion-config";
import type { RoomHeroSlide } from "./room-hero-utils";

interface RoomHeroShowcaseProps {
  slides: RoomHeroSlide[];
  scrollYProgress: MotionValue<number>;
  onInspectRoom?: (room: RoomItem) => void;
}

function isNextImageOptimizedHost(src: string): boolean {
  if (!src) return false;
  if (src.startsWith("/")) return true;
  try {
    const parsed = new URL(src);
    return parsed.hostname === "images.unsplash.com";
  } catch {
    return false;
  }
}

const SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 220,
  damping: 29,
  mass: 0.9,
};

const REDUCED_TRANSITION = {
  duration: 0.25,
  ease: EASE,
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "15%" : "-15%",
    scale: 0.92,
    opacity: 0.5,
  }),
  center: {
    x: "0%",
    scale: 1,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-14%" : "14%",
    scale: 0.94,
    opacity: 0,
  }),
};

export function RoomHeroShowcase({
  slides,
  scrollYProgress,
  onInspectRoom,
}: RoomHeroShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(containerRef, { amount: 0.25 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(false);

  const safeLength = Math.max(slides.length, 1);
  const safeIndex = activeIndex % safeLength;
  const currentSlide = slides[safeIndex] || slides[0];
  const nextSlide =
    safeLength > 1 ? slides[(safeIndex + 1) % safeLength] : null;

  // Scroll-driven image expansion & subtle border radius tightening on desktop
  const frameScale = useTransform(scrollYProgress, (v) =>
    shouldReduceMotion ? 1 : 1 + v * 0.045
  );
  const frameRadius = useTransform(scrollYProgress, (v) =>
    shouldReduceMotion ? 26 : 26 - v * 12
  );

  useEffect(() => {
    const onVisibility = () => setIsPageHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const goToIndex = useCallback(
    (target: number, explicitDir?: number) => {
      if (safeLength <= 1) return;
      const wrapped = ((target % safeLength) + safeLength) % safeLength;
      if (wrapped === safeIndex) return;
      const computedDir =
        explicitDir !== undefined
          ? explicitDir
          : target > safeIndex
            ? 1
            : -1;
      setDirection(computedDir);
      setActiveIndex(wrapped);
    },
    [safeIndex, safeLength]
  );

  const handleNext = useCallback(() => {
    goToIndex(safeIndex + 1, 1);
  }, [goToIndex, safeIndex]);

  const handlePrev = useCallback(() => {
    goToIndex(safeIndex - 1, -1);
  }, [goToIndex, safeIndex]);

  // Quietly advance when visible & idle
  useEffect(() => {
    if (
      safeLength <= 1 ||
      shouldReduceMotion ||
      isPaused ||
      !isInView ||
      isPageHidden
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % safeLength);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [safeLength, shouldReduceMotion, isPaused, isInView, isPageHidden]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);

    if (safeLength <= 1) return;
    if (info.offset.x < -48 || info.velocity.x < -280) {
      handleNext();
    } else if (info.offset.x > 48 || info.velocity.x > 280) {
      handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  if (!currentSlide) return null;

  const progressRatio = (safeIndex + 1) / safeLength;
  const formattedIndex = String(safeIndex + 1).padStart(2, "0");
  const formattedTotal = String(safeLength).padStart(2, "0");

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Himalayan rooms photography"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsPaused(false);
        }
      }}
      className="w-full select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-4 rounded-[28px]"
    >
      {/* Interactive Split Stage: Active Frame + Partially Visible Next Frame */}
      <motion.div
        style={{ scale: frameScale }}
        className="flex items-stretch gap-3 sm:gap-4 lg:gap-5 origin-center will-change-transform"
      >
        {/* Active Primary Photograph */}
        <motion.div
          style={{ borderRadius: frameRadius }}
          className={`relative overflow-hidden bg-[#F2F3F5] shadow-[0_24px_60px_-22px_rgba(15,20,28,0.18)] ${
            nextSlide
              ? "w-[88%] sm:w-[86%] xl:w-[87%]"
              : "w-full"
          } aspect-[4/3] sm:aspect-[16/10] lg:aspect-[14/10] rounded-[20px] sm:rounded-[26px]`}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentSlide.key}
              custom={direction}
              variants={shouldReduceMotion ? undefined : slideVariants}
              initial={shouldReduceMotion ? { opacity: 0 } : "enter"}
              animate={shouldReduceMotion ? { opacity: 1 } : "center"}
              exit={shouldReduceMotion ? { opacity: 0 } : "exit"}
              transition={
                shouldReduceMotion ? REDUCED_TRANSITION : SLIDE_SPRING
              }
              drag={safeLength > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragStart={() => {
                isDraggingRef.current = true;
              }}
              onDragEnd={handleDragEnd}
              onClick={() => {
                if (isDraggingRef.current) return;
                if (currentSlide.room && onInspectRoom) {
                  onInspectRoom(currentSlide.room);
                }
              }}
              className={`absolute inset-0 ${
                safeLength > 1
                  ? "cursor-grab active:cursor-grabbing"
                  : currentSlide.room && onInspectRoom
                    ? "cursor-pointer"
                    : ""
              }`}
            >
              <Image
                src={currentSlide.image}
                alt={`${currentSlide.name} at Annapurna Guest House`}
                fill
                priority={safeIndex === 0}
                unoptimized={!isNextImageOptimizedHost(currentSlide.image)}
                sizes="(max-width: 1023px) 92vw, 52vw"
                className="object-cover object-center pointer-events-none"
              />

              {/* Subtle bottom vignette solely for bottom-right quick inspect affordance */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F141C]/25 via-transparent to-transparent"
              />

              {currentSlide.room && onInspectRoom && (
                <div className="pointer-events-none absolute bottom-4 right-4 sm:bottom-5 sm:right-5 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-sm px-3.5 py-1.5 text-[12px] font-medium text-[#0F141C] shadow-sm">
                  <span>View Suite</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#53616B]" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Partially Visible Next Photograph */}
        {nextSlide && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next room preview: ${nextSlide.name}`}
            className="group relative flex-1 min-w-[40px] overflow-hidden rounded-[18px] sm:rounded-[24px] bg-[#F2F3F5] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`peek-${nextSlide.key}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0.6 }
                    : { opacity: 0.45, scale: 0.96 }
                }
                animate={{ opacity: 0.85, scale: 0.95 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0.4 }
                    : { opacity: 0.4, scale: 0.92 }
                }
                transition={{ duration: 0.45, ease: EASE }}
                className="absolute inset-0 overflow-hidden rounded-[18px] sm:rounded-[24px] transition-transform duration-500 group-hover:scale-100 group-hover:opacity-100"
              >
                <Image
                  src={nextSlide.image}
                  alt=""
                  fill
                  unoptimized={!isNextImageOptimizedHost(nextSlide.image)}
                  sizes="(max-width: 1023px) 16vw, 12vw"
                  className="object-cover object-left pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0F141C]/10 transition-opacity duration-300 group-hover:opacity-0"
                />
              </motion.div>
            </AnimatePresence>
          </button>
        )}
      </motion.div>

      {/* Editorial Caption, Price & Minimal Controls Rail */}
      <div className="mt-4 sm:mt-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          {/* Room Name (vertical mask) & View Subtitle */}
          <div className="min-w-0 flex-1">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`name-${currentSlide.key}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { y: "-80%", opacity: 0 }
                  }
                  transition={{ duration: 0.42, ease: EASE }}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5"
                >
                  {currentSlide.room && onInspectRoom ? (
                    <button
                      type="button"
                      onClick={() => onInspectRoom(currentSlide.room!)}
                      className="text-left text-[19px] sm:text-[22px] font-medium tracking-[-0.025em] text-[#0F141C] hover:text-[#1B2236] transition-colors cursor-pointer truncate"
                    >
                      {currentSlide.name}
                    </button>
                  ) : (
                    <span className="text-[19px] sm:text-[22px] font-medium tracking-[-0.025em] text-[#0F141C] truncate">
                      {currentSlide.name}
                    </span>
                  )}

                  {currentSlide.photoLabel && (
                    <span className="text-[12.5px] font-medium text-[#8B919B]">
                      {currentSlide.photoLabel}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="overflow-hidden mt-0.5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`sub-${currentSlide.key}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="text-[13.5px] sm:text-[14px] text-[#53616B] truncate"
                >
                  {currentSlide.subtitle}
                  {currentSlide.size ? ` · ${currentSlide.size}` : ""}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Actual Nightly Price + Counter & Prev/Next Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-5 shrink-0">
            {currentSlide.pricePerNight !== null && (
              <div className="text-left sm:text-right">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`price-${currentSlide.key}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                    }
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex items-baseline gap-1"
                  >
                    <span className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.025em] text-[#0F141C] tabular-nums">
                      ${currentSlide.pricePerNight}
                    </span>
                    <span className="text-[13px] text-[#53616B]">/ night</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {safeLength > 1 && (
              <div className="flex items-center gap-2">
                {/* Animated Slide Counter */}
                <div
                  aria-live="polite"
                  className="mr-1 inline-flex items-center gap-1 text-[13px] font-medium text-[#53616B] tabular-nums"
                >
                  <span className="overflow-hidden inline-flex h-[18px] items-center text-[#0F141C] font-semibold">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={formattedIndex}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { y: 10, opacity: 0 }
                        }
                        animate={{ y: 0, opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { y: -10, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: EASE }}
                      >
                        {formattedIndex}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="text-[#8B919B]">/</span>
                  <span className="text-[#8B919B]">{formattedTotal}</span>
                </div>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous room photograph"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E7E8EB] bg-white text-[#0F141C] hover:border-[#1B2236] hover:bg-[#1B2236] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next room photograph"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E7E8EB] bg-white text-[#0F141C] hover:border-[#1B2236] hover:bg-[#1B2236] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Thin Horizontal Progress Line */}
        {safeLength > 1 && (
          <div className="relative h-[2px] w-full bg-[#E7E8EB] overflow-hidden rounded-full">
            <motion.div
              className="absolute inset-y-0 left-0 w-full bg-[#1B2236] origin-left rounded-full"
              initial={false}
              animate={{ scaleX: progressRatio }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.2 }
                  : { type: "spring", stiffness: 220, damping: 28 }
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
