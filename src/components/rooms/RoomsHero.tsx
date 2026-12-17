"use client";

import React, { useMemo, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, BedDouble, Calendar, Mountain, Users } from "lucide-react";
import type { BookingRecord, RoomItem } from "@/context/CmsContext";
import { EASE } from "@/components/animations/motion-config";
import { RoomHeroShowcase } from "./hero/RoomHeroShowcase";
import {
  buildRoomHeroSlides,
  computeVerifiedRoomStats,
} from "./hero/room-hero-utils";

interface RoomsHeroProps {
  rooms: RoomItem[];
  bookings: BookingRecord[];
  checkIn?: string;
  checkOut?: string;
  onExploreRooms: () => void;
  onCheckAvailability: () => void;
  onInspectRoom?: (room: RoomItem) => void;
  searchBar?: React.ReactNode;
}

export function RoomsHero({
  rooms,
  bookings,
  checkIn,
  checkOut,
  onExploreRooms,
  onCheckAvailability,
  onInspectRoom,
  searchBar,
}: RoomsHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const slides = useMemo(() => buildRoomHeroSlides(rooms), [rooms]);
  const stats = useMemo(
    () => computeVerifiedRoomStats(rooms, bookings, checkIn, checkOut),
    [rooms, bookings, checkIn, checkOut]
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.7,
  });

  // Gentle scroll choreography (disabled cleanly for reduced motion)
  const leftHeadingY = useTransform(
    smoothProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : -44]
  );
  const supportingOpacity = useTransform(
    smoothProgress,
    [0, 0.75],
    [1, shouldReduceMotion ? 1 : 0.42]
  );

  return (
    <section
      ref={heroRef}
      className="relative w-full bg-white text-[#0F141C] overflow-x-clip pt-[100px] sm:pt-[112px] lg:pt-[122px] pb-6 sm:pb-8 lg:pb-10 lg:min-h-[80svh] flex flex-col justify-between"
    >
      {/* Main Asymmetrical Split Canvas (Desktop: 42% Left Content / 58% Right Photography) */}
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex-1 flex items-center">
        <div className="w-full flex flex-col lg:flex-row lg:items-center gap-9 sm:gap-11 lg:gap-10 xl:gap-14">
          {/* Left Editorial Column (42%) */}
          <motion.div
            style={{ y: leftHeadingY }}
            className="w-full lg:w-[42%] flex flex-col items-start min-w-0"
          >
            {/* Small Editorial Label */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.5, ease: EASE }}
              className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#53616B]"
            >
              Accommodation • 4,130 Metres
            </motion.p>

            {/* Primary Heading: Inter Tight + Playfair Display SemiBold Italic */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.65,
                delay: shouldReduceMotion ? 0 : 0.06,
                ease: EASE,
              }}
              className="mt-3.5 sm:mt-4 text-[clamp(42px,10.5vw,58px)] sm:text-[clamp(52px,5.5vw,88px)] xl:text-[clamp(56px,5.8vw,104px)] font-medium leading-[1.02] tracking-[-0.045em] text-[#0F141C]"
            >
              <span className="block">Rest Above</span>
              <span className="block font-italic-accent font-semibold text-[#1B2236]">
                the Clouds.
              </span>
            </motion.h1>

            {/* Description + CTAs + Verified Stats */}
            <motion.div
              style={{ opacity: supportingOpacity }}
              className="w-full"
            >
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.6,
                  delay: shouldReduceMotion ? 0 : 0.12,
                  ease: EASE,
                }}
                className="mt-5 sm:mt-6 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#53616B] max-w-[440px]"
              >
                Warm bedding, peaceful surroundings and breathtaking Himalayan
                views after a day on the trail.
              </motion.p>

              {/* Actions: Full-width stack on mobile, crisp inline pair on >= sm */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.6,
                  delay: shouldReduceMotion ? 0 : 0.18,
                  ease: EASE,
                }}
                className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
              >
                <button
                  type="button"
                  onClick={onExploreRooms}
                  className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[50px] px-7 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
                >
                  <span>Explore Rooms</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onCheckAvailability}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[50px] px-6 rounded-full border border-[#E7E8EB] bg-white hover:border-[#1B2236] text-[#0F141C] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
                >
                  <Calendar className="w-4 h-4 text-[#53616B]" />
                  <span>Check Availability</span>
                </button>
              </motion.div>

              {/* Verified Room Information */}
              {stats.totalRooms > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.6,
                    delay: shouldReduceMotion ? 0 : 0.24,
                    ease: EASE,
                  }}
                  className="mt-7 sm:mt-9 pt-5 border-t border-[#E7E8EB] flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] font-medium text-[#53616B]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[#0F141C]">
                    <BedDouble className="w-4 h-4 text-[#8B919B]" />
                    <span className="tabular-nums">
                      {stats.totalRooms}{" "}
                      {stats.totalRooms === 1 ? "Verified Suite" : "Verified Rooms"}
                    </span>
                  </span>

                  {stats.minPrice !== null && (
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden="true" className="text-[#E7E8EB]">
                        •
                      </span>
                      <span className="tabular-nums">
                        From ${stats.minPrice} / night
                      </span>
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true" className="text-[#E7E8EB]">
                      •
                    </span>
                    <Users className="w-3.5 h-3.5 text-[#8B919B]" />
                    <span className="tabular-nums">
                      Up to {stats.maxCapacity}{" "}
                      {stats.maxCapacity === 1 ? "Guest" : "Guests"}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true" className="text-[#E7E8EB]">
                      •
                    </span>
                    <Mountain className="w-3.5 h-3.5 text-[#8B919B]" />
                    <span className="tabular-nums">
                      {stats.availableRooms} Currently Open
                    </span>
                  </span>
                </motion.div>
              )}
            </motion.div>
          </motion.div>

          {/* Right Photography Showcase (58%) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.7,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: EASE,
            }}
            className="w-full lg:w-[58%] min-w-0"
          >
            <RoomHeroShowcase
              slides={slides}
              scrollYProgress={smoothProgress}
              onInspectRoom={onInspectRoom}
            />
          </motion.div>
        </div>
      </div>

      {/* Floating Booking Search anchored cleanly near the bottom of the hero */}
      {searchBar && (
        <div className="relative z-30 mt-8 sm:mt-10 lg:mt-12">{searchBar}</div>
      )}
    </section>
  );
}
