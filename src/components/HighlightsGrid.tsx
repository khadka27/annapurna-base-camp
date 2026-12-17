"use client";

import React from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const HIGHLIGHTS = [
  {
    id: "sanctuary",
    title: "360° Mountain Sanctuary",
    category: "4,130 m Basin",
    description:
      "Stand inside a colossal natural amphitheater enclosed by Annapurna I (8,091m), Annapurna South (7,219m), Hiunchuli, and Machhapuchhre.",
  },
  {
    id: "fishtail",
    title: "Sacred Fishtail Peak",
    category: "6,993 m",
    description:
      "Gaze directly up at Machhapuchhre, the sacred unclimbed peak revered across Nepal.",
  },
  {
    id: "poonhill",
    title: "Poon Hill Sunrise",
    category: "3,210 m Viewpoint",
    description:
      "Experience wide panoramic sunrise vistas across the Dhaulagiri and Annapurna ranges along the extended route.",
  },
  {
    id: "hotsprings",
    title: "Jhinu Hot Springs",
    category: "Modi Khola Valley",
    description:
      "Rest tired legs in natural geothermal hot spring pools beside the rushing Modi Khola river on your descent.",
  },
  {
    id: "gurung",
    title: "Gurung Heritage & Tea Houses",
    category: "Local Hospitality",
    description:
      "Stay in family-run mountain lodges, savor hot Dal Bhat, and experience warm Gurung hospitality.",
  },
  {
    id: "rhododendron",
    title: "Rhododendron Forests",
    category: "Spring Trail",
    description:
      "Walk beneath ancient forests bursting with scarlet, pink, and white rhododendron blossoms in spring.",
  },
];

export function HighlightsGrid() {
  return (
    <section
      id="highlights"
      className="py-16 sm:py-24 bg-[#F7F9FA] border-t border-b border-[#E1E7EA]"
    >
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Route Wonders"
          title="Highlights Along the Annapurna Trail"
          description="From riverside thermal springs and rhododendron valleys to golden sunrise at 4,130 metres."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="pt-6 border-t border-[#E1E7EA] space-y-2.5"
            >
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C58A3C]">
                {item.category}
              </p>
              <h3 className="text-card-title text-[#14242D]">{item.title}</h3>
              <p className="text-sm sm:text-base text-[#53616B] leading-[1.7]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
