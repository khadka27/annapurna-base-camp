"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { FavoriteButton } from "./FavoriteButton";

interface RoomImageCarouselProps {
  images: string[];
  roomName: string;
  availabilityStatus: "Available" | "Booked" | "Check dates";
  saved: boolean;
  onToggleSave: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onOpenLightbox: (index: number) => void;
  onOpenQuickView?: () => void;
  aspectClass?: string;
  className?: string;
}

export function RoomImageCarousel({
  images,
  roomName,
  availabilityStatus,
  saved,
  onToggleSave,
  onOpenLightbox,
  onOpenQuickView,
  aspectClass = "aspect-[16/10]",
  className = "",
}: RoomImageCarouselProps) {
  const safeImages =
    images.length > 0 ? images : ["/images/room-deluxe.jpg"];
  const [activeIdx, setActiveIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const clampedIdx = Math.min(activeIdx, safeImages.length - 1);

  const goPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((i) => (i - 1 + safeImages.length) % safeImages.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((i) => (i + 1) % safeImages.length);
  };

  const statusColor =
    availabilityStatus === "Available"
      ? "text-[#15805A]"
      : availabilityStatus === "Booked"
        ? "text-[#B93C3C]"
        : "text-[#0F141C]";

  const statusDotColor =
    availabilityStatus === "Available"
      ? "bg-[#15805A]"
      : availabilityStatus === "Booked"
        ? "bg-[#B93C3C]"
        : "bg-[#C49552]";

  return (
    <div
      className={`group/carousel relative w-full ${aspectClass} overflow-hidden rounded-[16px] bg-[#F7F8FA] select-none ${className}`}
      onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touchStartX === null || safeImages.length <= 1) return;
        const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
        if (diff > 40) {
          setActiveIdx(
            (i) => (i - 1 + safeImages.length) % safeImages.length
          );
        } else if (diff < -40) {
          setActiveIdx((i) => (i + 1) % safeImages.length);
        }
        setTouchStartX(null);
      }}
    >
      {/* Image track */}
      <button
        type="button"
        onClick={() =>
          onOpenQuickView ? onOpenQuickView() : onOpenLightbox(clampedIdx)
        }
        aria-label={`Inspect ${roomName}`}
        className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-inset cursor-pointer"
      >
        <img
          src={safeImages[clampedIdx]}
          alt={`${roomName} — view ${clampedIdx + 1}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/carousel:scale-105"
        />
      </button>

      {/* Subtle gradient for bottom controls readability */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />

      {/* Top-left restrained white availability badge */}
      <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-medium tracking-tight shadow-[0_2px_10px_rgba(15,20,28,0.1)] backdrop-blur-sm">
        <span className={`w-1.5 h-1.5 rounded-full ${statusDotColor}`} />
        <span className={statusColor}>{availabilityStatus}</span>
      </div>

      {/* Top-right favorite + fullscreen gallery controls */}
      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onOpenLightbox(clampedIdx);
          }}
          aria-label={`Open fullscreen gallery for ${roomName}`}
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/90 hover:bg-white text-[#0F141C] shadow-[0_2px_10px_rgba(15,20,28,0.14)] backdrop-blur-sm md:opacity-0 md:group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
        >
          <Maximize2 className="w-4 h-4" strokeWidth={1.8} />
        </button>

        <FavoriteButton
          saved={saved}
          onToggle={onToggleSave}
          roomName={roomName}
        />
      </div>

      {/* Previous & Next arrows */}
      {safeImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous photo of ${roomName}`}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/92 hover:bg-white text-[#0F141C] shadow-[0_2px_8px_rgba(15,20,28,0.16)] md:opacity-0 md:group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label={`Next photo of ${roomName}`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/92 hover:bg-white text-[#0F141C] shadow-[0_2px_8px_rgba(15,20,28,0.16)] md:opacity-0 md:group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
            {safeImages.slice(0, 6).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
                aria-label={`Show photo ${idx + 1} of ${safeImages.length}`}
                className={`h-1.5 rounded-full transition-all focus-visible:outline-none ${
                  idx === clampedIdx
                    ? "w-4 bg-white"
                    : "w-1.5 bg-white/55 hover:bg-white/85"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
