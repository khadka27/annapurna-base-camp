"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Clock, Compass, Mountain, Sparkles, X } from "lucide-react";
import {
  StackingCards,
  type StackingCardData,
} from "@/components/animations/StackingCards";
import { AnimatedTabs } from "@/components/animations/AnimatedTabs";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { EASE } from "@/components/animations/motion-config";

interface DayChapter extends StackingCardData {
  partOfDay: string;
  elevationMood: string;
  availability: string;
  includedNote: string;
  details: string[];
}

const EXPERIENCE_CHAPTERS: DayChapter[] = [
  {
    id: "sunrise-tea",
    partOfDay: "Morning",
    eyebrow: "Morning Ritual · 05:30 AM",
    title: "Summit Sunrise Tea & Coffee",
    timing: "05:30 AM – 07:30 AM",
    highlight: "Included with stay",
    elevationMood: "4,130 m · Crisp Golden Alpenglow",
    availability: "Daily upon clear dawn",
    includedNote: "Fresh Himalayan tea & breakfast service from 5:00 AM",
    description:
      "Sip hot Himalayan masala tea or freshly brewed coffee on our viewing terrace as first dawn light illuminates the 8,091m summit of Annapurna I and sacred Machhapuchhre.",
    image: "/images/gallery/annapurna-alpenglow-sunrise.jpg",
    imageAlt: "Golden sunrise alpenglow illuminating snow walls above Annapurna Base Camp",
    details: [
      "Unobstructed terrace overlooking the Annapurna Sanctuary amphitheater",
      "Early-riser hot masala tea, black coffee, and ginger lemon honey tea",
      "Warm porridge, Tibetan bread, and eggs served fresh after sunrise",
    ],
  },
  {
    id: "alpine-dining",
    partOfDay: "Afternoon",
    eyebrow: "Local Cuisine · 01:00 PM",
    title: "Authentic High-Altitude Dining",
    timing: "12:00 PM – 03:30 PM",
    highlight: "Fresh Kitchen",
    elevationMood: "4,130 m · Heated Dining Hall",
    availability: "Open all day · Last dinner order 9:00 PM",
    includedNote: "Menu items ordered fresh in the dining lounge",
    description:
      "Enjoy freshly prepared Nepali Dal Bhat with unlimited refills, warm Sherpa noodle soup, handmade momos, and mountain apple pie in our heated stone dining hall at 4,130 metres.",
    image: "/images/gallery/trekkers-warm-dalbhat-dinner.jpg",
    imageAlt: "Trekkers enjoying warm Dal Bhat dinner at Annapurna Guest House",
    details: [
      "Signature Himalayan Dal Bhat with seasonal vegetable curry and lentil soup",
      "Comforting garlic soup recommended at altitude for acclimatization",
      "Social timber lounge overlooking glacial moraines and nearby peaks",
    ],
  },
  {
    id: "hot-showers",
    partOfDay: "Evening",
    eyebrow: "Recovery & Warmth · 04:30 PM",
    title: "Hot Gas & Bucket Showers",
    timing: "03:00 PM – 06:30 PM",
    highlight: "$4 USD add-on",
    elevationMood: "4,130 m · Warm Recovery",
    availability: "Afternoon & early evening hours",
    includedNote: "Steaming hot gas-geyser or hot bucket shower",
    description:
      "Wash away days of trail dust with a steaming hot gas-geyser shower or traditional hot bucket shower before gathering around the warm central dining stove as mist rolls across the peaks.",
    image: "/images/gallery/guest-house-lodge-patio.jpg",
    imageAlt: "Annapurna Guest House stone courtyard and lodge patio",
    details: [
      "Gas-heated hot shower water maintained reliably in alpine conditions",
      "Extra thick mountain blankets available for chillier high-altitude nights",
      "Warm communal stove evening tea with fellow trekkers from around the world",
    ],
  },
  {
    id: "night-skies",
    partOfDay: "Night",
    eyebrow: "Stargazing · 08:30 PM",
    title: "Himalayan Night Skies",
    timing: "08:00 PM Onward",
    highlight: "Included with stay",
    elevationMood: "4,130 m · Zero Light Pollution",
    availability: "Clear sanctuary evenings",
    includedNote: "Complimentary courtyard access under dark alpine skies",
    description:
      "Step outside into crisp zero-light-pollution alpine air to witness the Milky Way arching directly above the towering snow-covered amphitheater before retiring to a warm bed.",
    image: "/images/gallery/annapurna-evening-ambience.jpg",
    imageAlt: "Evening ambience beneath towering peaks at Annapurna Base Camp",
    details: [
      "High-altitude clarity at 4,130m offers sweeping views of constellations",
      "Protected courtyard terrace footsteps from your heated dining hall",
      "Quiet mountain silence framed by Machhapuchhre and Annapurna South",
    ],
  },
];

