"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCms } from "@/context/CmsContext";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EASE } from "@/components/animations/motion-config";

const SERVICE_IMAGES: Record<string, string> = {
  "Dining & Comfort": "/images/gallery/restaurant-dining-hall-interior.jpg",
  "Wellness & Safety": "/images/gallery/guest-house-lodge-patio.jpg",
  Connectivity: "/images/gallery/lodge-exterior-misty-peaks.jpg",
  "Logistics & Transport": "/images/gallery/abc-helicopter-sanctuary.jpg",
};

export function FacilitiesAccordion() {
  const { services } = useCms();
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!services || services.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-service-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: "-38% 0px -46% 0px",
        threshold: 0.01,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [services]);

  if (!services || services.length === 0) return null;
  const activeService = services[activeIndex] || services[0];
  const activeImg =
    SERVICE_IMAGES[activeService.category] ||
    "/images/gallery/guest-house-lodge-patio.jpg";

  const progressPct = Math.round(((activeIndex + 1) / services.length) * 100);

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <TextReveal>
            <h2 className="text-section-heading text-[#0F141C] max-w-2xl">
              Everything You Need{" "}
              <span className="font-italic-accent block">After the Trek.</span>
            </h2>
          </TextReveal>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F141C] hover:text-[#2F6BFF] transition-colors shrink-0 min-h-[44px]"
          >
            <span>View All Services</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop: Sticky Scroll Storytelling */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-14 items-start relative">
          {/* Left Sticky Photograph */}
          <div className="lg:col-span-5 sticky top-28 space-y-4">
            <div className="relative aspect-[4/4.6] rounded-[26px] overflow-hidden bg-[#F3F4F6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={activeImg}
                  alt={activeService.title}
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Minimal Progress Indicator */}
            <div className="flex items-center justify-between gap-4 px-1">
              <span className="text-xs font-medium text-[#8B919B]">
                0{activeIndex + 1} / 0{services.length}
              </span>
              <div className="flex-1 h-[2px] bg-[#E7E8EB] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#1B2236]"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
              </div>
              <span className="text-xs font-medium text-[#0F141C]">
                {activeService.category}
              </span>
            </div>
          </div>

          {/* Right Scrollable Service Descriptions */}
          <div className="lg:col-span-7 divide-y divide-[#E7E8EB] border-t border-b border-[#E7E8EB]">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.id}
                  data-service-idx={idx}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="py-12 transition-opacity duration-300"
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                        isActive ? "text-[#1B2236]" : "text-[#8B919B]"
                      }`}
                    >
                      {service.category}
                    </span>
                    <span className="text-xs font-medium text-[#8B919B]">
                      {service.included
                        ? "Complimentary"
                        : service.price > 0
                        ? `$${service.price} add-on`
                        : "Available daily"}
                    </span>
                  </div>

                  <h3
                    className={`text-2xl sm:text-3xl font-medium tracking-[-0.025em] transition-colors duration-300 ${
                      isActive ? "text-[#0F141C]" : "text-[#0F141C]/65"
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[16px] text-[#272E3B] leading-[1.65] max-w-[56ch]">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet: Individual Image + Text Blocks */}
        <div className="lg:hidden space-y-10">
          {services.map((service) => {
            const img =
              SERVICE_IMAGES[service.category] ||
              "/images/gallery/guest-house-lodge-patio.jpg";
            return (
              <div
                key={service.id}
                className="space-y-4 pb-8 border-b border-[#E7E8EB] last:border-b-0"
              >
                <ImageReveal className="rounded-[20px] aspect-[16/10] bg-[#F3F4F6]">
                  <img
                    src={img}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </ImageReveal>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#8B919B]">
                    <span>{service.category}</span>
                    <span>
                      {service.included
                        ? "Complimentary"
                        : service.price > 0
                        ? `$${service.price}`
                        : "Available"}
                    </span>
                  </div>
                  <h3 className="text-xl font-medium text-[#0F141C]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#272E3B] leading-[1.6]">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
