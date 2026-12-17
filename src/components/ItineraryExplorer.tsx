"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Check, ChevronDown, Mountain } from "lucide-react";

interface WaypointNode {
  id: string;
  stepNum: number;
  dayTitle: string;
  location: string;
  altitude: string;
  oxygen: string;
  scene: string;
  image: string;
  description: string;
  terrain: string;
  highlights: string[];
}

const ITINERARY_DAYS: WaypointNode[] = [
  {
    id: "step-1",
    stepNum: 1,
    dayTitle: "Day 1: Pokhara to Tikhedhunga",
    location: "Pokhara (820m) → Nayapul → Tikhedhunga (1,540m)",
    altitude: "1,540 m",
    oxygen: "84% O₂",
    scene: "Terraced Farmland & Modi Khola Suspension Bridges",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    description:
      "Drive along the Modi Khola valley to Nayapul, clear ACAP and TIMS permit checkpoints at Birethanti, and walk past waterfalls into Tikhedhunga.",
    terrain: "Cobblestone trails & river banks",
    highlights: [
      "Scenic river drive",
      "Birethanti permit check",
      "Suspension bridge crossing",
    ],
  },
  {
    id: "step-2",
    stepNum: 2,
    dayTitle: "Day 2: Ulleri Steps to Ghorepani",
    location: "Tikhedhunga (1,540m) → Ulleri → Ghorepani (2,860m)",
    altitude: "2,860 m",
    oxygen: "72% O₂",
    scene: "3,300 Ulleri Stone Steps & Rhododendron Forests",
    image:
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80",
    description:
      "Ascend the stone steps of Ulleri through oak and scarlet rhododendron forests to the ridge village of Ghorepani.",
    terrain: "3,300 stone stairs & alpine forest",
    highlights: [
      "Ulleri staircase ascent",
      "Rhododendron forests",
      "First view of Hiunchuli",
    ],
  },
  {
    id: "step-3",
    stepNum: 3,
    dayTitle: "Day 3: Poon Hill Sunrise & Tadapani",
    location: "Ghorepani → Poon Hill (3,210m) → Tadapani (2,630m)",
    altitude: "3,210 m",
    oxygen: "68% O₂",
    scene: "360° Dawn Light Over Dhaulagiri & Annapurna I",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    description:
      "Pre-dawn hike to Poon Hill to watch first light sweep across the Dhaulagiri and Annapurna massifs before continuing along the ridge to Tadapani.",
    terrain: "Mountain ridges & pine forest",
    highlights: [
      "Poon Hill 3,210m viewpoint",
      "Dhaulagiri & Annapurna I panorama",
      "Deurali Pass ridge walk",
    ],
  },
  {
    id: "step-4",
    stepNum: 4,
    dayTitle: "Day 4: Kimrong Gorge to Chhomrong",
    location: "Tadapani (2,630m) → Kimrong Khola → Chhomrong (2,170m)",
    altitude: "2,170 m",
    oxygen: "78% O₂",
    scene: "Kimrong River Gorge & Sacred Machhapuchhre",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    description:
      "Descend through terraced hillsides into the Kimrong river canyon and climb up to the Gurung village of Chhomrong beneath Fishtail Peak.",
    terrain: "Gorge descent & stone stair ascent",
    highlights: [
      "Machhapuchhre close-up",
      "Gurung village culture",
      "Kimrong wooden bridge",
    ],
  },
  {
    id: "step-5",
    stepNum: 5,
    dayTitle: "Day 5: Chhomrong Steps to Dovan",
    location: "Chhomrong (2,170m) → Sinuwa → Dovan (2,600m)",
    altitude: "2,600 m",
    oxygen: "74% O₂",
    scene: "2,500 Chhomrong Steps & Bamboo Valley",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
    description:
      "Descend Chhomrong's stone steps, cross the river bridge, climb Sinuwa ridge, and enter the shaded bamboo sanctuary at Dovan.",
    terrain: "Stone stairs & bamboo canyon",
    highlights: [
      "Chhomrong stone steps",
      "Cool bamboo forest",
      "Gateway to the sanctuary",
    ],
  },
  {
    id: "step-6",
    stepNum: 6,
    dayTitle: "Day 6: Canyon Ascent to Deurali",
    location: "Dovan (2,600m) → Hinku Cave → Deurali (3,200m)",
    altitude: "3,200 m",
    oxygen: "68% O₂",
    scene: "Hinku Cave Overhang & Glacial Valley",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    description:
      "Follow the Modi River gorge past Hinku Cave as dense forest transitions into alpine rock walls and glacial terrain.",
    terrain: "Glacial river canyon & alpine scrub",
    highlights: [
      "Hinku Cave overhang",
      "Modi Khola gorge",
      "Alpine zone transition",
    ],
  },
  {
    id: "step-7",
    stepNum: 7,
    dayTitle: "Day 7: Annapurna Base Camp Arrival",
    location: "Deurali (3,200m) → MBC (3,700m) → ABC (4,130m)",
    altitude: "4,130 m",
    oxygen: "62% O₂",
    scene: "360° Annapurna Sanctuary Amphitheater",
    image: "/images/Annapurna-Base-Camp.jpg",
    description:
      "Ascend past Machhapuchhre Base Camp into the heart of the Annapurna Sanctuary, surrounded by 8,000m summits. Rest and dine at Annapurna Guest House.",
    terrain: "Glacial moraine & alpine paths",
    highlights: [
      "Machhapuchhre BC (3,700m)",
      "360° Annapurna I panorama",
      "Annapurna Guest House stay",
    ],
  },
  {
    id: "step-8",
    stepNum: 8,
    dayTitle: "Day 8: Sunrise & Valley Descent",
    location: "ABC (4,130m) → MBC → Deurali → Bamboo (2,310m)",
    altitude: "2,310 m",
    oxygen: "76% O₂",
    scene: "Morning Alpenglow & Descent into Bamboo",
    image: "/images/Lodge-in-Annapurna-base-camp.jpg",
    description:
      "Watch golden sunrise light across the snow amphitheater at 4,130m before descending steadily down the Modi Khola valley to Bamboo.",
    terrain: "Descending mountain trails",
    highlights: [
      "ABC sunrise views",
      "Steady oxygen recovery",
      "Return to forest belt",
    ],
  },
  {
    id: "step-9",
    stepNum: 9,
    dayTitle: "Day 9: Jhinu Danda Hot Springs",
    location: "Bamboo (2,310m) → Chhomrong → Jhinu Danda (1,780m)",
    altitude: "1,780 m",
    oxygen: "82% O₂",
    scene: "Riverside Geothermal Hot Springs",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    description:
      "Climb back over Chhomrong and descend to Jhinu Danda to relax in natural riverside geothermal pools.",
    terrain: "Stone stairs & riverside trail",
    highlights: [
      "Natural hot springs",
      "Jhinu suspension bridge",
      "Gurung hospitality",
    ],
  },
  {
    id: "step-10",
    stepNum: 10,
    dayTitle: "Day 10: Return to Pokhara",
    location: "Jhinu Danda → Nayapul → Pokhara Lakeside (820m)",
    altitude: "820 m",
    oxygen: "91% O₂",
    scene: "Modi Khola Trail Finale & Pokhara Transfer",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    description:
      "Walk the final stretch along the Modi Khola to Nayapul and return by vehicle to Pokhara Lakeside.",
    terrain: "Flat river trail & highway drive",
    highlights: [
      "Trek completion",
      "Celebration meal",
      "Pokhara lakeside rest",
    ],
  },
];

