"use client";

import React, { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Check, Activity, Calendar } from "lucide-react";

const PACKING_STORAGE_KEY = "abc_packing_checklist_v1";

const DEFAULT_CHECKED_ITEMS: Record<string, boolean> = {
  boots: true,
  "down-jacket": true,
  poles: true,
  "sleeping-bag": true,
  diamox: true,
  permits: true,
};

interface PackingItem {
  id: string;
  category: "footwear" | "clothing" | "gear" | "medical";
  name: string;
  essential: boolean;
}

const PACKING_ITEMS: PackingItem[] = [
  {
    id: "boots",
    category: "footwear",
    name: "Sturdy Waterproof Trekking Boots (Broken in)",
    essential: true,
  },
  {
    id: "socks",
    category: "footwear",
    name: "4x Thermal Merino Wool Trekking Socks",
    essential: true,
  },
  {
    id: "sandals",
    category: "footwear",
    name: "Lightweight Lodge Slippers / Camp Sandals",
    essential: false,
  },
  {
    id: "down-jacket",
    category: "clothing",
    name: "Heavy Down Jacket (-10°C / 14°F rated)",
    essential: true,
  },
  {
    id: "hard-shell",
    category: "clothing",
    name: "Windproof & Rainproof Hard Shell Jacket",
    essential: true,
  },
  {
    id: "thermal-layers",
    category: "clothing",
    name: "2x Thermal Base Layers (Top & Bottom)",
    essential: true,
  },
  {
    id: "trek-pants",
    category: "clothing",
    name: "2x Quick-dry Convertible Trekking Pants",
    essential: true,
  },
  {
    id: "poles",
    category: "gear",
    name: "Adjustable Lightweight Trekking Poles",
    essential: true,
  },
  {
    id: "sleeping-bag",
    category: "gear",
    name: "Four-Season Sleeping Bag (-10°C rated)",
    essential: true,
  },
  {
    id: "headlamp",
    category: "gear",
    name: "LED Headlamp with extra batteries",
    essential: true,
  },
  {
    id: "water-bottle",
    category: "gear",
    name: "Reusable Water Bottle + Purification Tablets",
    essential: true,
  },
  {
    id: "sun-protection",
    category: "gear",
    name: "UV Polarized Sunglasses + SPF 50+ Sunscreen",
    essential: true,
  },
  {
    id: "diamox",
    category: "medical",
    name: "Acetazolamide (Diamox) for AMS Prevention",
    essential: true,
  },
  {
    id: "first-aid",
    category: "medical",
    name: "Blister Plasters, Paracetamol & Antiseptic Wipes",
    essential: true,
  },
  {
    id: "permits",
    category: "medical",
    name: "ACAP Permit & TIMS Card + Passport Copies",
    essential: true,
  },
];

