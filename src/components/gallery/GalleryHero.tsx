"use client";

import React, { useMemo, useRef } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";
import { useCms, type GalleryItem } from "@/context/CmsContext";
import { GalleryHeroHeading } from "./GalleryHeroHeading";
import { PhotoFan } from "./PhotoFan";

interface GalleryHeroProps {
  onSelectPhoto: (photo: GalleryItem, triggerEl: HTMLButtonElement) => void;
  onExploreClick: () => void;
  sharedLayoutPrefix?: string;
}

/**
 * Selects up to 5 distinct authentic gallery photos prioritizing role diversity:
 * 1. Trekkers & mountain trail adventures
 * 2. Guesthouse interior / dining experience
 * 3. Centerpiece Annapurna sunrise / base camp vista
 * 4. Guesthouse exterior & Himalayan landscape
 * 5. Prayer flags, base camp cluster, or alpine peaks
 */
export function selectHeroFanPhotos(gallery: GalleryItem[]): GalleryItem[] {
  if (gallery.length === 0) return [];

  const unique: GalleryItem[] = [];
  const seenUrls = new Set<string>();
  for (const item of gallery) {
    if (!item.imageUrl || seenUrls.has(item.imageUrl)) continue;
    seenUrls.add(item.imageUrl);
    unique.push(item);
  }

  if (unique.length <= 5) return unique;

  const picked: GalleryItem[] = [];
  const usedIds = new Set<string>();

  const claimMatch = (predicate: (g: GalleryItem) => boolean): GalleryItem | null => {
    const found = unique.find((g) => !usedIds.has(g.id) && predicate(g));
    if (found) usedIds.add(found.id);
    return found ?? null;
  };

  // Slot 1: Trekkers / trail adventure / prayer flags
  const slot1 = claimMatch((g) =>
    /trek|adventure|dal|flag|trail|helicopter/i.test(`${g.title} ${g.category}`)
  );
  // Slot 2: Interior / Dining / Suites
  const slot2 = claimMatch((g) =>
    /dining|restaurant|interior|suite|room|patio/i.test(
      `${g.title} ${g.category}`
    )
  );
  // Slot 3 (Centerpiece): Sunrise / Annapurna mountain / Base Camp main vista
  const slot3 = claimMatch((g) =>
    /sunrise|alpenglow|annapurna base camp|annapurna-base-camp|fishtail|peak/i.test(
      `${g.title} ${g.imageUrl} ${g.category}`
    )
  );
  // Slot 4: Guesthouse exterior / lodge landscape
  const slot4 = claimMatch((g) =>
    /lodge|exterior|guest house|guesthouse|sanctuary/i.test(
      `${g.title} ${g.category}`
    )
  );
  // Slot 5: Peaks / sky / remaining atmosphere
  const slot5 = claimMatch((g) =>
    /peak|mountain|prayer|star|evening|aerial/i.test(
      `${g.title} ${g.category}`
    )
  );

  const ordered = [slot1, slot2, slot3, slot4, slot5];

  for (let i = 0; i < 5; i++) {
    if (!ordered[i]) {
      ordered[i] = unique.find((g) => !usedIds.has(g.id)) ?? null;
      if (ordered[i]) usedIds.add(ordered[i]!.id);
    }
    if (ordered[i]) picked.push(ordered[i]!);
  }

  return picked;
}

export function GalleryHero({
  onSelectPhoto,
  onExploreClick,
  sharedLayoutPrefix,
}: GalleryHeroProps) {
  const { gallery } = useCms();
  const heroRef = useRef<HTMLElement | null>(null);

  const heroPhotos = useMemo(() => selectHeroFanPhotos(gallery), [gallery]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    mass: 0.9,
  });

  // Straighten arc smoothly across first 78% of hero scroll travel
  const fanProgress = useTransform(smoothProgress, [0, 0.78], [0, 1], {
    clamp: true,
  });

  const headingOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0.12], {
    clamp: true,
  });
  const headingY = useTransform(smoothProgress, [0, 0.4], [0, -32], {
    clamp: true,
  });

  return (
    <section
      ref={heroRef}
      aria-label="Photo Gallery Showcase"
      className="relative w-full bg-[#FAFAF9] text-[#101010] overflow-x-clip pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-16"
    >
      <GalleryHeroHeading
        onExploreClick={onExploreClick}
        scrollOpacity={headingOpacity}
        scrollY={headingY}
      />

      <PhotoFan
        photos={heroPhotos}
        progress={fanProgress}
        onSelectPhoto={onSelectPhoto}
        sharedLayoutPrefix={sharedLayoutPrefix}
      />
    </section>
  );
}
