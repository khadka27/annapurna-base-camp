"use client";

import React, { useState } from "react";
import {
  Check,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { ContactFormClient } from "@/app/contact/ContactFormClient";

export function ContactExperience() {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(
    null
  );

  const handleCopy = async (text: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((curr) => (curr === field ? null : curr));
      }, 2000);
    } catch {
      // Clipboard unsupported
    }
  };

  return (
    <div className="bg-white text-[#0F141C]">
      {/* Main Split Section: Left 45% Contact Details / Right 55% Interactive Form */}
      <section
        id="contact-channels"
        className="scroll-mt-24 w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 sm:py-20 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 45% (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <TextReveal>
              <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
                Direct Channels
              </p>
              <h2 className="mt-2.5 text-[clamp(28px,3.8vw,44px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1] text-balance">
                Speak With{" "}
                <span className="font-italic-accent font-semibold">
                  Our Hosts.
                </span>
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#53616B] max-w-[46ch]">
                Whether you are organizing trek dates from Pokhara or already
                on the Sanctuary trail, our reception desk responds promptly.
              </p>
            </TextReveal>

            {/* Primary Phone, WhatsApp, Email & Location */}
            <ScrollReveal delay={0.08}>
              <div className="space-y-6 pt-6 border-t border-[#E7E8EB]">
                {/* Phone */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] flex items-center justify-center text-[#1B2236] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="text-[14.5px] space-y-1">
                      <p className="font-semibold text-[#0F141C]">
                        Telephone &amp; Reception
                      </p>
                      <a
                        href="tel:+9779866060057"
                        className="block text-[#53616B] hover:text-[#0F141C] transition-colors"
                      >
                        +977 9866060057 (Main Contact)
                      </a>
                      <a
                        href="tel:+9779844920552"
                        className="block text-[#53616B] hover:text-[#0F141C] transition-colors"
                      >
                        +977 9844920552 (Reception)
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy("+977 9866060057", "phone")}
                    aria-label="Copy main telephone number"
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[12px] font-medium text-[#0F141C] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15805A]" />
                        <span className="text-[#15805A]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8B919B]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] flex items-center justify-center text-[#15805A] shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="text-[14.5px] space-y-1">
                    <p className="font-semibold text-[#0F141C]">WhatsApp</p>
                    <a
                      href="https://wa.me/9779846063557"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#15805A] font-medium hover:underline underline-offset-4"
                    >
                      <span>+977 9846063557</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <p className="text-[12.5px] text-[#8B919B]">
                      Instant replies for trail updates &amp; bookings
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] flex items-center justify-center text-[#1B2236] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-[14.5px] space-y-1 min-w-0">
                      <p className="font-semibold text-[#0F141C]">Email</p>
                      <a
                        href="mailto:info@abc-annapurnaguesthouse.com"
                        className="block text-[#53616B] hover:text-[#0F141C] transition-colors break-all"
                      >
                        info@abc-annapurnaguesthouse.com
                      </a>
                      <p className="text-[12.5px] text-[#8B919B]">
                        Typical response within 2 hours
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("info@abc-annapurnaguesthouse.com", "email")
                    }
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[12px] font-medium text-[#0F141C] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15805A]" />
                        <span className="text-[#15805A]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8B919B]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location & Instagram */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F7F8FA] border border-[#E7E8EB] flex items-center justify-center text-[#1B2236] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="text-[14.5px] space-y-1">
                    <p className="font-semibold text-[#0F141C]">Location</p>
                    <p className="text-[#53616B]">
                      Annapurna Base Camp (4,130 m), Ghandruk / Kaski District,
                      Nepal
                    </p>
                    <a
                      href="https://www.instagram.com/annapurna_guest_house/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-[13.5px] font-medium text-[#1B2236] hover:text-[#C49552] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Instagram · @annapurna_guest_house</span>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Operating Hours & Altitude Emergency Box */}
            <ScrollReveal delay={0.14} className="space-y-4">
              <div className="p-6 rounded-[20px] bg-[#F7F8FA] border border-[#E7E8EB] space-y-3.5">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0F141C]">
                  <Clock className="w-4 h-4 text-[#C49552]" />
                  <span>Operating Hours</span>
                </div>
                <ul className="text-[14px] space-y-2.5 text-[#53616B]">
                  <li className="flex justify-between border-b border-[#E7E8EB] pb-2">
                    <span>Front Desk</span>
                    <span className="text-[#0F141C] font-medium">24 Hours</span>
                  </li>
                  <li className="flex justify-between border-b border-[#E7E8EB] pb-2">
                    <span>Dining Hall</span>
                    <span className="text-[#0F141C] font-medium">
                      5:00 AM – 9:30 PM
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>Satellite Phone Desk</span>
                    <span className="text-[#0F141C] font-medium">
                      6:00 AM – 9:00 PM
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-[20px] bg-[#0E1422] text-white space-y-2.5">
                <div className="flex items-center gap-2 text-[#C49552] text-[13.5px] font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Altitude Emergency Liaison</span>
                </div>
                <p className="text-[13.5px] text-white/75 leading-[1.65]">
                  Equipped with emergency radio communication and direct
                  liaison with Pokhara rescue services for urgent medical
                  evacuation.
                </p>
                <p className="text-[14px] font-medium text-white pt-1">
                  Emergency Line:{" "}
                  <a
                    href="tel:+9779801234567"
                    className="underline underline-offset-4 hover:text-[#C49552]"
                  >
                    +977 9801234567
                  </a>
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right 55% (7 columns): Premium Contact Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div
              id="contact-form"
              className="scroll-mt-28 bg-[#F7F8FA] p-6 sm:p-9 lg:p-10 rounded-[24px] border border-[#E7E8EB] space-y-6"
            >
              <div className="space-y-1.5 border-b border-[#E7E8EB] pb-5">
                <p className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                  Direct Inquiry
                </p>
                <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.03em] text-[#0F141C]">
                  Send a Message to{" "}
                  <span className="font-italic-accent font-semibold">
                    Base Camp.
                  </span>
                </h3>
                <p className="text-[14.5px] text-[#53616B]">
                  Share your planned trek dates, room preference, or questions
                  and our team will reply promptly.
                </p>
              </div>

              <ContactFormClient />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Lazy-Loaded Sanctuary Location & Directions Map */}
      <section className="w-full bg-[#F7F8FA] border-t border-[#E7E8EB] py-14 sm:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C49552]">
                  Trail Location
                </p>
                <h2 className="text-[clamp(28px,3.6vw,42px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.12]">
                  Finding Us at{" "}
                  <span className="font-italic-accent font-semibold">
                    4,130 Metres.
                  </span>
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#53616B]">
                  Annapurna Guest House sits inside the Annapurna Sanctuary
                  amphitheater above Machhapuchhre Base Camp (MBC) in Kaski
                  District, Nepal.
                </p>

                <div className="rounded-[18px] bg-white border border-[#E7E8EB] p-5 space-y-3 text-[14px]">
                  <div className="flex items-start gap-2.5">
                    <Compass className="w-4 h-4 text-[#C49552] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#0F141C]">
                        Standard Trail Approach
                      </p>
                      <p className="text-[#53616B] mt-0.5">
                        Pokhara (820 m) → Nayapul → Chhomrong (2,170 m) → Dovan →
                        Deurali → MBC (3,700 m) → Annapurna Base Camp (4,130 m)
                      </p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#E7E8EB] flex items-center justify-between text-[13px] text-[#53616B]">
                    <span>Coordinates</span>
                    <span className="font-medium text-[#0F141C] tabular-nums">
                      28.5300° N, 83.8780° E
                    </span>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=28.5300,83.8780"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[14px] font-medium text-white transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full rounded-[22px] overflow-hidden border border-[#E7E8EB] bg-white shadow-[0_12px_36px_rgba(15,20,28,0.05)]">
                  <iframe
                    title="Annapurna Guest House location at Annapurna Base Camp"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=83.8400%2C28.5000%2C83.9160%2C28.5600&layer=mapnik&marker=28.5300%2C83.8780"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
