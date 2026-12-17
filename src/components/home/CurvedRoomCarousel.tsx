"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useCms, RoomItem } from "@/context/CmsContext";
import { ChevronLeft, ChevronRight, ArrowUpRight, Users } from "lucide-react";
import { RoomDetailsSheet } from "@/components/home/RoomDetailsSheet";
import { TextReveal } from "@/components/animations/TextReveal";
import { EASE, SPRING, useResponsiveMotion } from "@/components/animations/motion-config";

export function CurvedRoomCarousel() {
  const { rooms } = useCms();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);
  const [hasUnfolded, setHasUnfolded] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();
  const isStageInView = useInView(stageRef, { once: true, amount: 0.22 });

  useEffect(() => {
    if (!isStageInView) return;
    const t = setTimeout(() => setHasUnfolded(true), 850);
    return () => clearTimeout(t);
  }, [isStageInView]);

  const count = rooms.length;
  if (count === 0) return null;

  const safeActive = Math.min(activeIndex, count - 1);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const getRelativeOffset = (idx: number) => {
    let diff = idx - safeActive;
    if (count > 2) {
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
    }
    return diff;
  };

  const handleCardClick = (idx: number, offset: number, room: RoomItem) => {
    if (offset !== 0) {
      setActiveIndex(idx);
    } else {
      setSelectedRoom(room);
    }
  };

  const showUnfolded = shouldReduceMotion || isStageInView;

  return (
    <section
      id="rooms-carousel"
      className="py-20 sm:py-28 lg:py-36 bg-white overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8">
        <TextReveal className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <h2 className="text-section-ref text-[#0F141C]">
            Find Your{" "}
            <span className="font-italic-accent block sm:inline">
              Perfect Stay.
            </span>
          </h2>
          <p className="mt-4 text-[16px] sm:text-[18px] text-[#8B919B] max-w-[520px] mx-auto leading-[1.6]">
            Warmly insulated mountain rooms at 4,130 metres, crafted for quiet
            rest beneath the Annapurna peaks.
          </p>
        </TextReveal>

        {/* 3D Curved Coverflow Stage with Unfold Entrance */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-label="Room Showcase Carousel"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") goPrev();
            if (e.key === "ArrowRight") goNext();
          }}
          onPointerDown={(e) => {
            dragStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartX.current === null) return;
            const delta = e.clientX - dragStartX.current;
            if (delta < -45) goNext();
            if (delta > 45) goPrev();
            dragStartX.current = null;
          }}
          className="relative h-[440px] sm:h-[520px] lg:h-[540px] flex items-center justify-center select-none focus:outline-none cursor-grab active:cursor-grabbing"
          style={{ perspective: "1600px" }}
        >
          {rooms.map((room, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            if (!isVisible && count > 4) return null;

            const targetX =
              offset === 0
                ? 0
                : offset * (isMobile ? 255 : absOffset === 1 ? 340 : 300);
            const targetY =
              absOffset === 0 ? 0 : absOffset === 1 ? 24 : 68;
            const targetZ =
              isMobile || absOffset === 0
                ? 0
                : absOffset === 1
                ? -90
                : -210;
            const targetRotateY =
              isMobile || offset === 0 ? 0 : -offset * 12;
            const targetScale =
              absOffset === 0 ? 1 : absOffset === 1 ? 0.91 : 0.82;
            const targetOpacity =
              absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.55;

            const unfoldDelay = hasUnfolded
              ? 0
              : isCenter
              ? 0.08
              : absOffset === 1
              ? 0.24
              : 0.36;

            return (
              <motion.article
                key={room.id}
                onClick={() => handleCardClick(idx, offset, room)}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        x: 0,
                        y: 28,
                        z: -140,
                        rotateY: 0,
                        scale: 0.84,
                        opacity: 0,
                      }
                }
                animate={
                  !showUnfolded
                    ? {
                        x: 0,
                        y: 28,
                        z: -140,
                        rotateY: 0,
                        scale: 0.84,
                        opacity: 0,
                      }
                    : shouldReduceMotion || isMobile
                    ? {
                        x: targetX,
                        y: 0,
                        scale: isCenter ? 1 : 0.92,
                        opacity: isCenter ? 1 : 0.72,
                      }
                    : {
                        x: targetX,
                        y: targetY,
                        z: targetZ,
                        rotateY: targetRotateY,
                        scale: targetScale,
                        opacity: targetOpacity,
                      }
                }
                transition={
                  hasUnfolded
                    ? {
                        type: "spring",
                        ...SPRING,
                      }
                    : {
                        duration: 0.75,
                        delay: unfoldDelay,
                        ease: EASE,
                      }
                }
                style={{
                  zIndex: 20 - absOffset * 5,
                  transformStyle: "preserve-3d",
                }}
                className="absolute w-[280px] h-[390px] sm:w-[340px] sm:h-[456px] lg:w-[372px] lg:h-[488px] rounded-[26px] overflow-hidden bg-[#F3F4F6] shadow-[0_24px_60px_-20px_rgba(15,20,28,0.28)] cursor-pointer group"
              >
                <img
                  src={
                    room.images?.[0] ||
                    "/images/Lodge-in-Annapurna-base-camp.jpg"
                  }
                  alt={room.name}
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(14,20,34,0.85) 0%, rgba(14,20,34,0.25) 45%, transparent 100%)",
                  }}
                />

                <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-medium text-[#0F141C]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      room.available ? "bg-[#227255]" : "bg-[#B93C3C]"
                    }`}
                  />
                  <span>{room.available ? "Available" : "Reserved"}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-3">
                  <div className="flex items-center justify-between text-xs text-white/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Up to {room.capacity} Guests
                    </span>
                    <span>${room.pricePerNight} / night</span>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <h3 className="text-[22px] sm:text-[24px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                      {room.name}
                    </h3>
                    <span className="w-9 h-9 rounded-full bg-white text-[#0F141C] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Minimal Carousel Controls */}
        {count > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous room"
              className="w-11 h-11 rounded-full border border-[#E7E8EB] bg-white hover:bg-[#F2F3F5] text-[#0F141C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {rooms.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Select ${r.name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === safeActive
                      ? "w-7 bg-[#1B2236]"
                      : "w-1.5 bg-[#E7E8EB] hover:bg-[#8B919B]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next room"
              className="w-11 h-11 rounded-full border border-[#E7E8EB] bg-white hover:bg-[#F2F3F5] text-[#0F141C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <RoomDetailsSheet
        room={selectedRoom}
        rooms={rooms}
        onClose={() => setSelectedRoom(null)}
        onSelectRoom={(r) => {
          setSelectedRoom(r);
          const foundIdx = rooms.findIndex((item) => item.id === r.id);
          if (foundIdx !== -1) setActiveIndex(foundIdx);
        }}
      />
    </section>
  );
}
