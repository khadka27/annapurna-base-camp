"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { TextReveal } from "@/components/animations/TextReveal";
import { EASE } from "@/components/animations/motion-config";

const MENU_CATEGORIES = [
  {
    name: "Traditional Nepali",
    items: [
      {
        title: "Annapurna Dal Bhat Set",
        note: "Steamed rice, lentil soup, seasonal vegetable curry, pickles & unlimited refills",
      },
      {
        title: "Sherpa Stew (Thukpa)",
        note: "Hand-cut noodles in warming mountain broth with fresh vegetables",
      },
      {
        title: "Steamed Himalayan Momos",
        note: "Handmade dumplings served with roasted tomato & chili chutney",
      },
    ],
  },
  {
    name: "Warm Drinks & Bakery",
    items: [
      {
        title: "Ginger Lemon Honey Tea",
        note: "Freshly brewed high-altitude hydration favorite",
      },
      {
        title: "Masala Milk Tea & Black Coffee",
        note: "Spiced Nepali tea or freshly brewed espresso",
      },
      {
        title: "Tibetan Bread & Apple Pie",
        note: "Warm golden flatbread with honey, and house-baked apple pie",
      },
    ],
  },
];

export function DiningExperience() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-white border-t border-[#E7E8EB]">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Left-to-Right Mask Reveal + Parallax Secondary Image */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-end">
            <ImageReveal
              direction="left"
              className="col-span-7 relative aspect-[3/4] rounded-[24px] bg-[#F3F4F6]"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/images/gallery/trekkers-warm-dalbhat-dinner.jpg"
                  alt="Trekkers enjoying warm Dal Bhat dinner at Annapurna Guest House"
                  fill
                  sizes="(max-width: 1024px) 60vw, 35vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>

            <ParallaxImage
              offset={28}
              className="col-span-5 relative aspect-[4/5] rounded-[24px] bg-[#F3F4F6]"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/images/gallery/restaurant-dining-hall-interior.jpg"
                  alt="Heated mountain dining hall interior at 4,130m"
                  fill
                  sizes="(max-width: 1024px) 40vw, 25vw"
                  className="object-cover"
                />
              </div>
            </ParallaxImage>
          </div>

          {/* Right: Line-by-Line Editorial Text + Delayed CTA */}
          <div className="lg:col-span-5 space-y-6">
            <TextReveal delay={0.05}>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                Guesthouse Restaurant
              </span>
            </TextReveal>

            <TextReveal delay={0.15}>
              <h2 className="text-section-heading text-[#0F141C]">
                A Taste of{" "}
                <span className="font-italic-accent block">
                  the Himalayas.
                </span>
              </h2>
            </TextReveal>

            <TextReveal delay={0.25}>
              <p className="text-[16px] sm:text-[18px] text-[#272E3B] leading-[1.6]">
                Gather inside our heated dining hall for unlimited-refill Nepali
                Dal Bhat, steaming momos, Sherpa noodle soup, Tibetan bread, and
                hot ginger lemon honey tea prepared fresh daily at 4,130 metres.
              </p>
            </TextReveal>

            <TextReveal delay={0.35}>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="h-[52px] px-7 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-[15px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>View Menu</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <Link
                  href="/services"
                  className="text-sm font-medium text-[#0F141C] hover:text-[#2F6BFF] transition-colors min-h-[44px] inline-flex items-center"
                >
                  Dining &amp; Facilities
                </Link>
              </div>
            </TextReveal>
          </div>
        </div>
      </div>

      {/* Menu Modal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 bg-[#0E1422]/60 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Restaurant Menu"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-[26px] p-6 sm:p-10 shadow-2xl space-y-8 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between border-b border-[#E7E8EB] pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                    Annapurna Guest House Kitchen
                  </p>
                  <h3 className="text-3xl font-medium tracking-[-0.03em] text-[#0F141C] mt-1">
                    Mountain{" "}
                    <span className="font-italic-accent">Dining Menu</span>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-full bg-[#F2F3F5] hover:bg-[#E7E8EB] flex items-center justify-center text-[#0F141C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-8">
                {MENU_CATEGORIES.map((cat) => (
                  <div key={cat.name} className="space-y-4">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                      {cat.name}
                    </h4>
                    <div className="divide-y divide-[#E7E8EB] border-t border-b border-[#E7E8EB]">
                      {cat.items.map((item) => (
                        <div key={item.title} className="py-3.5">
                          <p className="text-base font-medium text-[#0F141C]">
                            {item.title}
                          </p>
                          <p className="text-sm text-[#8B919B] mt-0.5">
                            {item.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
