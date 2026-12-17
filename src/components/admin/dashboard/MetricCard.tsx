"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: number;
  format?: "currency" | "number" | "percent";
  subtitle?: string;
  icon: LucideIcon;
  index?: number;
  tone?: "default" | "success" | "warning" | "accent";
}

export function MetricCard({
  label,
  value,
  format = "number",
  subtitle,
  icon: Icon,
  index = 0,
  tone = "default",
}: MetricCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [animatedVal, setAnimatedVal] = useState(value);
  const prevValRef = useRef<number | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      setAnimatedVal(value);
      prevValRef.current = value;
      return;
    }
    const startVal = prevValRef.current ?? 0;
    prevValRef.current = value;
    const duration = 550;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setAnimatedVal(startVal + (value - startVal) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setAnimatedVal(value);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, shouldReduceMotion]);

  const formatted =
    format === "currency"
      ? `$${animatedVal.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`
      : format === "percent"
        ? `${Math.round(animatedVal)}%`
        : Math.round(animatedVal).toLocaleString("en-US");

  const valueColor =
    tone === "success"
      ? "text-[var(--adm-success)]"
      : tone === "warning"
        ? "text-[var(--adm-warning)]"
        : tone === "accent"
          ? "text-[var(--adm-accent)]"
          : "text-[var(--adm-text)]";

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-5 transition-shadow duration-200 hover:shadow-[0_6px_18px_rgba(17,24,39,0.05)] flex flex-col justify-between gap-3"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-medium text-[var(--adm-muted)]">
          {label}
        </span>
        <span className="w-8 h-8 rounded-[8px] bg-[var(--adm-subtle)] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)] shrink-0">
          <Icon className="w-4 h-4" strokeWidth={1.8} />
        </span>
      </div>

      <div>
        <p
          className={`text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] tabular-nums leading-none ${valueColor}`}
        >
          {formatted}
        </p>
        {subtitle && (
          <p className="mt-2 text-[12.5px] text-[var(--adm-muted)] truncate">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
