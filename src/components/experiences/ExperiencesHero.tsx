"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useResponsiveMotion } from "@/components/animations/motion-config";
import { HERO_EXPERIENCE_MOMENTS } from "./experience-hero-data";
import { ExperienceBackground } from "./ExperienceBackground";
import { AnimatedHeroHeading } from "./AnimatedHeroHeading";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { ExperiencePreview } from "./ExperiencePreview";
import { HeroSlideControls } from "./HeroSlideControls";

const AUTOPLAY_MS = 7000;

interface ExperiencesHeroProps {
  onExploreClick: () => void;
}

export function ExperiencesHero({ onExploreClick }: ExperiencesHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const inView = useInView(heroRef, { amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hasFocusInside, setHasFocusInside] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Track browser tab visibility so autoplay pauses cleanly when backgrounded
  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isAutoplayActive =
    !userPaused &&
    !hasFocusInside &&
    !tabHidden &&
    inView &&
    !shouldReduceMotion;

  useEffect(() => {
    if (!isAutoplayActive) return;
    const timer = setInterval(() => {
      setHasNavigated(true);
      setActiveIndex((prev) => (prev + 1) % HERO_EXPERIENCE_MOMENTS.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isAutoplayActive]);

  const handleSelectIndex = useCallback((idx: number) => {
    setHasNavigated(true);
    setUserPaused(true);
    setActiveIndex(idx);
  }, []);

  const handlePrev = useCallback(() => {
    setHasNavigated(true);
    setUserPaused(true);
    setActiveIndex(
      (prev) =>
        (prev - 1 + HERO_EXPERIENCE_MOMENTS.length) %
        HERO_EXPERIENCE_MOMENTS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setHasNavigated(true);
    setUserPaused(true);
    setActiveIndex((prev) => (prev + 1) % HERO_EXPERIENCE_MOMENTS.length);
  }, []);

  const handleAdvanceFromPreview = useCallback(() => {
    setHasNavigated(true);
    setUserPaused(true);
    setActiveIndex((prev) => (prev + 1) % HERO_EXPERIENCE_MOMENTS.length);
  }, []);

  // Scroll-driven depth transforms
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.8,
  });

  const bgY = useTransform(smoothScroll, [0, 1], [0, 80]);
  const bgScale = useTransform(smoothScroll, [0, 1], [1, 1.09]);
  const headingY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const descriptionOpacity = useTransform(smoothScroll, [0, 0.55], [1, 0.15]);
  const timelineY = useTransform(smoothScroll, [0, 1], [0, 26]);

  const activeMoment = HERO_EXPERIENCE_MOMENTS[activeIndex];
  const nextMoment =
    HERO_EXPERIENCE_MOMENTS[
      (activeIndex + 1) % HERO_EXPERIENCE_MOMENTS.length
    ];

  return (
    <section
      ref={heroRef}
      aria-label="A Day at Annapurna Base Camp Showcase"
      onFocusCapture={() => setHasFocusInside(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHasFocusInside(false);
        }
      }}
      onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
        if (diff > 50) handlePrev();
        else if (diff < -50) handleNext();
        setTouchStartX(null);
      }}
      className="relative w-full min-h-[600px] md:h-[85svh] lg:h-[90svh] xl:h-[95svh] flex flex-col justify-between overflow-hidden bg-[#0B1018] pt-28 sm:pt-32 lg:pt-36 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-8 lg:pb-10"
    >
      <ExperienceBackground
        moments={HERO_EXPERIENCE_MOMENTS}
        activeMoment={activeMoment}
        hasNavigated={hasNavigated}
        scrollY={bgY}
        scrollScale={bgScale}
      />

      {/* Main Container */}
      <div className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 flex flex-col justify-between gap-8">
        {/* Left-Centered Editorial Headline & CTAs */}
        <div className="my-auto py-4">
          <AnimatedHeroHeading
            activeMoment={activeMoment}
            useIntroCopy={!hasNavigated && activeIndex === 0}
            onExploreClick={onExploreClick}
            scrollY={headingY}
            scrollDescriptionOpacity={descriptionOpacity}
          />
        </div>

        {/* Bottom Dock: Timeline + Controls + Desktop Up Next Preview */}
        <motion.div
          style={
            shouldReduceMotion || isMobile ? undefined : { y: timelineY }
          }
          className="w-full space-y-4 sm:space-y-5"
        >
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div className="flex-1 min-w-0 space-y-4">
              <HeroSlideControls
                activeIndex={activeIndex}
                total={HERO_EXPERIENCE_MOMENTS.length}
                paused={!isAutoplayActive}
                onTogglePause={() => setUserPaused((p) => !p)}
                onPrev={handlePrev}
                onNext={handleNext}
              />

              <ExperienceTimeline
                moments={HERO_EXPERIENCE_MOMENTS}
                activeIndex={activeIndex}
                onSelect={handleSelectIndex}
              />
            </div>

            <ExperiencePreview
              nextMoment={nextMoment}
              onAdvance={handleAdvanceFromPreview}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
