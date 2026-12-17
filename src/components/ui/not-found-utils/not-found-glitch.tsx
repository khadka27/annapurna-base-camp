"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/animations/motion-config";
import {
  NOT_FOUND_DEFAULTS,
  NotFoundActions,
  NotFoundStage,
  StatusBadgeIcon,
  type NotFoundProps,
} from "./not-found-shared";

export function NotFoundGlitch(props: NotFoundProps) {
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
    statusIcon = "compass",
    digest,
    className,
  } = props;

  const shouldReduceMotion = useReducedMotion();

  return (
    <NotFoundStage className={className}>
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E8EB] bg-[#F7F8FA] px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#53616B]">
          <StatusBadgeIcon statusIcon={statusIcon} />
          <span>{eyebrow}</span>
        </div>

        <div className="relative mt-5 inline-grid place-items-center select-none">
          {!shouldReduceMotion && (
            <>
              <motion.span
                aria-hidden="true"
                animate={{
                  x: [-2, 3, -1, 0],
                  opacity: [0.35, 0.55, 0.25, 0.35],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
                className="col-start-1 row-start-1 text-[clamp(84px,18vw,176px)] font-medium leading-[0.9] tracking-[-0.06em] text-[#C49552]/40 tabular-nums"
              >
                {code}
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{
                  x: [2, -3, 1, 0],
                  opacity: [0.3, 0.5, 0.2, 0.3],
                }}
                transition={{
                  duration: 3.1,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
                className="col-start-1 row-start-1 text-[clamp(84px,18vw,176px)] font-medium leading-[0.9] tracking-[-0.06em] text-[#2F6BFF]/30 tabular-nums"
              >
                {code}
              </motion.span>
            </>
          )}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, ease: EASE }}
            className="relative col-start-1 row-start-1 text-[clamp(84px,18vw,176px)] font-medium leading-[0.9] tracking-[-0.06em] text-[#0F141C] tabular-nums"
          >
            {code}
          </motion.span>
        </div>

        <h1 className="mt-4 text-[clamp(28px,4vw,46px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]">
          <span className="font-italic-accent font-semibold text-[#1B2236]">
            {title}
          </span>
        </h1>

        <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#53616B] max-w-[500px]">
          {description}
        </p>

        {digest && (
          <p className="mt-3 text-[12px] text-[#8B919B] tabular-nums">
            Reference ID: {digest}
          </p>
        )}

        <NotFoundActions
          homeLabel={homeLabel}
          homeHref={homeHref}
          browseLabel={browseLabel}
          browseHref={browseHref}
          retryLabel={retryLabel}
          onRetry={onRetry}
        />
      </div>
    </NotFoundStage>
  );
}
