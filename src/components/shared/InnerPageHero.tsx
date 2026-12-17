"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { EASE } from "@/components/animations/motion-config";

export interface HeroBreadcrumb {
  label: string;
  href?: string;
}

interface InnerPageHeroProps {
  eyebrow: string;
  headingRegular: string;
  headingAccent: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  breadcrumbs: HeroBreadcrumb[];
  overlapBelow?: boolean;
  metaPill?: string;
}

export function InnerPageHero({
  eyebrow,
  headingRegular,
  headingAccent,
  description,
  imageSrc,
  imageAlt,
  breadcrumbs,
  overlapBelow = false,
  metaPill,
}: InnerPageHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-[#1B2236] flex items-end ${
        overlapBelow
          ? "min-h-[340px] md:h-[380px] lg:h-[420px] xl:h-[460px] pt-28 pb-16 sm:pb-20"
          : "min-h-[300px] md:h-[360px] lg:h-[410px] xl:h-[450px] pt-28 pb-10 sm:pb-12"
      }`}
    >
      {/* Parallax Background Image with Smooth 1.10 -> 1 Entrance */}
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.15, ease: EASE }}
          className="relative w-full h-full"
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* Subtle Directional Photographic Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(14,20,34,0.80) 0%, rgba(14,20,34,0.48) 54%, rgba(14,20,34,0.22) 100%), linear-gradient(180deg, rgba(14,20,34,0.38) 0%, rgba(14,20,34,0.12) 45%, rgba(14,20,34,0.68) 100%)",
        }}
      />

      {/* Editorial Foreground */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-white/75 mb-3"
        >
          <Link
            href="/"
            className="hover:text-white transition-colors min-h-[36px] inline-flex items-center"
          >
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-white/45" />
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-white transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <motion.p
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
              className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C49552] mb-2"
            >
              {eyebrow}
            </motion.p>

            {/* Mixed Typography Heading */}
            <h1 className="text-[clamp(38px,5.2vw,76px)] font-medium leading-[1.04] tracking-[-0.045em] text-white text-balance">
              <span className="block overflow-hidden">
                <motion.span
                  initial={
                    shouldReduceMotion ? { y: 0 } : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                  className="inline-block"
                >
                  {headingRegular}{" "}
                  <span className="font-italic-accent font-semibold">
                    {headingAccent}
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              className="mt-3 sm:mt-4 text-[16px] sm:text-[18px] leading-[1.6] text-white/85 max-w-[58ch] font-normal"
            >
              {description}
            </motion.p>
          </div>

          {metaPill && (
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: EASE }}
              className="shrink-0 inline-flex items-center rounded-full bg-white/12 backdrop-blur-md border border-white/20 px-4 py-2 text-[13px] font-medium text-white"
            >
              {metaPill}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
