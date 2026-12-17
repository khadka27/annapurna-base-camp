"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useCms } from "@/context/CmsContext";
import { MorphingHeadline } from "@/components/home/MorphingHeadline";
import { EASE, useResponsiveMotion } from "@/components/animations/motion-config";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FALLBACK_SLIDES = [
  {
    id: "hero-1",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2400&q=85",
    tag: "Annapurna Himalayas at Dawn",
  },
  {
    id: "hero-2",
    image:
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=2400&q=85",
    tag: "High-Altitude Alpine Ridges",
  },
  {
    id: "hero-3",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=85",
    tag: "Sunlit Mountain Sanctuary",
  },
];

export function CinematicHero() {
  const { heroConfig } = useCms();
  const shouldReduceMotion = useReducedMotion();
  const { isMobile, distanceFactor } = useResponsiveMotion();
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const slides =
    heroConfig.slides && heroConfig.slides.length > 0
      ? heroConfig.slides
      : FALLBACK_SLIDES;
  const slideCount = slides.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount <= 1) return;
    const interval = setInterval(
      nextSlide,
      heroConfig.autoSlideSpeed || 6500
    );
    return () => clearInterval(interval);
  }, [slideCount, heroConfig.autoSlideSpeed, nextSlide]);

  // Multi-layer scroll depth on hero ["start start", "end start"]
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const disableParallax = shouldReduceMotion || isMobile;
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, Math.round(90 * distanceFactor)]
  );
  const headingY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, Math.round(-80 * distanceFactor)]
  );
  const headingOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const descY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, Math.round(-110 * distanceFactor)]
  );
  const descOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const ctaY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, Math.round(-45 * distanceFactor)]
  );
  const ctaOpacity = useTransform(scrollYProgress, [0.15, 0.8], [1, 0]);

  const scrollToAvailability = () => {
    const el = document.getElementById("availability-search");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-[100svh] min-h-[560px] flex flex-col justify-between overflow-hidden bg-[#0E1422]"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = touchStartX.current - e.changedTouches[0].clientX;
        if (delta > 50) nextSlide();
        if (delta < -50) prevSlide();
        touchStartX.current = null;
      }}
    >
      {/* Background Layer: Load Zoom (1.12 -> 1) + Scroll Depth (1 -> 1.12 & y) */}
      <motion.div
        style={{
          scale: disableParallax ? 1 : bgScale,
          y: disableParallax ? 0 : bgY,
        }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
          className="w-full h-full relative"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.tag || "Annapurna Base Camp Himalayan peaks"}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  className="w-full h-full object-cover object-[50%_45%]"
                />
              </div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Photographic Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,18,38,0.52) 0%, rgba(14,24,48,0.34) 34%, rgba(5,10,30,0.06) 56%, rgba(8,12,32,0.44) 76%, rgba(4,6,20,0.74) 100%)",
        }}
      />

      {/* Upper-Center Heading with Scroll Depth */}
      <motion.div
        style={{
          y: disableParallax ? 0 : headingY,
          opacity: shouldReduceMotion ? 1 : headingOpacity,
          paddingTop: "clamp(130px, 18.5vh, 170px)",
        }}
        className="relative z-10 px-5 sm:px-8 drop-shadow-[0_2px_24px_rgba(8,14,28,0.35)]"
      >
        <MorphingHeadline />
      </motion.div>

      {/* Bottom Center Description + CTA */}
      <div className="relative z-10 px-5 sm:px-8 pb-10 sm:pb-14 flex flex-col items-center text-center gap-6">
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.75, ease: EASE }}
          style={{
            y: disableParallax ? 0 : descY,
            opacity: shouldReduceMotion ? 1 : descOpacity,
          }}
          className="max-w-[620px] text-[16px] sm:text-[18px] text-white/95 font-normal leading-[1.6] tracking-[-0.01em] drop-shadow-[0_1px_12px_rgba(4,6,20,0.45)]"
        >
          Warm rooms, authentic Nepali meals and mountain hospitality at 4,130
          metres in the heart of Annapurna Base Camp.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.95, ease: EASE }}
          style={{
            y: disableParallax ? 0 : ctaY,
            opacity: shouldReduceMotion ? 1 : ctaOpacity,
          }}
        >
          <button
            type="button"
            onClick={scrollToAvailability}
            className="group relative h-[66px] w-[min(340px,calc(100vw-48px))] rounded-full bg-white text-[#0F141C] text-[17px] font-medium flex items-center justify-center gap-3 shadow-[0_18px_40px_-14px_rgba(4,6,20,0.55)] hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-14px_rgba(4,6,20,0.65)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer overflow-hidden"
          >
            <span className="relative h-[22px] overflow-hidden inline-flex flex-col items-center">
              <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                Book Your Stay
              </span>
              <span
                aria-hidden="true"
                className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                Book Your Stay
              </span>
            </span>
            <span className="w-2 h-2 rounded-full bg-[#1B2236] transition-transform duration-200 group-hover:scale-125" />
          </button>
        </motion.div>
      </div>

      {/* Minimal Slide Controls */}
      {slideCount > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="hidden sm:flex items-center gap-2 absolute bottom-10 right-8 lg:right-[42px] z-20"
        >
          <div className="flex items-center gap-1.5 mr-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-[2px] transition-all duration-300 cursor-pointer ${
                  idx === currentSlide
                    ? "w-6 bg-white"
                    : "w-2.5 bg-white/40 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous background photo"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next background photo"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </section>
  );
}
