"use client";

import React, { useState } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CheckCircle2, MessageCircle, AlertCircle } from "lucide-react";

export function PermitsAndGuidesSection({
  className = "py-16 sm:py-24 lg:py-28",
}: {
  className?: string;
}) {
  const [activeTab, setActiveTab] = useState<"permits" | "guides">("permits");

  return (
    <section
      id="permits-guides"
      className={`bg-white text-[#14242D] ${className}`}
    >
      <Container className="space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Permits & Trail Support"
            title="Trekking Permits, Guides & Porters"
            description="Official requirements for entering the Annapurna Conservation Area along with licensed local guide and porter support."
          />

          <div className="flex items-center gap-1 border-b border-[#E1E7EA] pb-1 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("permits")}
              className={`relative px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer min-h-[44px] ${
                activeTab === "permits"
                  ? "text-[#14242D]"
                  : "text-[#697781] hover:text-[#14242D]"
              }`}
            >
              ACAP &amp; TIMS Permits
              {activeTab === "permits" && (
                <span className="absolute left-4 right-4 -bottom-[5px] h-[2px] bg-[#112B3C]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("guides")}
              className={`relative px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer min-h-[44px] ${
                activeTab === "guides"
                  ? "text-[#14242D]"
                  : "text-[#697781] hover:text-[#14242D]"
              }`}
            >
              Guides &amp; Porters
              {activeTab === "guides" && (
                <span className="absolute left-4 right-4 -bottom-[5px] h-[2px] bg-[#112B3C]" />
              )}
            </button>
          </div>
        </div>

        {activeTab === "permits" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* ACAP Permit */}
            <div className="p-7 sm:p-9 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-editorial-label text-[#C58A3C]">
                  Conservation Permit
                </p>
                <h3 className="text-sub-heading text-[#14242D]">
                  ACAP — Annapurna Conservation Area Permit
                </h3>
                <p className="text-sm sm:text-base text-[#53616B] leading-[1.7]">
                  Required for all trekkers entering the Annapurna Sanctuary.
                  Fees support conservation, trail upkeep, and local community
                  infrastructure.
                </p>

                <div className="p-4 rounded-lg bg-white border border-[#E1E7EA] space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#53616B]">Foreign Nationals</span>
                    <strong className="text-[#14242D]">
                      NPR 3,000 (~$23 USD)
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#53616B]">SAARC Citizens</span>
                    <strong className="text-[#14242D]">
                      NPR 1,000 (~$8 USD)
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#53616B]">Children under 10</span>
                    <strong className="text-[#227255]">Free</strong>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm text-[#53616B] pt-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">Pokhara:</strong> Nepal
                      Tourism Board (NTB), Damside (Sun–Fri, 9 AM – 5 PM).
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">Kathmandu:</strong>{" "}
                      Nepal Tourism Board (NTB), Bhrikutimandap.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">Required:</strong>{" "}
                      Original passport and two passport-sized photos.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E1E7EA] text-xs text-[#53616B] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#C58A3C] shrink-0 mt-0.5" />
                <span>
                  Checkpoints at Birethanti, Chhomrong, and ABC inspect permits
                  strictly.
                </span>
              </div>
            </div>

            {/* TIMS Card */}
            <div className="p-7 sm:p-9 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-editorial-label text-[#C58A3C]">
                  Safety Registration
                </p>
                <h3 className="text-sub-heading text-[#14242D]">
                  TIMS — Trekkers&apos; Information Management System
                </h3>
                <p className="text-sm sm:text-base text-[#53616B] leading-[1.7]">
                  Records your trail itinerary, emergency contacts, and travel
                  insurance for rapid coordination in case of weather shifts or
                  evacuation.
                </p>

                <div className="p-4 rounded-lg bg-white border border-[#E1E7EA] space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#53616B]">Organized Trekker TIMS</span>
                    <strong className="text-[#14242D]">
                      NPR 2,000 (~$15 USD)
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#53616B]">SAARC National TIMS</span>
                    <strong className="text-[#14242D]">NPR 1,000</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#53616B]">Guideline</span>
                    <strong className="text-[#173B50]">
                      Licensed guide via registered agency
                    </strong>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm text-[#53616B] pt-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>Passport copy and valid Nepal tourist visa.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>Two passport-sized photographs.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      Insurance details covering high-altitude rescue up to
                      5,000m.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E1E7EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-[#53616B]">
                  Need help arranging permits before arriving in Pokhara?
                </span>
                <a
                  href="https://wa.me/9779846063557?text=Namaste!%20I%20need%20information%20and%20assistance%20with%20ACAP%20and%20TIMS%20permits%20for%20Annapurna%20Base%20Camp."
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-lg bg-[#227255] hover:bg-[#244C43] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Guides */}
            <div className="p-7 sm:p-9 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-editorial-label text-[#C58A3C]">
                  Certified Guides
                </p>
                <h3 className="text-sub-heading text-[#14242D]">
                  Licensed Himalayan Mountain Guides
                </h3>
                <p className="text-sm sm:text-base text-[#53616B] leading-[1.7]">
                  We arrange experienced local guides certified by the Nepal
                  Tourism Board and TAAN.
                </p>

                <div className="space-y-3 text-sm text-[#53616B] pt-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">
                        Trail &amp; Weather Navigation:
                      </strong>{" "}
                      Seasonal trail conditions, avalanche zones, and safe
                      crossings.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">
                        Altitude Monitoring:
                      </strong>{" "}
                      Daily pacing, hydration, and acclimatization support.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">
                        Lodge Coordination:
                      </strong>{" "}
                      Advance room reservations and cultural insights.
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-white border border-[#E1E7EA] flex items-center justify-between text-sm">
                <span className="text-[#53616B]">Standard Guide Rate</span>
                <strong className="text-[#14242D]">$25 – $35 / day</strong>
              </div>
            </div>

            {/* Porters */}
            <div className="p-7 sm:p-9 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-editorial-label text-[#C58A3C]">
                  Luggage Support
                </p>
                <h3 className="text-sub-heading text-[#14242D]">
                  Trustworthy Trail Porters
                </h3>
                <p className="text-sm sm:text-base text-[#53616B] leading-[1.7]">
                  Trek comfortably with a light daypack while experienced local
                  porters carry your main luggage safely.
                </p>

                <div className="space-y-3 text-sm text-[#53616B] pt-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">Capacity:</strong>{" "}
                      20–25 kg per porter (often shared between two trekkers).
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">
                        Ethical Standards:
                      </strong>{" "}
                      Fair wages, warm gear, proper footwear, and insurance.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#227255] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#14242D]">Pickup Points:</strong>{" "}
                      Pokhara, Nayapul, Birethanti, Siwai, or Ghandruk.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E1E7EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-[#53616B]">
                  <strong className="text-[#14242D] block">
                    Arrange a Guide or Porter
                  </strong>
                  <span>+977 9866060057 • +977 9844920552</span>
                </div>
                <a
                  href="https://wa.me/9779846063557?text=Namaste!%20I%20would%20like%20to%20arrange%20a%20licensed%20Guide%20and%20Porter%20for%20the%20Annapurna%20Base%20Camp%20trek."
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-lg bg-[#227255] hover:bg-[#244C43] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
