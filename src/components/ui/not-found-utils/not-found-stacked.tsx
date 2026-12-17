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

export function NotFoundStacked(props: NotFoundProps) {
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

        <div className="relative mt-6 h-[150px] sm:h-[180px] flex items-center justify-center select-none">
          {[2, 1, 0].map((layer) => (
            <motion.span
              key={layer}
              initial={{ opacity: 0, y: 18 + layer * 10 }}
              animate={{
                opacity: layer === 0 ? 1 : layer === 1 ? 0.24 : 0.1,
                y: layer * -10,
                scale: 1 - layer * 0.04,
              }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.65,
                delay: shouldReduceMotion ? 0 : layer * 0.07,
                ease: EASE,
              }}
              aria-hidden={layer !== 0}
              className={`absolute text-[clamp(84px,17vw,170px)] font-medium leading-none tracking-[-0.055em] tabular-nums ${
                layer === 0 ? "text-[#0F141C]" : "text-[#1B2236]"
              }`}
            >
              {code}
            </motion.span>
          ))}
        </div>

        <h1 className="mt-2 text-[clamp(28px,4vw,46px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]">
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