export function ExperiencesShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [activeChapterId, setActiveChapterId] = useState<string>(
    EXPERIENCE_CHAPTERS[0].id
  );
  const [detailModalChapter, setDetailModalChapter] =
    useState<DayChapter | null>(null);

  const expandRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: expandProgress } = useScroll({
    target: expandRef,
    offset: ["start end", "center center"],
  });

  const expandScale = useTransform(expandProgress, [0, 1], [0.84, 1]);
  const expandRadius = useTransform(expandProgress, [0, 1], [28, 0]);
  const expandImageScale = useTransform(expandProgress, [0, 1], [1.14, 1]);
  const expandCaptionOpacity = useTransform(expandProgress, [0.45, 0.9], [0, 1]);

  useEffect(() => {
    if (!detailModalChapter) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailModalChapter(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [detailModalChapter]);

  const activeChapter =
    EXPERIENCE_CHAPTERS.find((c) => c.id === activeChapterId) ??
    EXPERIENCE_CHAPTERS[0];

  const chapterTabs = EXPERIENCE_CHAPTERS.map((c) => ({
    id: c.id,
    label: c.partOfDay,
  }));

  return (
    <div id="experiences-collection" className="scroll-mt-24 bg-white text-[#0F141C]">
      {/* SECTION ONE — IMMERSIVE INTRODUCTION */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal>
              <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
                At 4,130 Metres
              </p>
              <h2 className="mt-2.5 text-[clamp(30px,4.2vw,54px)] font-medium tracking-[-0.04em] text-[#0F141C] leading-[1.08] text-balance">
                Life Measured in{" "}
                <span className="font-italic-accent font-semibold">
                  Mountain Light.
                </span>
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.7] text-[#53616B] max-w-[54ch]">
                Surrounded by Annapurna I, Machhapuchhre, Hiunchuli, and
                Annapurna South, every hour at the sanctuary moves slowly — from
                steaming morning tea at dawn to Milky Way skies at nightfall.
              </p>

              <div className="mt-7 pt-6 border-t border-[#E7E8EB] grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[22px] sm:text-[26px] font-medium tracking-[-0.03em] text-[#0F141C]">
                    4,130 m
                  </p>
                  <p className="text-[12.5px] text-[#53616B]">Sanctuary Basin</p>
                </div>
                <div>
                  <p className="text-[22px] sm:text-[26px] font-medium tracking-[-0.03em] text-[#0F141C]">
                    360°
                  </p>
                  <p className="text-[12.5px] text-[#53616B]">Summit Panorama</p>
                </div>
                <div>
                  <p className="text-[22px] sm:text-[26px] font-medium tracking-[-0.03em] text-[#0F141C]">
                    24 Hours
                  </p>
                  <p className="text-[12.5px] text-[#53616B]">Host Reception</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal className="rounded-[24px] overflow-hidden border border-[#E7E8EB]">
              <div className="relative aspect-[16/11] w-full">
                <img
                  src="/images/gallery/himalayan-prayer-flags-abc.jpg"
                  alt="Prayer flags overlooking the Annapurna Sanctuary trail at 4,130m"
                  className="w-full h-full object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* SECTION TWO — CHRONOLOGICAL "A DAY AT BASE CAMP" */}
      <section className="w-full bg-[#F7F8FA] border-t border-b border-[#E7E8EB] py-14 sm:py-20 lg:py-24">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
                Chronicle
              </p>
              <h2 className="mt-2 text-[clamp(28px,3.8vw,46px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]">
                A Day at{" "}
                <span className="font-italic-accent font-semibold">
                  Base Camp.
                </span>
              </h2>
            </div>

            <AnimatedTabs
              tabs={chapterTabs}
              activeId={activeChapterId}
              onChange={setActiveChapterId}
              layoutId="experiences-day-tab"
              ariaLabel="Time of day at Annapurna Base Camp"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.36, ease: EASE }}
              className="rounded-[24px] border border-[#E7E8EB] bg-white p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
            >
              <div className="lg:col-span-6 relative aspect-[16/10] rounded-[18px] overflow-hidden bg-[#F7F8FA]">
                <img
                  src={activeChapter.image}
                  alt={activeChapter.imageAlt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/94 px-3.5 py-1.5 text-[12px] font-medium text-[#0F141C]">
                  <Clock className="w-3.5 h-3.5 text-[#C49552]" />
                  {activeChapter.timing}
                </span>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                    {activeChapter.eyebrow}
                  </p>
                  <h3 className="mt-2 text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] text-[#0F141C] leading-[1.15]">
                    {activeChapter.title}
                  </h3>
                </div>

                <p className="text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#53616B]">
                  {activeChapter.description}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-[#E7E8EB]">
                  {activeChapter.details.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#53616B]"
                    >
                      <Sparkles className="w-4 h-4 text-[#C49552] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDetailModalChapter(activeChapter)}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[13.5px] font-medium text-white transition-colors cursor-pointer"
                  >
                    Read Full Chapter
                  </button>
                  <Link
                    href="/rooms"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors"
                  >
                    Reserve Your Stay
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION THREE — STICKY STACKING SCROLL CHAPTERS */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 sm:py-20 lg:py-24">
        <div className="max-w-[720px] mb-10 sm:mb-14">
          <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
            Signature Sanctuary Moments
          </p>
          <h2 className="mt-2.5 text-[clamp(30px,4.2vw,54px)] font-medium tracking-[-0.04em] text-[#0F141C] leading-[1.08] text-balance">
            Every Hour Has a{" "}
            <span className="font-italic-accent font-semibold">Purpose.</span>
          </h2>
        </div>

        <StackingCards
          cards={EXPERIENCE_CHAPTERS}
          onSelectCard={(card) => {
            const match = EXPERIENCE_CHAPTERS.find((c) => c.id === card.id);
            if (match) setDetailModalChapter(match);
          }}
        />
      </section>

      {/* SECTION FOUR — EXPANDING PANORAMIC MOUNTAIN IMAGE */}
      <section ref={expandRef} className="w-full py-10 sm:py-16 overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 mb-8">
          <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
            Fishtail Panorama
          </p>
          <h2 className="mt-2 text-[clamp(28px,3.8vw,46px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]">
            Golden Light on{" "}
            <span className="font-italic-accent font-semibold">
              Machhapuchhre.
            </span>
          </h2>
        </div>

        <motion.div
          style={{
            scale: shouldReduceMotion ? 1 : expandScale,
            borderRadius: shouldReduceMotion ? 0 : expandRadius,
          }}
          className="relative w-full h-[360px] sm:h-[460px] lg:h-[580px] overflow-hidden bg-[#0E1422] mx-auto origin-center"
        >
          <motion.img
            style={{ scale: shouldReduceMotion ? 1 : expandImageScale }}
            src="/images/gallery/fishtail-machhapuchhre-golden-sunset.jpg"
            alt="Sunset light illuminating Machhapuchhre (Fishtail Peak)"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0E1422]/75 via-[#0E1422]/15 to-transparent"
          />
          <motion.div
            style={{ opacity: shouldReduceMotion ? 1 : expandCaptionOpacity }}
            className="absolute inset-x-0 bottom-8 sm:bottom-12 px-6 sm:px-12 max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white"
          >
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] text-[#C49552] font-semibold">
                6,993 m · Sacred Peak
              </p>
              <p className="mt-1.5 text-[24px] sm:text-[34px] font-medium tracking-[-0.03em] leading-tight">
                Step out of the dining hall directly into the Himalayas.
              </p>
            </div>
            <Link
              href="/trek"
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-white text-[#0F141C] hover:bg-[#F7F8FA] text-[14px] font-medium transition-colors shrink-0 self-start sm:self-auto"
            >
              Explore ABC Trek Guide
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Experience Chapter Details Modal */}
      <AnimatePresence>
        {detailModalChapter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={detailModalChapter.title}
            onClick={() => setDetailModalChapter(null)}
            className="fixed inset-0 z-[105] bg-[#0F141C]/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 20, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-white rounded-[24px] shadow-[0_28px_70px_rgba(15,20,28,0.22)]"
            >
              <div className="relative aspect-[16/9] bg-[#F7F8FA]">
                <img
                  src={detailModalChapter.image}
                  alt={detailModalChapter.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setDetailModalChapter(null)}
                  aria-label="Close experience details"
                  className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-white/95 hover:bg-white text-[#0F141C] flex items-center justify-center shadow-sm cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                    {detailModalChapter.eyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] px-3 py-1 text-[12px] font-medium text-[#0F141C]">
                    <Mountain className="w-3.5 h-3.5 text-[#C49552]" />
                    {detailModalChapter.elevationMood}
                  </span>
                </div>

                <h3 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] text-[#0F141C] leading-tight">
                  {detailModalChapter.title}
                </h3>

                <p className="text-[15.5px] leading-[1.7] text-[#53616B]">
                  {detailModalChapter.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-[16px] bg-[#F7F8FA] border border-[#E7E8EB] p-4 text-[13.5px]">
                  <div>
                    <p className="text-[#8B919B] text-[12px]">Timing</p>
                    <p className="font-medium text-[#0F141C] mt-0.5">
                      {detailModalChapter.timing}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#8B919B] text-[12px]">Availability</p>
                    <p className="font-medium text-[#0F141C] mt-0.5">
                      {detailModalChapter.availability}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-[#8B919B] text-[12px]">Included</p>
                    <p className="font-medium text-[#15805A] mt-0.5">
                      {detailModalChapter.includedNote}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[#E7E8EB]">
                  {detailModalChapter.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#53616B]"
                    >
                      <Compass className="w-4 h-4 text-[#1B2236] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#E7E8EB] flex flex-wrap items-center justify-end gap-3">
                  <Link
                    href="/rooms"
                    onClick={() => setDetailModalChapter(null)}
                    className="inline-flex items-center gap-1.5 min-h-[46px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[14px] font-medium text-white transition-colors"
                  >
                    Book Stay at Base Camp
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
