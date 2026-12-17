"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { useCms } from "@/context/CmsContext";
import { HeroBookingBar } from "@/components/HeroBookingBar";
import { Container } from "@/components/layout/Container";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function DynamicHero() {
  const { heroConfig, setSelectedRoomForBooking, rooms } = useCms();
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const slides = heroConfig.slides || [];
  const slideCount = slides.length;

  const nextSlide = useCallback(() => {
    if (slideCount === 0) return;
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    if (slideCount === 0) return;
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount <= 1) return;
    const interval = setInterval(nextSlide, heroConfig.autoSlideSpeed || 6500);
    return () => clearInterval(interval);
  }, [slideCount, heroConfig.autoSlideSpeed, nextSlide]);

  const handleBookNow = () => {
    if (rooms && rooms.length > 0) {
      setSelectedRoomForBooking(rooms[0]);
    }
  };

  return (
    <section
      className="relative bg-white"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (diff > 50) nextSlide();
        if (diff < -50) prevSlide();
        touchStartX.current = null;
      }}
    >
      {/* Full-Bleed Mountain Hero */}
      <div className="relative min-h-[85svh] lg:min-h-[92svh] flex items-center pt-28 pb-32 sm:pb-40 overflow-hidden bg-[#09151D]">
        <div className="absolute inset-0 pointer-events-none">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                idx === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.tag || "Annapurna Base Camp"}
                className={`w-full h-full object-cover object-center transition-transform duration-[10000ms] ease-out ${
                  idx === currentSlide ? "scale-[1.04]" : "scale-100"
                }`}
              />
            </div>
          ))}

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(9,21,29,0.78) 0%, rgba(9,21,29,0.44) 50%, rgba(9,21,29,0.18) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                "linear-gradient(to top, rgba(9,21,29,0.65) 0%, transparent 100%)",
            }}
          />
        </div>

        {/* Left-Aligned Editorial Composition */}
        <Container className="relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="space-y-1">
              <p className="text-editorial-label text-[#F2B465]">
                Annapurna Base Camp, Nepal
              </p>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B7C5CE]">
                4,130 Metres Above Sea Level
              </p>
            </div>

            <h1 className="text-hero text-[#F5F7F8]">
              Annapurna
              <span className="block">Guest House</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#F5F7F8]/90 leading-[1.7] max-w-[52ch]">
              Warm rooms, homemade meals and a place to rest beneath the
              Annapurna peaks.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleBookNow}
                className="px-7 py-3.5 rounded-lg bg-[#E9A34A] hover:bg-[#C58A3C] text-[#14242D] text-[15px] font-semibold transition-colors cursor-pointer min-h-[48px]"
              >
                Book Your Stay
              </button>

              <Link
                href="/rooms"
                className="px-7 py-3.5 rounded-lg border border-white/35 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-[15px] font-semibold transition-colors min-h-[48px] inline-flex items-center"
              >
                Explore Rooms
              </Link>
            </div>
          </div>
        </Container>

        {/* Minimal Carousel Progress & Arrows */}
        {slideCount > 1 && (
          <div className="absolute bottom-24 sm:bottom-28 right-5 sm:right-10 lg:right-16 z-20 flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 mr-1">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-[2px] transition-all duration-300 cursor-pointer ${
                    idx === currentSlide
                      ? "w-8 bg-[#F2B465]"
                      : "w-3 bg-white/40 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-lg border border-white/25 bg-[#09151D]/40 hover:bg-[#09151D]/70 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 rounded-lg border border-white/25 bg-[#09151D]/40 hover:bg-[#09151D]/70 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Floating Reservation Bar */}
      <div className="relative z-30 -mt-16 sm:-mt-20 pb-8">
        <Container>
          <HeroBookingBar />
        </Container>
      </div>
    </section>
  );
}
