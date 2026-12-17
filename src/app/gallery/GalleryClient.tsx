"use client";

import React, { useCallback, useRef, useState } from "react";
import { LayoutGroup } from "framer-motion";
import { useCms, type GalleryItem } from "@/context/CmsContext";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";

export default function GalleryClient() {
  const { gallery } = useCms();
  const [heroLightboxIndex, setHeroLightboxIndex] = useState<number | null>(
    null
  );
  const lastHeroTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectHeroPhoto = useCallback(
    (photo: GalleryItem, triggerEl: HTMLButtonElement) => {
      lastHeroTriggerRef.current = triggerEl;
      const idx = gallery.findIndex((g) => g.id === photo.id);
      setHeroLightboxIndex(idx >= 0 ? idx : 0);
    },
    [gallery]
  );

  const handleCloseHeroLightbox = useCallback(() => {
    setHeroLightboxIndex(null);
    requestAnimationFrame(() => {
      lastHeroTriggerRef.current?.focus();
    });
  }, []);

  const handleExploreClick = useCallback(() => {
    const el = document.getElementById("gallery-collection");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <LayoutGroup>
            <GalleryHero
              onSelectPhoto={handleSelectHeroPhoto}
              onExploreClick={handleExploreClick}
              sharedLayoutPrefix="gallery-hero-fan"
            />

            <GalleryLightbox
              items={gallery}
              activeIndex={heroLightboxIndex}
              onChangeIndex={setHeroLightboxIndex}
              onClose={handleCloseHeroLightbox}
              sharedLayoutPrefix="gallery-hero-fan"
            />
          </LayoutGroup>

          <GalleryExperience />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
