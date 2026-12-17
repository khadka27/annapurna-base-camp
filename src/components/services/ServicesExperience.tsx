"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BatteryCharging,
  Check,
  Droplets,
  Flame,
  HeartPulse,
  Search,
  ShieldCheck,
  Utensils,
  Wifi,
  X,
} from "lucide-react";
import { useCms, type ServiceItem } from "@/context/CmsContext";
import { DynamicIcon } from "@/components/DynamicIcon";
import { AnimatedTabs } from "@/components/animations/AnimatedTabs";
import {
  StickyScrollReveal,
  type StickyStoryItem,
} from "@/components/animations/StickyScrollReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { EASE } from "@/components/animations/motion-config";

const SERVICE_CATEGORIES = [
  "Dining & Comfort",
  "Wellness & Safety",
  "Connectivity",
  "Logistics & Transport",
] as const;

const FACILITIES_HIGHLIGHTS = [
  {
    icon: Flame,
    title: "Heated Stone Dining Hall",
    detail:
      "Warm central stove lit every afternoon and evening as mountain temperatures drop below freezing.",
  },
  {
    icon: Droplets,
    title: "Boiled & Filtered Water Refills",
    detail:
      "Safe drinking water refills prepared fresh in our kitchen to keep your reusable bottles ready for the trail.",
  },
  {
    icon: BatteryCharging,
    title: "Solar & Grid Charging Stations",
    detail:
      "Multi-plug charging ports available for cameras, phones, headlamps, and power banks.",
  },
  {
    icon: HeartPulse,
    title: "24/7 Altitude Pulse Checks",
    detail:
      "Complimentary oxygen saturation monitoring and staff guidance on safe acclimatization.",
  },
  {
    icon: Utensils,
    title: "Early Trekker Breakfast Service",
    detail:
      "Hot porridge, Tibetan bread, and masala tea served from 5:00 AM for sunrise hikers and early descents.",
  },
  {
    icon: ShieldCheck,
    title: "Luggage & Gear Safekeeping",
    detail:
      "Clean, dry storage spaces inside the lodge while you explore morning viewpoints around Base Camp.",
  },
];

function getServicePhoto(service: ServiceItem): {
  src: string;
  alt: string;
} {
  const title = service.title.toLowerCase();
  if (title.includes("dining") || title.includes("dal bhat")) {
    return {
      src: "/images/gallery/trekkers-warm-dalbhat-dinner.jpg",
      alt: "Trekkers enjoying hot Dal Bhat inside Annapurna Guest House",
    };
  }
  if (title.includes("helicopter") || title.includes("evacuation")) {
    return {
      src: "/images/gallery/abc-helicopter-sanctuary.jpg",
      alt: "Annapurna Base Camp helipad and mountain ridge",
    };
  }
  if (title.includes("shower")) {
    return {
      src: "/images/gallery/lodge-exterior-misty-peaks.jpg",
      alt: "Annapurna Guest House alpine lodge in the Himalayan mist",
    };
  }
  if (title.includes("wifi") || title.includes("starlink")) {
    return {
      src: "/images/gallery/restaurant-dining-hall-interior.jpg",
      alt: "Connected dining lounge at Annapurna Guest House",
    };
  }
  if (title.includes("guide") || title.includes("porter")) {
    return {
      src: "/images/gallery/himalayan-prayer-flags-abc.jpg",
      alt: "Annapurna Sanctuary trekking trail with prayer flags",
    };
  }
  if (title.includes("oxygen") || title.includes("medical")) {
    return {
      src: "/images/gallery/annapurna-peak-view.jpg",
      alt: "High-altitude views from Annapurna Base Camp safety station",
    };
  }
  return {
    src: "/images/gallery/guest-house-lodge-patio.jpg",
    alt: service.title,
  };
}

