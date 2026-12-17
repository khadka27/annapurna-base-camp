"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  Maximize2,
  Rows3,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useCms, type GalleryItem } from "@/context/CmsContext";
import { AnimatedTabs } from "@/components/animations/AnimatedTabs";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EASE } from "@/components/animations/motion-config";

type GalleryViewMode = "masonry" | "grid";

export function GalleryExperience() {
  const { gallery } = useCms();
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<GalleryViewMode>("masonry");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Dynamically derive categories only from real photos in CmsContext
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of gallery) {
      const cat = item.category?.trim() || "Guesthouse";
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    const tabs = [{ id: "all", label: "All Photos", count: gallery.length }];
    for (const [cat, count] of counts.entries()) {
      tabs.push({ id: cat, label: cat, count });
    }
    return tabs;
  }, [gallery]);

  const filteredPhotos: GalleryItem[] = useMemo(() => {
    if (activeCategory === "all") return gallery;
    return gallery.filter(
      (g) => (g.category?.trim() || "Guesthouse") === activeCategory
    );
  }, [gallery, activeCategory]);

  const activePhoto =
    lightboxIdx !== null ? filteredPhotos[lightboxIdx] ?? null : null;

  const openPhoto = (
    idx: number,
    triggerEl?: HTMLButtonElement | null
  ) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setZoomed(false);
    setLightboxIdx(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    setZoomed(false);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleNext = useCallback(() => {
    if (filteredPhotos.length <= 1) return;
    setZoomed(false);
    setLightboxIdx((prev) =>
      prev === null ? 0 : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const handlePrev = useCallback(() => {
    if (filteredPhotos.length <= 1) return;
    setZoomed(false);
    setLightboxIdx((prev) =>
      prev === null
        ? 0
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, closeLightbox, handleNext, handlePrev]);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-12 sm:py-16 lg:py-20 bg-white">
      {/* Toolbar: Photo Count, Category Filters & View Mode Switcher */}
      <div className="flex flex-col gap-5 pb-6 border-b border-[#E7E8EB]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[22px] sm:text-[26px] font-medium tracking-[-0.03em] text-[#0F141C]">
              {filteredPhotos.length}{" "}
              {filteredPhotos.length === 1 ? "photograph" : "photographs"}
            </h2>
            <p className="mt-0.5 text-[14px] text-[#53616B]">
              Authentic mountain frames captured around 4,130 metres
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/annapurna_guest_house/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors"
            >
              <span>@annapurna_guest_house</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#53616B]" />
            </a>

            <div
              role="group"
              aria-label="Gallery layout view"
              className="inline-flex items-center p-1 rounded-full bg-[#F7F8FA] border border-[#E7E8EB]"
            >
              <button
                type="button"
                onClick={() => setViewMode("masonry")}
                aria-label="Masonry layout"
                aria-pressed={viewMode === "masonry"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  viewMode === "masonry"
                    ? "bg-white text-[#0F141C] shadow-sm"
                    : "text-[#53616B] hover:text-[#0F141C]"
                }`}
              >
                <Rows3 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Masonry</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Uniform grid layout"
                aria-pressed={viewMode === "grid"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-[#0F141C] shadow-sm"
                    : "text-[#53616B] hover:text-[#0F141C]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
            </div>
          </div>
        </div>

        <AnimatedTabs
          tabs={categories}
          activeId={activeCategory}
          onChange={(cat) => {
            setActiveCategory(cat);
            setLightboxIdx(null);
          }}
          layoutId="gallery-category-tab"
          ariaLabel="Gallery categories"
        />
      </div>

      {/* Photography Grid / Masonry */}
      <div className="mt-8 sm:mt-10">
        {filteredPhotos.length === 0 ? (
          <div className="rounded-[20px] border border-[#E7E8EB] bg-[#F7F8FA] py-14 px-6 text-center">
            <p className="text-[18px] font-medium text-[#0F141C]">
              No photographs in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="mt-4 inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#1B2236] text-white text-[13.5px] font-medium cursor-pointer"
            >
              Show All Photos
            </button>
          </div>
        ) : (
          <LayoutGroup>
            <div
              className={
                viewMode === "masonry"
                  ? "columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              }
            >
              <AnimatePresence mode="popLayout">
                {filteredPhotos.map((item, idx) => (
                  <motion.figure
                    layout
                    key={item.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 24, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.04, 0.2),
                      ease: EASE,
                    }}
                    className={
                      viewMode === "masonry"
                        ? "break-inside-avoid group"
                        : "group"
                    }
                  >
                    <ImageReveal delay={Math.min(idx * 0.04, 0.2)}>
                      <button
                        type="button"
                        onClick={(e) => openPhoto(idx, e.currentTarget)}
                        aria-label={`View ${item.title} in fullscreen`}
                        className={`relative block w-full overflow-hidden rounded-[18px] bg-[#F7F8FA] border border-[#E7E8EB] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] ${
                          viewMode === "grid" ? "aspect-[4/3]" : ""
                        }`}
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          loading="lazy"
                          className={`w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                            viewMode === "grid" ? "h-full" : "h-auto"
                          }`}
                        />

                        {/* Hover scrim + fullscreen pill */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F141C]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                        />

                        <span className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/92 text-[#0F141C] shadow-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                          <Maximize2 className="w-4 h-4" />
                        </span>

                        <div className="absolute inset-x-4 bottom-4 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-white/80">
                            {item.category}
                          </p>
                          <p className="text-[15px] font-medium leading-snug mt-0.5">
                            {item.title}
                          </p>
                        </div>
                      </button>
                    </ImageReveal>

                    <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 px-1">
                      <span className="text-[15px] font-medium text-[#0F141C] leading-snug">
                        {item.title}
                      </span>
                      <span className="text-[12.5px] text-[#8B919B] shrink-0">
                        {item.category}
                      </span>
                    </figcaption>
                  </motion.figure>
                ))}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        )}
      </div>

      {/* Fullscreen Editorial Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={closeLightbox}
            className="fixed inset-0 z-[120] bg-[#0B1018]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-8"
          >
            {/* Lightbox Header */}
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
                  {lightboxIdx + 1} / {filteredPhotos.length}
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
                  onClick={closeLightbox}
                  aria-label="Close fullscreen gallery"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Center Image */}
            <div
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) =>
                setTouchStartX(e.touches[0]?.clientX ?? null)
              }
              onTouchEnd={(e) => {
                if (touchStartX === null || filteredPhotos.length <= 1) return;
                const diff =
                  (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
                if (diff > 45) handlePrev();
                else if (diff < -45) handleNext();
                setTouchStartX(null);
              }}
              className="relative flex-1 flex items-center justify-center my-4 min-h-0 select-none"
            >
              {filteredPhotos.length > 1 && (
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
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.imageUrl}
                    alt={activePhoto.title}
                    onClick={() => setZoomed((z) => !z)}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.97 }
                    }
                    animate={{
                      opacity: 1,
                      scale: zoomed ? 1.55 : 1,
                    }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: 0.28, ease: EASE }}
                    className={`max-w-full max-h-full w-auto h-auto object-contain rounded-[14px] ${
                      zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                    }`}
                  />
                </AnimatePresence>
              </div>

              {filteredPhotos.length > 1 && (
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
            {filteredPhotos.length > 1 ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 overflow-x-auto pb-1 z-10"
              >
                {filteredPhotos.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setLightboxIdx(idx);
                    }}
                    aria-label={`View ${thumb.title}`}
                    className={`relative w-16 h-11 rounded-[8px] overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      idx === lightboxIdx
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
    </section>
  );
}
