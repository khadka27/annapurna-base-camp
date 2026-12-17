"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/animations/motion-config";
import {
  NOT_FOUND_DEFAULTS,
  NotFoundActions,
  NotFoundStage,
  StatusBadgeIcon,
  type NotFoundProps,
} from "./not-found-shared";

export function NotFoundSpotlight(props: NotFoundProps) {
  const {
    code = NOT_FOUND_DEFAULTS.code,
    eyebrow = NOT_FOUND_DEFAULTS.eyebrow,
    title = NOT_FOUND_DEFAULTS.title,
    description = NOT_FOUND_DEFAULTS.description,
    homeLabel,
    homeHref,
    browseLabel,
    browseHref,
    retryLabel,
    onRetry,
    statusIcon = "wifi-off",
    digest,
    className,
  } = props;

  const shouldReduceMotion = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 40 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <NotFoundStage className={className}>
      <div
        onMouseMove={handleMove}
        className="relative rounded-[28px] border border-[#E7E8EB] bg-[#F7F8FA] px-6 sm:px-12 py-14 sm:py-20 flex flex-col items-center text-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(196, 149, 82, 0.16), transparent 68%)`,
          }}
        />

        <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#E7E8EB] bg-white px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#53616B]">
          <StatusBadgeIcon statusIcon={statusIcon} />
          <span>{eyebrow}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, ease: EASE }}
          className="relative z-10 mt-6 text-[clamp(64px,14vw,148px)] font-medium leading-[0.92] tracking-[-0.055em] text-[#0F141C] tabular-nums"
        >
          {code}
        </motion.div>

        <h1 className="relative z-10 mt-4 text-[clamp(26px,3.8vw,44px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.12]">
          <span className="font-italic-accent font-semibold text-[#1B2236]">
            {title}
          </span>
        </h1>

        <p className="relative z-10 mt-4 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#53616B] max-w-[490px]">
          {description}
        </p>

        {digest && (
          <p className="relative z-10 mt-3 text-[12px] text-[#8B919B] tabular-nums">
            Reference ID: {digest}
          </p>
        )}

        <div className="relative z-10 w-full sm:w-auto flex justify-center">
          <NotFoundActions
            homeLabel={homeLabel}
            homeHref={homeHref}
            browseLabel={browseLabel}
            browseHref={browseHref}
            retryLabel={retryLabel}
            onRetry={onRetry}
          />
        </div>
      </div>
    </NotFoundStage>
  );
}
