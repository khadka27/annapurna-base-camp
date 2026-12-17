"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useCms, GalleryItem } from "@/context/CmsContext";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const CATEGORIES = [
  "All",
  "Guest House",
  "Restaurant & Dining",
  "Mountains & Peaks",
  "Lodge Life",
];

export function MasonryGallery() {
  const { gallery } = useCms();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredGallery: GalleryItem[] =
    activeCategory === "All"
      ? gallery
      : gallery.filter(
          (g) => g.category.toLowerCase() === activeCategory.toLowerCase()
        );

  const activeLightbox =
    lightboxIdx !== null ? filteredGallery[lightboxIdx] : null;

  const handleNext = useCallback(() => {
    if (filteredGallery.length === 0) return;
    setLightboxIdx((prev) =>
      prev === null ? 0 : (prev + 1) % filteredGallery.length
    );
  }, [filteredGallery.length]);

  const handlePrev = useCallback(() => {
    if (filteredGallery.length === 0) return;
    setLightboxIdx((prev) =>
      prev === null
        ? 0
        : (prev - 1 + filteredGallery.length) % filteredGallery.length
    );
  }, [filteredGallery.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, handleNext, handlePrev]);

  return (
    <section id="gallery" className="py-14 sm:py-20 lg:py-24 bg-white">
      <Container className="space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Authentic Photography"
            title="Scenes from Base Camp"
            description="Moments captured at 4,130 metres — sunrise over Annapurna I, warm meals in the dining hall, and life at our mountain lodge."
          />

          <a
            href="https://www.instagram.com/annapurna_guest_house/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#112B3C] hover:text-[#C58A3C] transition-colors shrink-0 min-h-[44px]"
          >
            <span>@annapurna_guest_house</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-[#E1E7EA]">
          {CATEGORIES.map((cat) => {
            const isActive =
              activeCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`relative px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[44px] ${
                  isActive
                    ? "text-[#14242D]"
                    : "text-[#697781] hover:text-[#14242D]"
                }`}
              >
                {cat}
                {isActive && (
                  <span className="absolute left-4 right-4 -bottom-[5px] h-[2px] bg-[#112B3C]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Masonry Photo Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredGallery.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className="break-inside-avoid group cursor-pointer space-y-2.5"
            >
              <div className="relative rounded-xl overflow-hidden bg-[#F7F9FA] border border-[#E1E7EA]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-600 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 px-1">
                <span className="text-base font-medium text-[#14242D]">
                  {item.title}
                </span>
                <span className="text-xs text-[#697781] shrink-0">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>

      {/* Fullscreen Lightbox */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09151D]/95 cursor-pointer"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredGallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous photo"
                className="absolute left-4 sm:left-8 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next photo"
                className="absolute right-4 sm:right-8 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-4 cursor-default"
          >
            <img
              src={activeLightbox.imageUrl}
              alt={activeLightbox.title}
              className="max-h-[78vh] w-auto object-contain rounded-lg"
            />
            <div className="w-full flex items-center justify-between text-sm text-[#F5F7F8] px-2">
              <div>
                <span className="text-lg font-medium">
                  {activeLightbox.title}
                </span>
                <span className="text-xs text-[#B7C5CE] ml-3">
                  {activeLightbox.category}
                </span>
              </div>
              <span className="text-xs text-[#B7C5CE]">
                {lightboxIdx + 1} / {filteredGallery.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
