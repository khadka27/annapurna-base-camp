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

export function NotFoundTerminal(props: NotFoundProps) {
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
    statusIcon = "server",
    digest,
    className,
  } = props;

  const shouldReduceMotion = useReducedMotion();

  const lines = [
    `> status: ${code}`,
    `> sanctuary: Annapurna Base Camp · 4,130 m`,
    `> notice: ${title}`,
    ...(digest ? [`> ref: ${digest}`] : []),
  ];

  return (
    <NotFoundStage className={className}>
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E8EB] bg-[#F7F8FA] px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#53616B]">
          <StatusBadgeIcon statusIcon={statusIcon} />
          <span>{eyebrow}</span>
        </div>

        {/* Clean Minimal Diagnostic Console Frame */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: EASE }}
          className="mt-6 w-full max-w-[540px] rounded-[20px] border border-[#E7E8EB] bg-[#0E1422] p-5 sm:p-6 text-left shadow-[0_20px_50px_-20px_rgba(14,20,34,0.3)]"
        >
          <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#C49552]" />
            </div>
            <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/55 tabular-nums">
              STATUS {code}
            </span>
          </div>

          <div className="space-y-1.5 font-mono text-[13px] leading-[1.6] text-white/85">
            {lines.map((line, idx) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.35,
                  delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.08,
                  ease: EASE,
                }}
                className={idx === 0 ? "text-[#E2B46D]" : "text-white/80"}
              >
                {line}
              </motion.p>
            ))}
          </div>
        </motion.div>

        <h1 className="mt-7 text-[clamp(28px,4vw,44px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]">
          <span className="font-italic-accent font-semibold text-[#1B2236]">
            {title}
          </span>
        </h1>

        <p className="mt-3.5 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#53616B] max-w-[500px]">
          {description}
        </p>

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