export function ItineraryExplorer() {
  const [activeStepNum, setActiveStepNum] = useState<number>(1);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "step-1": true,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [trackMetrics, setTrackMetrics] = useState<{
    top: number;
    height: number;
  }>({ top: 36, height: 0 });

  const shouldReduceMotion = useReducedMotion();
  const timelineContainerRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const sidebarNavRef = useRef<HTMLElement | null>(null);
  const sidebarBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 1024);
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const updateTrackMetrics = useCallback(() => {
    const container = timelineContainerRef.current;
    const first = slotRefs.current[0];
    const last = slotRefs.current[ITINERARY_DAYS.length - 1];
    if (!container || !first || !last) return;

    const cRect = container.getBoundingClientRect();
    const fRect = first.getBoundingClientRect();
    const lRect = last.getBoundingClientRect();

    const startY = fRect.top - cRect.top + 38;
    const endY = lRect.top - cRect.top + 38;
    setTrackMetrics({
      top: Math.max(0, startY),
      height: Math.max(0, endY - startY),
    });
  }, []);

  useEffect(() => {
    const container = timelineContainerRef.current;
    if (!container) return;

    updateTrackMetrics();
    const ro = new ResizeObserver(() => {
      requestAnimationFrame(updateTrackMetrics);
    });
    ro.observe(container);
    cardRefs.current.forEach((el) => {
      if (el) ro.observe(el);
    });
    window.addEventListener("resize", updateTrackMetrics, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateTrackMetrics);
    };
  }, [updateTrackMetrics, expandedIds]);

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ["start 0.35", "end 0.35"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  // Synchronize active day based on natural slot anchor positions relative to ~35% viewport height
  useEffect(() => {
    let rafId = 0;

    const computeActiveDay = () => {
      rafId = 0;
      const targetY = window.innerHeight * 0.35;
      let currentStep = 1;

      for (let i = 0; i < slotRefs.current.length; i++) {
        const el = slotRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetY + 40) {
          currentStep = ITINERARY_DAYS[i].stepNum;
        }
      }

      setActiveStepNum((prev) => (prev === currentStep ? prev : currentStep));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(computeActiveDay);
      }
    };

    computeActiveDay();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const nav = sidebarNavRef.current;
    const btn = sidebarBtnRefs.current[activeStepNum - 1];
    if (!nav || !btn) return;
    const navRect = nav.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    if (btnRect.top < navRect.top || btnRect.bottom > navRect.bottom) {
      btn.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [activeStepNum]);

  const jumpToDay = (index: number) => {
    const day = ITINERARY_DAYS[index];
    if (!day) return;
    setMobileMenuOpen(false);
    setActiveStepNum(day.stepNum);
    setExpandedIds((prev) => ({ ...prev, [day.id]: true }));

    const el = slotRefs.current[index];
    if (el) {
      const targetOffset =
        el.getBoundingClientRect().top +
        window.scrollY -
        (isMobile ? 168 : 112);
      window.scrollTo({
        top: Math.max(0, targetOffset),
        behavior: "smooth",
      });
    }
  };

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeDay =
    ITINERARY_DAYS.find((d) => d.stepNum === activeStepNum) ||
    ITINERARY_DAYS[0];
  const progressPercent = Math.round(
    (activeStepNum / ITINERARY_DAYS.length) * 100
  );

  return (
    <section id="itinerary" className="scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-white">
      <Container className="space-y-10 lg:space-y-14">
        <SectionHeading
          eyebrow="10-Day Route Overview"
          title="Day-by-Day Trail Itinerary"
          description="Follow the classic ascent from Pokhara through rhododendron ridges and river gorges to 4,130 metres at Annapurna Base Camp."
        />

        {/* Mobile Sticky Progress & Route Selector (< 1024px) */}
        <div className="lg:hidden sticky top-[78px] z-30 -mx-2 px-2">
          <div className="rounded-xl bg-white/95 backdrop-blur-md border border-[#E1E7EA] shadow-sm p-3.5 space-y-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C58A3C]">
                  <span>
                    Day {activeStepNum} of {ITINERARY_DAYS.length}
                  </span>
                  <span className="text-[#E1E7EA]">•</span>
                  <span>{progressPercent}% completed</span>
                </div>
                <p className="text-sm font-medium text-[#14242D] truncate mt-0.5">
                  {activeDay.dayTitle}
                </p>
              </div>
              <span className="w-8 h-8 rounded-lg bg-[#F7F9FA] border border-[#E1E7EA] flex items-center justify-center text-[#14242D] shrink-0">
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    mobileMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <div className="h-1.5 w-full rounded-full bg-[#E1E7EA] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#C58A3C]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <AnimatePresence initial={false}>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden pt-1"
                >
                  <div className="max-h-56 overflow-y-auto divide-y divide-[#E1E7EA] border-t border-[#E1E7EA] pt-1">
                    {ITINERARY_DAYS.map((day, idx) => (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => jumpToDay(idx)}
                        className={`w-full py-2.5 px-2 text-left text-xs flex items-center justify-between gap-2 cursor-pointer ${
                          day.stepNum === activeStepNum
                            ? "font-semibold text-[#C58A3C]"
                            : "text-[#53616B]"
                        }`}
                      >
                        <span className="truncate">{day.dayTitle}</span>
                        <span className="text-[11px] shrink-0">
                          {day.altitude}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Main Grid: Sticky Sidebar + Timeline + Sticky Stacking Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative">
          {/* Desktop Sticky Route Contents Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-[100px]">
            <div className="p-6 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] space-y-5 max-h-[calc(100vh-124px)] flex flex-col">
              <div className="space-y-3 pb-4 border-b border-[#E1E7EA] shrink-0">
                <div className="flex items-center justify-between">
                  <p className="text-editorial-label text-[#C58A3C]">
                    Journey Progress
                  </p>
                  <span className="text-xs font-medium text-[#14242D]">
                    Day {activeStepNum} of {ITINERARY_DAYS.length}
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-[#E1E7EA] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#C58A3C] to-[#E9A34A]"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#697781]">
                  <span>{progressPercent}% completed</span>
                  <span>{activeDay.altitude}</span>
                </div>
              </div>

              <div className="space-y-2 min-h-0 flex flex-col">
                <p className="text-editorial-label text-[#697781] shrink-0">
                  Route Contents
                </p>
                <nav
                  ref={sidebarNavRef}
                  aria-label="Itinerary days"
                  className="space-y-1 overflow-y-auto pr-1"
                >
                  {ITINERARY_DAYS.map((day, idx) => {
                    const isActive = day.stepNum === activeStepNum;
                    const isBaseCamp = day.stepNum === 7;
                    return (
                      <button
                        key={day.id}
                        ref={(el) => {
                          sidebarBtnRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => jumpToDay(idx)}
                        className={`relative w-full text-left px-3.5 py-2.5 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          isActive
                            ? "text-[#14242D] font-semibold"
                            : "text-[#53616B] hover:text-[#14242D]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="itinerary-sidebar-active"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-lg bg-white border border-[#E1E7EA] shadow-sm -z-0"
                          />
                        )}
                        {isActive && (
                          <motion.span
                            layoutId="itinerary-sidebar-bar"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 32,
                            }}
                            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-[#C58A3C] z-10"
                          />
                        )}

                        <span className="relative z-10 truncate flex items-center gap-1.5">
                          {isBaseCamp && (
                            <Mountain className="w-3.5 h-3.5 text-[#C58A3C] shrink-0" />
                          )}
                          <span className="truncate">{day.dayTitle}</span>
                        </span>
                        <span
                          className={`relative z-10 text-[11px] shrink-0 ${
                            isActive ? "text-[#C58A3C]" : "text-[#697781]"
                          }`}
                        >
                          {day.altitude}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </aside>

          {/* Animated Vertical Timeline + Sticky Stacking Cards */}
          <div
            ref={timelineContainerRef}
            className="lg:col-span-8 relative pl-8 sm:pl-12 pb-20"
          >
            {trackMetrics.height > 0 && (
              <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[15px] w-[2px] bg-[#E1E7EA] rounded-full overflow-hidden"
                style={{
                  top: `${trackMetrics.top}px`,
                  height: `${trackMetrics.height}px`,
                }}
              >
                <motion.div
                  className="w-full h-full origin-top bg-gradient-to-b from-[#C58A3C] via-[#E9A34A] to-[#C58A3C]"
                  style={{ scaleY: shouldReduceMotion ? 1 : lineScaleY }}
                />
              </div>
            )}

            <div>
              {ITINERARY_DAYS.map((node, idx) => {
                const isOpen = !!expandedIds[node.id];
                const isActive = node.stepNum === activeStepNum;
                const isCompleted = node.stepNum < activeStepNum;
                const isBaseCamp = node.stepNum === 7;
                const stickyTopPx = isMobile ? 164 + idx * 4 : 100 + idx * 8;

                return (
                  <React.Fragment key={node.id}>
                    {/* Flow anchor + non-sticky timeline node */}
                    <div
                      id={node.id}
                      ref={(el) => {
                        slotRefs.current[idx] = el;
                      }}
                      className="relative h-0"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -left-8 sm:-left-12 top-[29px] flex items-center"
                      >
                        <div className="relative flex items-center justify-center w-6 sm:w-8 h-5">
                          {isActive && !shouldReduceMotion && (
                            <motion.span
                              animate={{
                                scale: [1, 1.7, 1],
                                opacity: [0.45, 0, 0.45],
                              }}
                              transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="absolute w-5 h-5 rounded-full bg-[#C58A3C]/30"
                            />
                          )}

                          {isBaseCamp ? (
                            <motion.span
                              animate={
                                isActive || isCompleted
                                  ? { scale: 1.05 }
                                  : { scale: 1 }
                              }
                              transition={{ duration: 0.3 }}
                              className={`relative z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
                                isActive || isCompleted
                                  ? "bg-[#C58A3C] border-[#C58A3C] text-white shadow-sm"
                                  : "bg-white border-[#C58A3C] text-[#C58A3C]"
                              }`}
                            >
                              <Mountain className="w-3 h-3" />
                            </motion.span>
                          ) : (
                            <span
                              className={`relative z-10 w-3.5 h-3.5 rounded-full border-2 transition-colors duration-300 ${
                                isCompleted
                                  ? "bg-[#C58A3C] border-[#C58A3C]"
                                  : isActive
                                  ? "bg-white border-[#C58A3C] ring-2 ring-[#C58A3C]/25"
                                  : "bg-white border-[#CBD5DC]"
                              }`}
                            />
                          )}
                        </div>

                        <span
                          className={`w-2 sm:w-4 h-[1.5px] transition-colors duration-300 ${
                            isActive || isCompleted
                              ? "bg-[#C58A3C]/70"
                              : "bg-[#E1E7EA]"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Sticky Stacking Card (direct child of tall container) */}
                    <motion.article
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      layout
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : isMobile
                          ? { opacity: 0, y: 20 }
                          : {
                              opacity: 0,
                              y: 40,
                              scale: 0.97,
                              filter: "blur(4px)",
                            }
                      }
                      whileInView={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                      }
                      viewport={{ once: true, amount: 0.16 }}
                      transition={{
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                        layout: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                      }}
                      style={{
                        position: "sticky",
                        top: `${stickyTopPx}px`,
                        zIndex: idx + 1,
                      }}
                      className={`mb-7 rounded-xl border bg-white transition-all duration-300 ${
                        isActive
                          ? "border-[#C58A3C] shadow-[0_-10px_28px_-14px_rgba(15,20,28,0.14),0_14px_34px_-12px_rgba(197,138,60,0.22)]"
                          : isBaseCamp
                          ? "border-[#E9A34A]/70 shadow-[0_-8px_24px_-14px_rgba(15,20,28,0.12)]"
                          : "border-[#E1E7EA] shadow-[0_-8px_24px_-14px_rgba(15,20,28,0.1)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleCard(node.id)}
                        aria-expanded={isOpen}
                        className="w-full p-5 sm:p-6 text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer min-h-[44px]"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
                            {isBaseCamp && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E9A34A]/15 text-[#C58A3C] font-semibold text-[11px]">
                                <Mountain className="w-3 h-3" />
                                Base Camp Milestone
                              </span>
                            )}
                            <span className="text-[#C58A3C] font-semibold">
                              {node.altitude}
                            </span>
                            <span className="text-[#E1E7EA]">•</span>
                            <span className="text-[#697781]">{node.oxygen}</span>
                          </div>

                          <h3
                            className={`text-xl sm:text-2xl tracking-[-0.02em] transition-colors duration-300 ${
                              isActive
                                ? "text-[#0F141C] font-semibold"
                                : "text-[#14242D] font-medium"
                            }`}
                          >
                            {node.dayTitle}
                          </h3>

                          <p className="text-xs sm:text-sm text-[#697781]">
                            {node.location}
                          </p>
                        </div>

                        <span
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isActive
                              ? "border-[#C58A3C]/50 bg-[#F7F9FA] text-[#14242D]"
                              : "border-[#E1E7EA] bg-white text-[#14242D]"
                          }`}
                        >
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{
                              duration: 0.25,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="inline-flex"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.span>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              height: {
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                              },
                              opacity: { duration: 0.25 },
                            }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-[#E1E7EA] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                              <div className="sm:col-span-5 relative aspect-[4/3] rounded-lg overflow-hidden bg-[#F7F9FA]">
                                <img
                                  src={node.image}
                                  alt={node.dayTitle}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="sm:col-span-7 space-y-4">
                                <p className="text-sm text-[#53616B] leading-[1.7]">
                                  {node.description}
                                </p>
                                <p className="text-xs text-[#697781]">
                                  <strong className="text-[#14242D]">
                                    Terrain:
                                  </strong>{" "}
                                  {node.terrain}
                                </p>
                                <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                                  {node.highlights.map((h, hIdx) => (
                                    <span
                                      key={hIdx}
                                      className="text-xs text-[#14242D] inline-flex items-center gap-1.5"
                                    >
                                      <Check className="w-3.5 h-3.5 text-[#227255]" />
                                      {h}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
