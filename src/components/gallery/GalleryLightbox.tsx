"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryItem } from "@/context/CmsContext";
import { EASE } from "@/components/animations/motion-config";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
  onClose: () => void;
  sharedLayoutPrefix?: string;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  sharedLayoutPrefix,
}: GalleryLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const activePhoto =
    activeIndex !== null ? items[activeIndex] ?? null : null;

  const handleNext = useCallback(() => {
    if (items.length <= 1 || activeIndex === null) return;
    setZoomed(false);
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const handlePrev = useCallback(() => {
    if (items.length <= 1 || activeIndex === null) return;
    setZoomed(false);
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, onClose, handleNext, handlePrev]);

  return (
    <AnimatePresence>
      {activePhoto && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-[#0B1018]/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-8"
        >
          {/* Header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 text-white z-10"
          >
            <div className="min-w-0">
              <p className="text-[11.5px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                {activePhoto.category}
              </p>
              <h3 className="text-[17px] sm:text-[20px] font-medium text-white truncate">
                {activePhoto.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <span className="text-[13px] font-medium text-white/75 tabular-nums mr-1">
                {activeIndex + 1} / {items.length}
              </span>

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                aria-pressed={zoomed}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {zoomed ? (
                  <ZoomOut className="w-5 h-5" />
                ) : (
                  <ZoomIn className="w-5 h-5" />
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen gallery"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchStartX === null || items.length <= 1) return;
              const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
              if (diff > 45) handlePrev();
              else if (diff < -45) handleNext();
              setTouchStartX(null);
            }}
            className="relative flex-1 flex items-center justify-center my-4 min-h-0 select-none"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors mr-4 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="relative w-full max-w-[1120px] h-full max-h-[72vh] flex items-center justify-center overflow-auto rounded-[16px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  layoutId={
                    sharedLayoutPrefix && !shouldReduceMotion
                      ? `${sharedLayoutPrefix}-${activePhoto.id}`
                      : undefined
                  }
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  animate={{
                    opacity: 1,
                    scale: zoomed ? 1.55 : 1,
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{ duration: 0.28, ease: EASE }}
                  className="flex items-center justify-center max-w-full max-h-full"
                >
                  <img
                    src={activePhoto.imageUrl}
                    alt={activePhoto.title}
                    onClick={() => setZoomed((z) => !z)}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = "1";
                        img.src = "/images/Annapurna-Base-Camp.jpg";
                      }
                    }}
                    className={`max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-[14px] ${
                      zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-4 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Thumbnail Strip */}
          {items.length > 1 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2 overflow-x-auto pb-1 z-10"
            >
              {items.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    onChangeIndex(idx);
                  }}
                  aria-label={`View ${thumb.title}`}
                  className={`relative w-16 h-11 rounded-[8px] overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "border-white opacity-100 scale-105"
                      : "border-transparent opacity-50 hover:opacity-85"
                  }`}
                >
                  <img
                    src={thumb.imageUrl}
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
