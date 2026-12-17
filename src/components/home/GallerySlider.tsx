"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useCms, GalleryItem } from "@/context/CmsContext";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { useResponsiveMotion } from "@/components/animations/motion-config";

export function GallerySlider() {
  const { gallery } = useCms();
  const stickySectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [maxTravel, setMaxTravel] = useState(0);

  const shouldReduceMotion = useReducedMotion();
  const { isDesktop } = useResponsiveMotion();

  const items: GalleryItem[] = gallery.slice(0, 8);

  const measureTravel = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const travel = Math.max(0, track.scrollWidth - track.clientWidth);
    setMaxTravel(travel);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    measureTravel();
    const track = trackRef.current;
    if (!track) return;

    const ro = new ResizeObserver(measureTravel);
    ro.observe(track);
    window.addEventListener("resize", measureTravel, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureTravel);
    };
  }, [isDesktop, measureTravel, items.length]);

  const { scrollYProgress } = useScroll({
    target: stickySectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTravel]);

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  const nudgeDesktopScroll = (dir: number) => {
    if (!stickySectionRef.current) return;
    const step = 360 * dir;
    window.scrollBy({ top: step, behavior: "smooth" });
  };

  const scrollMobileBy = (dir: number) => {
    mobileScrollRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="bg-white">
      {/* Desktop Sticky Horizontal Scroll Experience */}
      {isDesktop && !shouldReduceMotion ? (
        <div
          ref={stickySectionRef}
          className="relative"
          style={{
            height: maxTravel > 0 ? `calc(100svh + ${maxTravel}px)` : "auto",
          }}
        >
          <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden py-16">
            <div className="w-full max-w-[1200px] mx-auto px-8 mb-10 flex items-end justify-between gap-6">
              <TextReveal>
                <h2 className="text-section-heading text-[#0F141C]">
                  Moments From{" "}
                  <span className="font-italic-accent block">Base Camp.</span>
                </h2>
              </TextReveal>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => nudgeDesktopScroll(-1)}
                  aria-label="Previous photos"
                  className="w-10 h-10 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeDesktopScroll(1)}
                  aria-label="Next photos"
                  className="w-10 h-10 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <Link
                  href="/gallery"
                  className="h-10 px-5 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] text-sm font-medium text-[#0F141C] inline-flex items-center gap-1.5"
                >
                  <span>View Full Gallery</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <motion.div
                ref={trackRef}
                style={{ x }}
                className="flex items-center gap-7 px-16 w-max"
              >
                {items.map((item, idx) => {
                  const isPortrait = idx % 2 === 0;
                  const tiltClass =
                    idx % 3 === 0
                      ? "-rotate-1"
                      : idx % 3 === 1
                      ? "rotate-1"
                      : "rotate-0";

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className={`group shrink-0 text-left focus:outline-none cursor-pointer transition-transform duration-300 hover:rotate-0 ${tiltClass}`}
                    >
                      <div
                        className={`relative rounded-[24px] overflow-hidden bg-[#F3F4F6] ${
                          isPortrait
                            ? "w-[300px] h-[390px]"
                            : "w-[400px] h-[300px]"
                        }`}
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 text-sm font-medium text-[#0F141C] max-w-[280px] truncate">
                        {item.title}
                      </p>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            {/* Thin Horizontal Progress Indicator */}
            <div className="w-full max-w-[1200px] mx-auto px-8 mt-8">
              <div className="h-[2px] w-full bg-[#E7E8EB] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#1B2236] origin-left"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile / Tablet / Reduced-Motion Native Touch Horizontal Strip */
        <div className="py-20 sm:py-28 overflow-hidden">
          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="text-section-heading text-[#0F141C]">
              Moments From{" "}
              <span className="font-italic-accent block">Base Camp.</span>
            </h2>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollMobileBy(-1)}
                aria-label="Scroll gallery left"
                className="w-10 h-10 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileBy(1)}
                aria-label="Scroll gallery right"
                className="w-10 h-10 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <Link
                href="/gallery"
                className="h-10 px-5 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] text-sm font-medium text-[#0F141C] inline-flex items-center gap-1.5"
              >
                <span>View Full Gallery</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div
            ref={mobileScrollRef}
            className="flex items-center gap-5 overflow-x-auto px-5 sm:px-8 pb-4 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, idx) => {
              const isPortrait = idx % 2 === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group shrink-0 snap-center text-left focus:outline-none cursor-pointer"
                >
                  <div
                    className={`relative rounded-[20px] overflow-hidden bg-[#F3F4F6] ${
                      isPortrait
                        ? "w-[250px] h-[330px]"
                        : "w-[310px] h-[240px]"
                    }`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-[#0F141C] max-w-[250px] truncate">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-[#0E1422]/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close image"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={activeItem.imageUrl}
            alt={activeItem.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[90vw] object-contain rounded-2xl"
          />
        </div>
      )}
    </section>
  );
}