export function ServicesExperience() {
  const { services } = useCms();
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  // Close detail modal on Escape
  useEffect(() => {
    if (!selectedService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedService]);

  const storyItems: StickyStoryItem[] = useMemo(
    () =>
      services.map((srv) => {
        const photo = getServicePhoto(srv);
        return {
          id: srv.id,
          eyebrow: srv.category,
          title: srv.title,
          description: srv.description,
          badge: srv.included
            ? "Included with stay"
            : srv.price > 0
              ? `$${srv.price} USD`
              : "Available on request",
          image: photo.src,
          imageAlt: photo.alt,
          meta: srv.included
            ? "Complimentary for overnight guests"
            : "Arranged directly at our reception desk",
        };
      }),
    [services]
  );

  const tabs = useMemo(() => {
    const items = [{ id: "all", label: "All Services", count: services.length }];
    for (const cat of SERVICE_CATEGORIES) {
      const count = services.filter((s) => s.category === cat).length;
      if (count > 0) {
        items.push({ id: cat, label: cat, count });
      }
    }
    return items;
  }, [services]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCat =
        activeCategory === "all" || s.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [services, activeCategory, searchQuery]);

  return (
    <div className="bg-white text-[#0F141C]">
      {/* SECTION ONE — STICKY SCROLL STORYTELLING */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 sm:py-20 lg:py-24">
        <div className="max-w-[740px] mb-10 sm:mb-14">
          <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
            Mountain Sanctuary Standard
          </p>
          <h2 className="mt-2.5 text-[clamp(30px,4.2vw,54px)] font-medium tracking-[-0.04em] text-[#0F141C] leading-[1.08] text-balance">
            Carefully Prepared for{" "}
            <span className="font-italic-accent font-semibold">
              4,130 Metres.
            </span>
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.68] text-[#53616B] max-w-[60ch]">
            Every service inside Annapurna Guest House is designed around real
            trekker recovery — hot meals cooked to order, reliable warmth, clean
            water, and peace of mind.
          </p>
        </div>

        <StickyScrollReveal items={storyItems} />
      </section>

      {/* SECTION TWO — INTERACTIVE SERVICE EXPLORER */}
      <section className="w-full bg-[#F7F8FA] border-t border-b border-[#E7E8EB] py-14 sm:py-20 lg:py-24">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
                Service Explorer
              </p>
              <h2 className="mt-2 text-[clamp(28px,3.8vw,46px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]">
                Explore by{" "}
                <span className="font-italic-accent font-semibold">
                  Category.
                </span>
              </h2>
            </div>

            {services.length > 4 && (
              <div className="relative w-full lg:w-[300px]">
                <Search className="w-4 h-4 text-[#8B919B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services..."
                  aria-label="Search guesthouse services"
                  className="w-full min-h-[44px] pl-10 pr-9 rounded-full bg-white border border-[#E7E8EB] text-[14px] text-[#0F141C] placeholder-[#8B919B] focus:outline-none focus:border-[#1B2236]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear service search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-[#F2F3F5] flex items-center justify-center text-[#53616B] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="mb-8">
            <AnimatedTabs
              tabs={tabs}
              activeId={activeCategory}
              onChange={setActiveCategory}
              layoutId="services-explorer-tab"
              ariaLabel="Service categories"
            />
          </div>

          {filteredServices.length === 0 ? (
            <div className="rounded-[20px] border border-[#E7E8EB] bg-white px-6 py-12 text-center">
              <p className="text-[18px] font-medium text-[#0F141C]">
                No matching services found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#1B2236] text-white text-[13.5px] font-medium cursor-pointer"
              >
                Show All Services
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service) => {
                  const photo = getServicePhoto(service);
                  return (
                    <motion.article
                      layout
                      key={service.id}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 24, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96 }
                      }
                      transition={{ duration: 0.4, ease: EASE }}
                      className="group bg-white rounded-[20px] border border-[#E7E8EB] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#D0D4DC] hover:shadow-[0_14px_38px_rgba(15,20,28,0.06)]"
                    >
                      <div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F8FA]">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium text-[#0F141C] shadow-sm">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                service.included
                                  ? "bg-[#15805A]"
                                  : "bg-[#C49552]"
                              }`}
                            />
                            {service.included
                              ? "Included with stay"
                              : service.price > 0
                                ? `$${service.price} USD`
                                : "On Request"}
                          </div>
                        </div>

                        <div className="p-5 sm:p-6">
                          <div className="flex items-center justify-between gap-3 mb-2.5">
                            <span className="text-[11.5px] uppercase tracking-[0.14em] font-semibold text-[#53616B]">
                              {service.category}
                            </span>
                            <span className="w-8 h-8 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] flex items-center justify-center text-[#1B2236]">
                              <DynamicIcon
                                name={service.icon}
                                className="w-4 h-4"
                              />
                            </span>
                          </div>

                          <h3 className="text-[20px] sm:text-[22px] font-medium tracking-[-0.025em] text-[#0F141C] leading-snug">
                            {service.title}
                          </h3>

                          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#53616B] line-clamp-3">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-[#E7E8EB] flex items-center justify-between gap-3">
                        <span className="text-[13px] font-medium text-[#15805A]">
                          Available Daily
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* SECTION THREE — MINIMAL FACILITIES OVERVIEW */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[680px]">
            <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
              Guesthouse Facilities
            </p>
            <h2 className="mt-2.5 text-[clamp(28px,3.8vw,46px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]">
              Everyday Essentials{" "}
              <span className="font-italic-accent font-semibold">
                Above the Clouds.
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[14px] font-medium text-white transition-colors self-start lg:self-auto"
          >
            Request Custom Arrangements
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {FACILITIES_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={Math.min(idx * 0.06, 0.24)}>
                <div className="pt-6 border-t border-[#E7E8EB] space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] flex items-center justify-center text-[#1B2236]">
                    <Icon className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#0F141C]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#53616B]">
                    {item.detail}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Expandable Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedService.title}
            onClick={() => setSelectedService(null)}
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
              className="w-full max-w-[640px] bg-white rounded-[24px] overflow-hidden shadow-[0_28px_70px_rgba(15,20,28,0.22)]"
            >
              <div className="relative aspect-[16/9] bg-[#F7F8FA]">
                <img
                  src={getServicePhoto(selectedService).src}
                  alt={getServicePhoto(selectedService).alt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-white/95 hover:bg-white text-[#0F141C] flex items-center justify-center shadow-sm cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <span className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                    {selectedService.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] px-3 py-1 text-[12.5px] font-medium text-[#0F141C]">
                    <Check className="w-3.5 h-3.5 text-[#15805A]" />
                    {selectedService.included
                      ? "Included with stay"
                      : selectedService.price > 0
                        ? `$${selectedService.price} USD`
                        : "Arranged on request"}
                  </span>
                </div>

                <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.03em] text-[#0F141C] leading-tight">
                  {selectedService.title}
                </h3>

                <p className="text-[15.5px] leading-[1.7] text-[#53616B]">
                  {selectedService.description}
                </p>

                <div className="pt-4 border-t border-[#E7E8EB] flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[13.5px] text-[#53616B]">
                    <Wifi className="w-4 h-4 text-[#8B919B]" />
                    Reception desk open 24 hours at 4,130m
                  </span>
                  <Link
                    href="/contact"
                    onClick={() => setSelectedService(null)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[13.5px] font-medium text-white transition-colors"
                  >
                    Inquire with Desk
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
