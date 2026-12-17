"use client";

import React from "react";
import { Playfair_Display } from "next/font/google";
import {
  motion,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

const playfairRegular = Playfair_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  display: "swap",
});

interface GalleryHeroHeadingProps {
  onExploreClick: () => void;
  scrollOpacity?: MotionValue<number>;
  scrollY?: MotionValue<number>;
}

export function GalleryHeroHeading({
  onExploreClick,
  scrollOpacity,
  scrollY,
}: GalleryHeroHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      style={
        shouldReduceMotion
          ? undefined
          : {
              opacity: scrollOpacity,
              y: scrollY,
            }
      }
      className="relative z-20 w-full max-w-[1100px] mx-auto px-5 sm:px-8 text-center flex flex-col items-center"
    >
      {/* Small Label */}
      <motion.p
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="text-[16px] font-medium tracking-[-0.01em] text-[#606060] mb-4 sm:mb-5"
      >
        Photo Gallery
      </motion.p>

      {/* Oversized Editorial Serif Heading — Line-by-Line Mask Reveal */}
      <h1
        className={`${playfairRegular.className} font-normal text-[#101010] leading-[1.02] tracking-[-0.045em] text-[clamp(38px,9vw,58px)] md:text-[clamp(42px,5.5vw,104px)] text-balance`}
      >
        <span className="block overflow-hidden pb-1">
          <motion.span
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.06, ease: EASE }}
            className="block"
          >
            A Glimpse of Life
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-2">
          <motion.span
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: EASE }}
            className="block"
          >
            at 4,130 Metres.
          </motion.span>
        </span>
      </h1>

      {/* Centered Outlined Pill Button */}
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
        className="mt-7 sm:mt-9"
      >
        <button
          type="button"
          onClick={onExploreClick}
          className="group inline-flex items-center justify-center gap-2.5 h-[54px] px-[28px] rounded-full border border-[#DDDDDD] bg-transparent hover:bg-[#1B2236] hover:border-[#1B2236] text-[#101010] hover:text-white text-[16px] font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
        >
          <span>Explore Gallery</span>
          <ChevronDown
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-[3px]"
            strokeWidth={1.9}
          />
        </button>
      </motion.div>
    </motion.div>
  );
}
