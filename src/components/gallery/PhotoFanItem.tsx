"use client";

import React from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { GalleryItem } from "@/context/CmsContext";

export interface FanSlotConfig {
  rotate: number;
  yOffset: number;
  entranceDelay: number;
  entranceX: number;
  baseZ: number;
}

interface PhotoFanItemProps {
  photo: GalleryItem;
  index: number;
  slot: FanSlotConfig;
  progress: MotionValue<number>;
  hoveredIndex: number | null;
  onHoverStart: (index: number) => void;
  onHoverEnd: () => void;
  onSelect: (photo: GalleryItem, triggerEl: HTMLButtonElement) => void;
  layoutId?: string;
  sizeClassName: string;
}

const UNFOLD_SPRING = {
  type: "spring",
  stiffness: 85,
  damping: 22,
  mass: 0.9,
} as const;

const HOVER_SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 24,
} as const;

export function PhotoFanItem({
  photo,
  index,
  slot,
  progress,
  hoveredIndex,
  onHoverStart,
  onHoverEnd,
  onSelect,
  layoutId,
  sizeClassName,
}: PhotoFanItemProps) {
  const shouldReduceMotion = useReducedMotion();

  // Continuous scroll-linked straightening from 0% -> 25% -> 50% -> 75% -> 100%
  const scrollRotate = useTransform(
    progress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      slot.rotate,
      slot.rotate * 0.72,
      slot.rotate * 0.35,
      slot.rotate * 0.08,
      0,
    ]
  );

  const scrollY = useTransform(
    progress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      slot.yOffset,
      slot.yOffset * 0.68,
      slot.yOffset * 0.3,
      slot.yOffset * 0.06,
      0,
    ]
  );

  const scrollScale = useTransform(
    progress,
    [0, 0.5, 1],
    [1, 1.025, 1.04]
  );

  const isHovered = hoveredIndex === index;
  const neighborShiftX =
    hoveredIndex === null || isHovered
      ? 0
      : index < hoveredIndex
        ? -10
        : 10;

  return (
    <motion.div
      style={{
        rotate: shouldReduceMotion ? slot.rotate : scrollRotate,
        y: shouldReduceMotion ? slot.yOffset : scrollY,
        scale: shouldReduceMotion ? 1 : scrollScale,
        zIndex: isHovered ? 40 : slot.baseZ,
      }}
      className={`relative shrink-0 will-change-transform ${sizeClassName}`}
    >
      {/* Wrapper 2: Unfolding initial load entrance (separated from scroll MotionValues) */}
      <motion.div
        initial={
          shouldReduceMotion
            ? { opacity: 1, scale: 1, y: 0, x: 0, rotate: 0 }
            : {
                opacity: 0,
                scale: 0.82,
                y: 100,
                x: slot.entranceX,
                rotate: -slot.rotate,
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
          x: 0,
          rotate: 0,
        }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                ...UNFOLD_SPRING,
                delay: slot.entranceDelay,
              }
        }
        className="w-full h-full"
      >
        {/* Wrapper 3: Interactive hover / focus lift + neighbor depth nudge */}
        <motion.button
          type="button"
          layoutId={layoutId}
          onClick={(e) => onSelect(photo, e.currentTarget)}
          onHoverStart={() => onHoverStart(index)}
          onHoverEnd={onHoverEnd}
          onFocus={() => onHoverStart(index)}
          onBlur={onHoverEnd}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: neighborShiftX,
                }
          }
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -12,
                  scale: 1.06,
                  rotate: -slot.rotate * 0.65,
                }
          }
          transition={HOVER_SPRING}
          aria-label={`Inspect ${photo.title} in fullscreen gallery`}
          className="group relative block w-full aspect-[5/6] rounded-[10px] overflow-hidden bg-[#ECECE9] transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(16,16,16,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2 cursor-pointer"
        >
          <Image
            src={photo.imageUrl}
            alt={photo.title}
            fill
            priority
            unoptimized={
              !photo.imageUrl.startsWith("/") &&
              !photo.imageUrl.startsWith("https://images.unsplash.com")
            }
            sizes="(max-width: 767px) 42vw, (max-width: 1023px) 30vw, 20vw"
            className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />

          {/* Minimal hover caption strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/65 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 text-left"
          >
            <p className="text-[11px] uppercase tracking-[0.12em] font-medium text-white/80">
              {photo.category}
            </p>
            <p className="text-[13.5px] font-medium text-white truncate">
              {photo.title}
            </p>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
