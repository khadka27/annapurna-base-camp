"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  LayoutGrid,
  Maximize2,
  Rows3,
} from "lucide-react";
import { useCms, type GalleryItem } from "@/context/CmsContext";
import { AnimatedTabs } from "@/components/animations/AnimatedTabs";
import { EASE } from "@/components/animations/motion-config";
import { GalleryLightbox } from "./GalleryLightbox";

type GalleryViewMode = "masonry" | "grid";

export function GalleryExperience() {
  const { gallery } = useCms();
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<GalleryViewMode>("masonry");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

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

  const openPhoto = (idx: number, triggerEl?: HTMLButtonElement | null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setLightboxIdx(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  return (
    <section
      id="gallery-collection"
      className="scroll-mt-24 w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-12 sm:py-16 lg:py-20 bg-white"
    >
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
          <div
            className={
              viewMode === "masonry"
                ? "columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            }
          >
            {filteredPhotos.map((item, idx) => (
              <motion.figure
                key={`${activeCategory}-${viewMode}-${item.id}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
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
                <button
                  type="button"
                  onClick={(e) => openPhoto(idx, e.currentTarget)}
                  aria-label={`View ${item.title} in fullscreen`}
                  className={`relative block w-full overflow-hidden rounded-[18px] bg-[#F7F8FA] border border-[#E7E8EB] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] ${
                    viewMode === "grid" ? "aspect-[4/3]" : "min-h-[200px]"
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading={idx < 6 ? "eager" : "lazy"}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = "1";
                        img.src = "/images/Annapurna-Base-Camp.jpg";
                      }
                    }}
                    className={`w-full block object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                      viewMode === "grid" ? "h-full" : "h-auto"
                    }`}
                  />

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
          </div>
        )}
      </div>

      {/* Shared Fullscreen Lightbox */}
      <GalleryLightbox
        items={filteredPhotos}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={closeLightbox}
      />
    </section>
  );
}
