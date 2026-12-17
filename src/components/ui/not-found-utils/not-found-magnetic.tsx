"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { EASE } from "@/components/animations/motion-config";
import {
  NOT_FOUND_DEFAULTS,
  NotFoundActions,
  NotFoundStage,
  StatusBadgeIcon,
  type NotFoundProps,
} from "./not-found-shared";

export function NotFoundMagnetic(props: NotFoundProps) {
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

  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 170, damping: 20, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 170, damping: 20, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 34;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 22;
    rawX.set(dx);
    rawY.set(dy);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <NotFoundStage className={className}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="flex flex-col items-center text-center select-none"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E7E8EB] bg-[#F7F8FA] px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#53616B]"
        >
          <StatusBadgeIcon statusIcon={statusIcon} />
          <span>{eyebrow}</span>
        </motion.div>

        <motion.div
          style={shouldReduceMotion ? undefined : { x, y }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.7,
            ease: EASE,
          }}
          className="mt-5 text-[clamp(84px,18vw,184px)] font-medium leading-[0.9] tracking-[-0.06em] text-[#0F141C] tabular-nums will-change-transform"
        >
          {code}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.6,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: EASE,
          }}
          className="mt-4 text-[clamp(28px,4vw,48px)] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.1]"
        >
          <span className="font-italic-accent font-semibold text-[#1B2236]">
            {title}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.55,
            delay: shouldReduceMotion ? 0 : 0.14,
            ease: EASE,
          }}
          className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#53616B] max-w-[500px]"
        >
          {description}
        </motion.p>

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
