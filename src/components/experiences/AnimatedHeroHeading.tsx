"use client";

import React from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EASE, useResponsiveMotion } from "@/components/animations/motion-config";
import {
  HERO_INTRO_COPY,
  type HeroExperienceMoment,
} from "./experience-hero-data";

interface AnimatedHeroHeadingProps {
  activeMoment: HeroExperienceMoment;
  useIntroCopy: boolean;
  onExploreClick: () => void;
  scrollY: MotionValue<number>;
  scrollDescriptionOpacity: MotionValue<number>;
}

export function AnimatedHeroHeading({
  activeMoment,
  useIntroCopy,
  onExploreClick,
  scrollY,
  scrollDescriptionOpacity,
}: AnimatedHeroHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();

  const line1 = useIntroCopy
    ? HERO_INTRO_COPY.headingLine1
    : activeMoment.headingLine1;
  const line2 = useIntroCopy
    ? HERO_INTRO_COPY.headingLine2Italic
    : activeMoment.headingLine2Italic;
  const description = useIntroCopy
    ? HERO_INTRO_COPY.description
    : activeMoment.description;
  const contentKey = useIntroCopy ? "intro" : activeMoment.id;

  return (
    <motion.div
      style={
        shouldReduceMotion || isMobile
          ? undefined
          : {
              y: scrollY,
            }
      }
      className="relative z-20 w-full max-w-[740px] space-y-5 sm:space-y-6"
    >
      {/* Location Eyebrow (300-850ms on load) */}
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.14em] text-white/80"
      >
        <span>{HERO_INTRO_COPY.locationEyebrow}</span>
        <span className="text-white/40" aria-hidden="true">
          •
        </span>
        <span className="text-[#E9A34A]">{HERO_INTRO_COPY.elevationEyebrow}</span>
      </motion.div>

      {/* Main Mixed-Typography Heading (400-1200ms line-by-line mask) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={contentKey}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="space-y-5 sm:space-y-6"
        >
          <h1 className="font-medium text-white leading-[1.02] tracking-[-0.045em] text-[clamp(40px,10vw,58px)] md:text-[clamp(48px,6.5vw,108px)] text-balance">
            <span className="block overflow-hidden">
              <motion.span
                initial={
                  shouldReduceMotion ? { y: 0 } : { y: "100%", opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: useIntroCopy ? 0.4 : 0.05,
                  ease: EASE,
                }}
                className="block"
              >
                {line1}
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-1.5">
              <motion.span
                initial={
                  shouldReduceMotion ? { y: 0 } : { y: "100%", opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: useIntroCopy ? 0.52 : 0.14,
                  ease: EASE,
                }}
                className="block font-italic-accent font-semibold tracking-[-0.03em]"
              >
                {line2}
              </motion.span>
            </span>
          </h1>

          {/* Description (650-1300ms fade up, scroll fade) */}
          <motion.p
            style={
              shouldReduceMotion || isMobile
                ? undefined
                : { opacity: scrollDescriptionOpacity }
            }
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: useIntroCopy ? 0.65 : 0.2,
              ease: EASE,
            }}
            className="text-[clamp(16px,1.3vw,20px)] leading-[1.7] text-white/85 max-w-[54ch] font-normal"
          >
            {description}
          </motion.p>
        </motion.div>
      </AnimatePresence>

      {/* Primary & Secondary Actions (800-1400ms) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease: EASE }}
        className="flex flex-wrap items-center gap-5 pt-2"
      >
        <button
          type="button"
          onClick={onExploreClick}
          className="group relative inline-flex items-center justify-center gap-2.5 h-[56px] px-[32px] rounded-full bg-white text-[#1B2236] text-[15.5px] font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(0,0,0,0.28)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
        >
          {/* Rolling text effect */}
          <span className="relative block overflow-hidden h-[22px] leading-[22px]">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              Explore Experiences
            </span>
            <span
              aria-hidden="true"
              className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
            >
              Explore Experiences
            </span>
          </span>
          <ChevronDown
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
            strokeWidth={2}
          />
        </button>

        <Link
          href="/gallery"
          className="group inline-flex items-center gap-2 min-h-[44px] px-2 text-[15.5px] font-medium text-white/90 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
        >
          <span className="relative after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1px] after:bg-white/75 after:scale-x-0 group-hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">
            View Gallery
          </span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
