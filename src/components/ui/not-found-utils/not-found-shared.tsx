"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  RefreshCw,
  ServerCrash,
  WifiOff,
} from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

export interface NotFoundProps {
  code?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  homeLabel?: string;
  homeHref?: string;
  browseLabel?: string;
  browseHref?: string;
  retryLabel?: string;
  onRetry?: () => void;
  statusIcon?: "compass" | "server" | "wifi-off";
  digest?: string;
  className?: string;
}

export const NOT_FOUND_DEFAULTS: Required<
  Pick<
    NotFoundProps,
    | "code"
    | "eyebrow"
    | "title"
    | "description"
    | "homeLabel"
    | "homeHref"
    | "browseLabel"
    | "browseHref"
  >
> = {
  code: "404",
  eyebrow: "Annapurna Sanctuary · 4,130 m",
  title: "Trail Marker Not Found",
  description:
    "The page or trail route you requested has moved or does not exist. Let us guide you back to Annapurna Guest House.",
  homeLabel: "Back to Home",
  homeHref: "/",
  browseLabel: "Explore Rooms",
  browseHref: "/rooms",
};

export function NotFoundStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative isolate w-full min-h-[78svh] flex items-center justify-center overflow-hidden bg-background text-foreground px-5 sm:px-8 pt-28 pb-20 sm:pt-32 sm:pb-24 ${className}`}
    >
      {/* Subtle Topographic Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(196, 149, 82, 0.08) 0%, transparent 58%)",
        }}
      />
      <div className="w-full max-w-[920px] mx-auto">{children}</div>
    </section>
  );
}

export function StatusBadgeIcon({
  statusIcon = "compass",
}: {
  statusIcon?: NotFoundProps["statusIcon"];
}) {
  if (statusIcon === "server") {
    return <ServerCrash className="w-3.5 h-3.5 text-[#B93C3C]" />;
  }
  if (statusIcon === "wifi-off") {
    return <WifiOff className="w-3.5 h-3.5 text-[#C49552]" />;
  }
  return <Compass className="w-3.5 h-3.5 text-[#C49552]" />;
}

export function NotFoundActions({
  homeLabel = NOT_FOUND_DEFAULTS.homeLabel,
  homeHref = NOT_FOUND_DEFAULTS.homeHref,
  browseLabel = NOT_FOUND_DEFAULTS.browseLabel,
  browseHref = NOT_FOUND_DEFAULTS.browseHref,
  retryLabel = "Try Again",
  onRetry,
}: Pick<
  NotFoundProps,
  | "homeLabel"
  | "homeHref"
  | "browseLabel"
  | "browseHref"
  | "retryLabel"
  | "onRetry"
>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.5,
        delay: shouldReduceMotion ? 0 : 0.18,
        ease: EASE,
      }}
      className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto"
    >
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{retryLabel}</span>
        </button>
      ) : (
        <Link
          href={homeHref}
          className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{homeLabel}</span>
        </Link>
      )}

      {onRetry ? (
        <Link
          href={homeHref}
          className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full border border-[#E7E8EB] bg-white hover:border-[#1B2236] text-[#0F141C] text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4 text-[#53616B]" />
          <span>{homeLabel}</span>
        </Link>
      ) : (
        <Link
          href={browseHref}
          className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full border border-[#E7E8EB] bg-white hover:border-[#1B2236] text-[#0F141C] text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
        >
          <span>{browseLabel}</span>
          <ArrowUpRight className="w-4 h-4 text-[#53616B]" />
        </Link>
      )}
    </motion.div>
  );
}