export function PreparationGuide() {
  const [checkedItems, setCheckedItems] =
    useState<Record<string, boolean>>(DEFAULT_CHECKED_ITEMS);

  const [activeCategory, setActiveCategory] = useState<string>("all");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PACKING_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setCheckedItems(parsed as Record<string, boolean>);
        }
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => {
      const next = {
        ...prev,
        [id]: !prev[id],
      };
      try {
        window.localStorage.setItem(PACKING_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  };

  const filteredItems =
    activeCategory === "all"
      ? PACKING_ITEMS
      : PACKING_ITEMS.filter((item) => item.category === activeCategory);

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round(
    (completedCount / PACKING_ITEMS.length) * 100
  );

  return (
    <section
      id="preparation"
      className="py-16 sm:py-24 lg:py-28 bg-[#F7F9FA] border-t border-[#E1E7EA]"
    >
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Preparation & Safety"
          title="Packing Checklist & Altitude Guidance"
          description="Prepare for high-altitude mountain conditions with an interactive gear checklist and acclimatization guidelines."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Interactive Checklist */}
          <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-[#E1E7EA] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E1E7EA]">
              <div>
                <h3 className="text-card-title text-[#14242D]">
                  Essential Packing Checklist
                </h3>
                <p className="text-xs text-[#697781] mt-1">
                  Click items to mark them packed for your trek
                </p>
              </div>
              <div className="text-sm font-medium text-[#14242D]">
                {completedCount} of {PACKING_ITEMS.length} packed ({progressPercent}
                %)
              </div>
            </div>

            <div className="flex items-center gap-1 border-b border-[#E1E7EA] pb-1 overflow-x-auto">
              {["all", "footwear", "clothing", "gear", "medical"].map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-2 text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer min-h-[40px] ${
                      isActive
                        ? "text-[#14242D]"
                        : "text-[#697781] hover:text-[#14242D]"
                    }`}
                  >
                    {cat}
                    {isActive && (
                      <span className="absolute left-3.5 right-3.5 -bottom-[5px] h-[2px] bg-[#112B3C]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {filteredItems.map((item) => {
                const isChecked = !!checkedItems[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isChecked
                        ? "bg-[#F7F9FA] border-[#E1E7EA] text-[#697781]"
                        : "bg-white border-[#E1E7EA] hover:border-[#112B3C]/40 text-[#14242D]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? "bg-[#227255] text-white"
                            : "border border-[#697781] bg-white"
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <span
                        className={`text-sm ${
                          isChecked ? "line-through" : "font-medium"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    {item.essential && (
                      <span className="text-[11px] font-medium text-[#C58A3C] shrink-0 ml-2">
                        Essential
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Safety & Seasons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#112B3C] text-[#F5F7F8] p-7 sm:p-8 rounded-xl space-y-5">
              <div className="flex items-center gap-2.5 text-[#F2B465]">
                <Activity className="w-5 h-5" />
                <span className="text-editorial-label">Altitude Safety</span>
              </div>
              <h3 className="text-2xl font-medium text-white">
                AMS Acclimatization Guidelines
              </h3>
              <p className="text-sm text-[#B7C5CE] leading-[1.7]">
                Acute Mountain Sickness (AMS) can affect anyone above 2,500m
                regardless of fitness level. Follow steady pacing and listen to
                your body.
              </p>

              <ol className="space-y-4 pt-2 text-sm text-[#B7C5CE]">
                <li className="border-t border-white/12 pt-3">
                  <strong className="text-white block">
                    1. Hydrate Consistently
                  </strong>
                  Drink 3–4 litres of clean water daily to support altitude
                  acclimatization.
                </li>
                <li className="border-t border-white/12 pt-3">
                  <strong className="text-white block">
                    2. Walk at a Steady Pace (&ldquo;Bistarai&rdquo;)
                  </strong>
                  Keep an unhurried uphill rhythm without over-exertion.
                </li>
                <li className="border-t border-white/12 pt-3">
                  <strong className="text-white block">
                    3. Communicate Early Symptoms
                  </strong>
                  Report persistent headache, nausea, or dizziness immediately to
                  your guide or lodge staff.
                </li>
              </ol>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-xl border border-[#E1E7EA] space-y-4">
              <div className="flex items-center gap-2 text-[#14242D]">
                <Calendar className="w-4 h-4 text-[#173B50]" />
                <h4 className="text-sm font-semibold">Best Trekking Seasons</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-lg bg-[#F7F9FA] border border-[#E1E7EA]">
                  <strong className="text-[#14242D] block font-medium">
                    Autumn (Oct – Nov)
                  </strong>
                  <span className="text-xs text-[#697781]">
                    Clear skies and crisp mountain visibility
                  </span>
                </div>
                <div className="p-3.5 rounded-lg bg-[#F7F9FA] border border-[#E1E7EA]">
                  <strong className="text-[#14242D] block font-medium">
                    Spring (Mar – May)
                  </strong>
                  <span className="text-xs text-[#697781]">
                    Blooming rhododendron trails
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
