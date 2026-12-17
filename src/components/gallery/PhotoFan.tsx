"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { MotionValue } from "framer-motion";
import type { GalleryItem } from "@/context/CmsContext";
import { PhotoFanItem, type FanSlotConfig } from "./PhotoFanItem";

interface PhotoFanProps {
  photos: GalleryItem[];
  progress: MotionValue<number>;
  onSelectPhoto: (photo: GalleryItem, triggerEl: HTMLButtonElement) => void;
  sharedLayoutPrefix?: string;
}

type ViewportTier = "mobile" | "tablet" | "laptop" | "desktop";

function getFanSlots(
  count: number,
  tier: ViewportTier
): { displayPhotos: GalleryItem[]; slots: FanSlotConfig[] } {
  if (count === 0) return { displayPhotos: [], slots: [] };

  // Mobile (< 768px) or Tablet (768-1023px): curated 3-photo curved fan
  if (tier === "mobile" || tier === "tablet") {
    const subset =
      count >= 5
        ? [photosCountSlice(count, 1), photosCountSlice(count, 2), photosCountSlice(count, 3)]
        : count >= 3
          ? [0, 1, 2]
          : Array.from({ length: count }, (_, i) => i);

    const rot = tier === "mobile" ? 12 : 11;
    const yEdge = tier === "mobile" ? -28 : -48;

    if (subset.length === 1) {
      return {
        displayPhotos: [subset[0]].map((i) => i as never),
        slots: [
          { rotate: 0, yOffset: 0, entranceDelay: 0.35, entranceX: 0, baseZ: 3 },
        ],
      };
    }

    if (subset.length === 2) {
      return {
        displayPhotos: subset as never,
        slots: [
          { rotate: 8, yOffset: -18, entranceDelay: 0.4, entranceX: 30, baseZ: 2 },
          { rotate: -8, yOffset: -18, entranceDelay: 0.5, entranceX: -30, baseZ: 2 },
        ],
      };
    }

    return {
      displayPhotos: subset as never,
      slots: [
        { rotate: rot, yOffset: yEdge, entranceDelay: 0.5, entranceX: 60, baseZ: 2 },
        { rotate: 0, yOffset: 0, entranceDelay: 0.35, entranceX: 0, baseZ: 3 },
        { rotate: -rot, yOffset: yEdge, entranceDelay: 0.5, entranceX: -60, baseZ: 2 },
      ],
    };
  }

  // Laptop (1024-1535px) & Large Desktop (1536px+)
  const yScale = tier === "laptop" ? 0.72 : 1;

  if (count >= 5) {
    return {
      displayPhotos: [0, 1, 2, 3, 4] as never,
      slots: [
        {
          rotate: 20,
          yOffset: Math.round(-180 * yScale),
          entranceDelay: 0.78,
          entranceX: 180,
          baseZ: 1,
        },
        {
          rotate: 10,
          yOffset: Math.round(-55 * yScale),
          entranceDelay: 0.55,
          entranceX: 90,
          baseZ: 2,
        },
        {
          rotate: 0,
          yOffset: 0,
          entranceDelay: 0.35,
          entranceX: 0,
          baseZ: 3,
        },
        {
          rotate: -10,
          yOffset: Math.round(-55 * yScale),
          entranceDelay: 0.55,
          entranceX: -90,
          baseZ: 2,
        },
        {
          rotate: -20,
          yOffset: Math.round(-180 * yScale),
          entranceDelay: 0.78,
          entranceX: -180,
          baseZ: 1,
        },
      ],
    };
  }

  if (count === 4) {
    return {
      displayPhotos: [0, 1, 2, 3] as never,
      slots: [
        { rotate: 16, yOffset: Math.round(-110 * yScale), entranceDelay: 0.65, entranceX: 120, baseZ: 1 },
        { rotate: 6, yOffset: Math.round(-25 * yScale), entranceDelay: 0.45, entranceX: 45, baseZ: 2 },
        { rotate: -6, yOffset: Math.round(-25 * yScale), entranceDelay: 0.45, entranceX: -45, baseZ: 2 },
        { rotate: -16, yOffset: Math.round(-110 * yScale), entranceDelay: 0.65, entranceX: -120, baseZ: 1 },
      ],
    };
  }

  if (count === 3) {
    return {
      displayPhotos: [0, 1, 2] as never,
      slots: [
        { rotate: 12, yOffset: Math.round(-75 * yScale), entranceDelay: 0.55, entranceX: 90, baseZ: 2 },
        { rotate: 0, yOffset: 0, entranceDelay: 0.35, entranceX: 0, baseZ: 3 },
        { rotate: -12, yOffset: Math.round(-75 * yScale), entranceDelay: 0.55, entranceX: -90, baseZ: 2 },
      ],
    };
  }

  if (count === 2) {
    return {
      displayPhotos: [0, 1] as never,
      slots: [
        { rotate: 8, yOffset: -20, entranceDelay: 0.4, entranceX: 45, baseZ: 2 },
        { rotate: -8, yOffset: -20, entranceDelay: 0.45, entranceX: -45, baseZ: 2 },
      ],
    };
  }

  return {
    displayPhotos: [0] as never,
    slots: [{ rotate: 0, yOffset: 0, entranceDelay: 0.35, entranceX: 0, baseZ: 3 }],
  };
}

function photosCountSlice(_count: number, idx: number): number {
  return idx;
}

export function PhotoFan({
  photos,
  progress,
  onSelectPhoto,
  sharedLayoutPrefix,
}: PhotoFanProps) {
  const [tier, setTier] = useState<ViewportTier>("desktop");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const computeTier = () => {
      const w = window.innerWidth;
      if (w < 768) setTier("mobile");
      else if (w < 1024) setTier("tablet");
      else if (w < 1536) setTier("laptop");
      else setTier("desktop");
    };
    computeTier();
    window.addEventListener("resize", computeTier, { passive: true });
    return () => window.removeEventListener("resize", computeTier);
  }, []);

  const { indices, slots } = useMemo(() => {
    const config = getFanSlots(photos.length, tier);
    const idxs = config.displayPhotos as unknown as number[];
    return { indices: idxs, slots: config.slots };
  }, [photos.length, tier]);

  const sizeClassName =
    tier === "mobile"
      ? "w-[41vw] min-w-[144px] max-w-[205px]"
      : tier === "tablet"
        ? "w-[29vw] max-w-[260px]"
        : "w-[clamp(220px,18.2vw,360px)]";

  if (indices.length === 0) return null;

  return (
    <div className="relative w-full flex justify-center items-end pt-[36px] md:pt-[64px] lg:pt-[145px] 2xl:pt-[195px] pb-6 sm:pb-10">
      <div className="flex items-end justify-center gap-3.5 sm:gap-5 lg:gap-[clamp(16px,2vw,32px)] flex-nowrap">
        {indices.map((photoIdx, slotIdx) => {
          const item = photos[photoIdx];
          const slot = slots[slotIdx];
          if (!item || !slot) return null;

          return (
            <PhotoFanItem
              key={item.id}
              photo={item}
              index={slotIdx}
              slot={slot}
              progress={progress}
              hoveredIndex={hoveredIndex}
              onHoverStart={setHoveredIndex}
              onHoverEnd={() => setHoveredIndex(null)}
              onSelect={onSelectPhoto}
              layoutId={
                sharedLayoutPrefix
                  ? `${sharedLayoutPrefix}-${item.id}`
                  : undefined
              }
              sizeClassName={sizeClassName}
            />
          );
        })}
      </div>
    </div>
  );
}
