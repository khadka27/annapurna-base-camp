"use client";

import React, { useState } from "react";
import { useCms } from "@/context/CmsContext";
import { DynamicIcon } from "@/components/DynamicIcon";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "Dining & Comfort", label: "Dining & Comfort" },
  { id: "Wellness & Safety", label: "Wellness & Safety" },
  { id: "Connectivity", label: "Connectivity" },
  { id: "Logistics & Transport", label: "Logistics & Transport" },
];

export function ServicesShowcase({
  className = "py-16 sm:py-24 lg:py-28",
}: {
  className?: string;
}) {
  const { services } = useCms();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className={`bg-white text-[#14242D] ${className}`}>
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <SectionHeading
            eyebrow="Hospitality & Facilities"
            title="Comfort at High Altitude"
            description="Hot gas and bucket showers, home-cooked Nepali meals, guide and porter arrangements, emergency oxygen, and Wi-Fi at 4,130 metres."
          />

          {/* Lightweight Category Tabs */}
          <div className="flex flex-wrap items-center gap-1 border-b border-[#E1E7EA] pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[44px] ${
                    isActive
                      ? "text-[#14242D]"
                      : "text-[#697781] hover:text-[#14242D]"
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <span className="absolute left-3.5 right-3.5 -bottom-[5px] h-[2px] bg-[#112B3C]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group pt-6 border-t border-[#E1E7EA] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F7F9FA] border border-[#E1E7EA] text-[#112B3C] flex items-center justify-center">
                    <DynamicIcon name={service.icon} className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      service.included ? "text-[#227255]" : "text-[#C58A3C]"
                    }`}
                  >
                    {service.included
                      ? "Included with stay"
                      : `$${service.price} add-on`}
                  </span>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#697781] mb-1.5">
                    {service.category}
                  </p>
                  <h3 className="text-card-title text-[#14242D] group-hover:text-[#173B50] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#53616B] leading-[1.7]">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
