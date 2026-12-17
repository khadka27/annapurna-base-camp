"use client";

import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const EXPERIENCES = [
  {
    time: "05:30 AM",
    title: "Summit Sunrise Tea & Coffee",
    tag: "Morning Ritual",
    image: "/images/Annapurna-Base-Camp.jpg",
    description:
      "Sip hot Himalayan masala tea or freshly brewed coffee on the viewing terrace as first dawn light illuminates the 8,091m summit of Annapurna I and sacred Machhapuchhre.",
  },
  {
    time: "01:00 PM",
    title: "Authentic High-Altitude Dining",
    tag: "Local Cuisine",
    image: "/images/Lodge-in-Annapurna-base-camp.jpg",
    description:
      "Enjoy freshly prepared Nepali Dal Bhat, warm Sherpa noodle soup, handmade momos, and mountain apple pie in our heated dining hall at 4,130 metres.",
  },
  {
    time: "04:30 PM",
    title: "Hot Gas & Bucket Showers",
    tag: "Recovery & Warmth",
    image: "/images/Annapurna-Base-Camp.jpg",
    description:
      "Wash away days of trail dust with a steaming hot gas-geyser shower or hot bucket shower before gathering around the warm dining stove.",
  },
  {
    time: "08:30 PM",
    title: "Himalayan Night Skies",
    tag: "Stargazing",
    image: "/images/Lodge-in-Annapurna-base-camp.jpg",
    description:
      "Step outside into crisp zero-light-pollution alpine air to witness the Milky Way arching directly above the snow-covered amphitheater.",
  },
];

export function ExperiencesTimeline() {
  return (
    <section id="experiences" className="py-16 sm:py-24 lg:py-28 bg-white">
      <Container className="space-y-16 sm:space-y-24">
        <SectionHeading
          eyebrow="From Dawn to Nightfall"
          title="Life at Annapurna Base Camp"
          description="Surrounded by Annapurna I, Machhapuchhre, Hiunchuli, and Annapurna South, every hour at 4,130 metres follows the quiet rhythm of the mountains."
        />

        <div className="space-y-16 sm:space-y-24">
          {EXPERIENCES.map((exp, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F7F9FA] border border-[#E1E7EA]">
                    <Image
                      src={exp.image}
                      alt={exp.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="max-w-[540px] space-y-4">
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#C58A3C]">
                      <span>{exp.time}</span>
                      <span className="text-[#E1E7EA]">•</span>
                      <span>{exp.tag}</span>
                    </div>
                    <h3 className="text-sub-heading text-[#14242D]">
                      {exp.title}
                    </h3>
                    <p className="text-base sm:text-lg text-[#53616B] leading-[1.75]">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
