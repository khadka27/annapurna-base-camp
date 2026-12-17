"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  Check,
  ChevronRight,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

export function ContactHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [copiedPhone, setCopiedPhone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.7,
  });

  const primaryImageY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * 36
  );
  const secondaryInsetY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * -44
  );
  const leftColumnY = useTransform(smoothScroll, (v) =>
    shouldReduceMotion ? 0 : v * -24
  );

  const scrollToForm = useCallback(() => {
    const target =
      document.getElementById("contact-form") ||
      document.getElementById("contact-channels");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCopyPhone = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("+977 9866060057");
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full bg-white text-[#0F141C] overflow-x-clip border-b border-[#E7E8EB] pt-[104px] sm:pt-[116px] lg:pt-[124px] pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 sm:gap-12 lg:gap-12 xl:gap-16">
          {/* Left 48%: Editorial Typography + Direct Reception Index */}
          <motion.div
            style={{ y: leftColumnY }}
            className="w-full lg:w-[48%] flex flex-col items-start min-w-0"
          >
            <motion.nav
              aria-label="Breadcrumb"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.45,
                ease: EASE,
              }}
              className="flex items-center gap-1.5 text-[12.5px] sm:text-[13px] text-[#64707D]"
            >
              <Link href="/" className="hover:text-[#0F141C] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#8B919B]" />
              <span className="font-medium text-[#0F141C]">Contact</span>
            </motion.nav>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.06,
                ease: EASE,
              }}
              className="mt-4 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.18em] text-[#C49552]"
            >
              Guesthouse Reception • 4,130 Metres
            </motion.p>

            <h1 className="mt-3 text-[clamp(44px,11vw,62px)] sm:text-[clamp(52px,6vw,96px)] font-medium leading-[1.02] tracking-[-0.045em] text-[#0F141C]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: shouldReduceMotion ? 0 : "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.65,
                    delay: shouldReduceMotion ? 0 : 0.1,
                    ease: EASE,
                  }}
                >
                  Let&apos;s Plan
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block font-italic-accent font-semibold text-[#1B2236]"
                  initial={{ y: shouldReduceMotion ? 0 : "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.7,
                    delay: shouldReduceMotion ? 0 : 0.16,
                    ease: EASE,
                  }}
                >
                  Your Stay.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.22,
                ease: EASE,
              }}
              className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#53616B] max-w-[480px]"
            >
              Reach our hosts directly for room reservations, trekking guide
              support, trail updates, or emergency altitude assistance at 4,130
              metres.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: EASE,
              }}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
              >
                <span>Send a Message</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href="https://wa.me/9779846063557"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full border border-[#E7E8EB] bg-white hover:border-[#1B2236] text-[#0F141C] text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4 text-[#15805A]" />
                <span>WhatsApp Desk</span>
              </a>
            </motion.div>

            {/* Hairline Concierge Quick-Reference Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.34,
                ease: EASE,
              }}
              className="mt-8 sm:mt-10 w-full border-t border-[#E7E8EB] divide-y divide-[#E7E8EB]"
            >
              {/* Reception Line */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-[#8B919B] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                      24/7 Reception Desk
                    </p>
                    <a
                      href="tel:+9779866060057"
                      className="text-[14.5px] font-medium text-[#0F141C] hover:text-[#1B2236] tabular-nums truncate block"
                    >
                      +977 9866060057
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy reception phone number"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-full border border-[#E7E8EB] hover:border-[#0F141C] text-[12px] font-medium text-[#0F141C] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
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

              {/* Email */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#8B919B] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                      Direct Email
                    </p>
                    <a
                      href="mailto:info@abc-annapurnaguesthouse.com"
                      className="text-[14.5px] font-medium text-[#0F141C] hover:text-[#C49552] transition-colors truncate block"
                    >
                      info@abc-annapurnaguesthouse.com
                    </a>
                  </div>
                </div>
                <span className="hidden sm:inline text-[12px] text-[#53616B] shrink-0">
                  Replies within ~2 hrs
                </span>
              </div>

              {/* Sanctuary Location */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <MapPin className="w-4 h-4 text-[#8B919B] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                      Coordinates &amp; Elevation
                    </p>
                    <p className="text-[14.5px] font-medium text-[#0F141C] truncate">
                      28.5300° N, 83.8780° E · 4,130 m
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline text-[12px] text-[#53616B] shrink-0">
                  Kaski, Nepal
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right 52%: Layered Authentic Guesthouse Architecture Frame */}
          <div className="w-full lg:w-[52%] min-w-0">
            <div className="relative lg:pl-8 xl:pl-10 pb-6 sm:pb-10 lg:pb-12">
              {/* Main Courtyard & Mountain Sanctuary Frame */}
              <motion.div
                style={{ y: primaryImageY }}
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.85,
                  delay: shouldReduceMotion ? 0 : 0.14,
                  ease: EASE,
                }}
                className="relative aspect-[5/4] sm:aspect-[14/11] w-full rounded-[24px] overflow-hidden bg-[#F2F3F5] shadow-[0_24px_60px_-24px_rgba(15,20,28,0.18)] will-change-transform"
              >
                <motion.div
                  initial={{ scale: shouldReduceMotion ? 1 : 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 1.0,
                    delay: shouldReduceMotion ? 0 : 0.14,
                    ease: EASE,
                  }}
                  className="relative w-full h-full"
                >
                  <Image
                    src="/images/gallery/guest-house-lodge-patio.jpg"
                    alt="Annapurna Guest House courtyard patio surrounded by Himalayan peaks"
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </motion.div>

              {/* Secondary Overlapping Architectural Inset (Carved Sanctuary Signboard) */}
              <motion.div
                style={{ y: secondaryInsetY }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.7,
                  delay: shouldReduceMotion ? 0 : 0.35,
                  ease: EASE,
                }}
                className="hidden sm:block relative sm:absolute sm:left-0 sm:bottom-0 w-[210px] md:w-[236px] xl:w-[260px] aspect-[4/3] rounded-[18px] overflow-hidden border-[5px] border-white bg-[#F2F3F5] shadow-[0_18px_40px_-14px_rgba(15,20,28,0.22)] will-change-transform"
              >
                <Image
                  src="/images/gallery/annapurna-guest-house-wooden-signboard.jpg"
                  alt="Official carved signboard at Annapurna Guest House, 4,130m"
                  fill
                  sizes="260px"
                  className="object-cover object-center"
                />
              </motion.div>

              {/* Quiet Editorial Photo Caption aligned to bottom-right */}
              <div className="mt-3 sm:mt-4 flex items-center justify-end gap-3 text-[12.5px] text-[#53616B]">
                <span className="text-[#C49552] font-semibold">4,130 m</span>
                <span aria-hidden="true" className="text-[#E7E8EB]">
                  •
                </span>
                <span>Annapurna Sanctuary Courtyard &amp; Reception</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
