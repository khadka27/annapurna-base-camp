"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

interface RoomLightboxProps {
  open: boolean;
  images: string[];
  initialIndex?: number;
  roomName: string;
  onClose: () => void;
}

export function RoomLightbox({
  open,
  images,
  initialIndex = 0,
  roomName,
  onClose,
}: RoomLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeImages =
    images.length > 0 ? images : ["/images/room-deluxe.jpg"];
  const [index, setIndex] = useState(
    Math.min(Math.max(initialIndex, 0), safeImages.length - 1)
  );
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (open) {
      setIndex(Math.min(Math.max(initialIndex, 0), safeImages.length - 1));
    }
  }, [open, initialIndex, safeImages.length]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && safeImages.length > 1) {
        setIndex((i) => (i - 1 + safeImages.length) % safeImages.length);
      } else if (e.key === "ArrowRight" && safeImages.length > 1) {
        setIndex((i) => (i + 1) % safeImages.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, safeImages.length]);

  const goPrev = () =>
    setIndex((i) => (i - 1 + safeImages.length) % safeImages.length);
  const goNext = () => setIndex((i) => (i + 1) % safeImages.length);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label={`${roomName} photo gallery`}
          className="fixed inset-0 z-[120] bg-[#0B1018]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/60 font-medium">
                Gallery
              </p>
              <h2 className="text-[17px] sm:text-[20px] font-medium text-white truncate">
                {roomName}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-white/75 tabular-nums">
                {index + 1} / {safeImages.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen gallery"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0 select-none"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchStartX === null || safeImages.length <= 1) return;
              const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
              if (diff > 45) goPrev();
              else if (diff < -45) goNext();
              setTouchStartX(null);
            }}
          >
            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors mr-4 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="relative w-full max-w-[1100px] h-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-[16px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={safeImages[index]}
                  src={safeImages[index]}
                  alt={`${roomName} — photo ${index + 1}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.985 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.985 }
                  }
                  transition={{ duration: 0.25, ease: EASE }}
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-[14px]"
                />
              </AnimatePresence>
            </div>

            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-4 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Thumbnail Strip */}
          {safeImages.length > 1 ? (
            <div
              className="flex items-center justify-center gap-2 overflow-x-auto pb-1 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {safeImages.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View photo ${i + 1}`}
                  className={`relative w-16 h-11 rounded-[8px] overflow-hidden shrink-0 border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    i === index
                      ? "border-white opacity-100 scale-105"
                      : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="h-4" />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
