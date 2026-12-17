"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ChevronRight } from "lucide-react";
import { EASE, useResponsiveMotion } from "@/components/animations/motion-config";

export function RoomsHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[290px] sm:h-[340px] lg:h-[400px] xl:h-[440px] flex items-end overflow-hidden bg-[#1B2236] pt-24 pb-16 sm:pb-20"
    >
      {/* Background Photograph with 1.08 -> 1 Entrance & Subtle Parallax */}
      <motion.div
        style={{ y: shouldReduceMotion || isMobile ? 0 : bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/Lodge-in-Annapurna-base-camp.jpg"
            alt="Annapurna Guest House rooms beneath Himalayan peaks at 4,130 metres"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_38%] brightness-105"
          />
        </motion.div>
      </motion.div>

      {/* Directional Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,20,30,0.68) 0%, rgba(10,20,30,0.34) 55%, rgba(10,20,30,0.12) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 space-y-3">
        <motion.nav
          aria-label="Breadcrumb"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-1.5 text-xs sm:text-sm text-white/80"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/50" />
          <span className="text-white font-medium">Rooms</span>
        </motion.nav>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#C49552]"
        >
          Accommodation
        </motion.p>

        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
          className="text-[clamp(38px,5.2vw,76px)] font-medium leading-[1.04] tracking-[-0.045em] text-white"
        >
          Find Your{" "}
          <span className="font-italic-accent font-semibold">
            Perfect Stay.
          </span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: EASE }}
          className="text-[15px] sm:text-[17px] text-white/85 max-w-[520px] leading-[1.6]"
        >
          Rest, recharge and wake up to Himalayan views at 4,130 metres.
        </motion.p>
      </div>
    </section>
  );
}
