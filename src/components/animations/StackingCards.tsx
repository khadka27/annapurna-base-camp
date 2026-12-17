"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { EASE, DURATIONS } from "./motion-config";

export interface StackingCardData {
  id: string;
  eyebrow: string;
  title: string;
  timing: string;
  description: string;
  image: string;
  imageAlt: string;
  highlight?: string;
}

interface StackingCardRowProps {
  card: StackingCardData;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  onSelect?: (card: StackingCardData) => void;
}

function DesktopStackCard({
  card,
  index,
  total,
  scrollYProgress,
  onSelect,
}: StackingCardRowProps) {
  const step = 1 / Math.max(1, total - 1);
  const start = index * step;
  const end = Math.min(1, start + step);
  const targetScale = 1 - (total - 1 - index) * 0.035;

  const scale = useTransform(scrollYProgress, [start, 1], [1, targetScale]);
  const yParallax = useTransform(scrollYProgress, [start, end], [0, -18]);
  const stickyTopPx = 104 + index * 22;

  return (
    <div
      className="sticky pb-8"
      style={{ top: `${stickyTopPx}px` }}
    >
      <motion.article
        style={{ scale }}
        className="origin-top rounded-[24px] border border-[#E7E8EB] bg-white shadow-[0_18px_50px_rgba(15,20,28,0.08)] overflow-hidden grid grid-cols-12 min-h-[430px]"
      >
        <div className="col-span-6 p-8 xl:p-11 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C49552]">
              <span>0{index + 1}</span>
              <span className="text-[#E7E8EB]">/</span>
              <span>{card.eyebrow}</span>
            </div>

            <h3 className="mt-4 text-[30px] xl:text-[36px] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.12] text-balance">
              {card.title}
            </h3>

            <p className="mt-4 text-[16px] leading-[1.7] text-[#53616B] max-w-[46ch]">
              {card.description}
            </p>
          </div>

          <div className="pt-6 border-t border-[#E7E8EB] flex items-center justify-between gap-4">
            <div>
              <p className="text-[12px] uppercase tracking-[0.12em] text-[#8B919B] font-medium">
                Daily Rhythm
              </p>
              <p className="text-[15px] font-medium text-[#0F141C] mt-0.5">
                {card.timing}
              </p>
            </div>

            {onSelect && (
              <button
                type="button"
                onClick={() => onSelect(card)}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors cursor-pointer"
              >
                Explore Details
              </button>
            )}
          </div>
        </div>

        <div className="col-span-6 relative overflow-hidden bg-[#F7F8FA]">
          <motion.img
            style={{ y: yParallax }}
            src={card.image}
            alt={card.imageAlt}
            className="w-full h-[112%] -mt-[4%] object-cover"
          />
          {card.highlight && (
            <span className="absolute bottom-5 right-5 inline-flex items-center rounded-full bg-white/92 backdrop-blur-sm px-3.5 py-1.5 text-[12.5px] font-medium text-[#0F141C]">
              {card.highlight}
            </span>
          )}
        </div>
      </motion.article>
    </div>
  );
}

interface StackingCardsProps {
  cards: StackingCardData[];
  onSelectCard?: (card: StackingCardData) => void;
  className?: string;
}

export function StackingCards({
  cards,
  onSelectCard,
  className = "",
}: StackingCardsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  if (cards.length === 0) return null;

  return (
    <div ref={containerRef} className={className}>
      {/* Desktop Sticky Stacking Cards */}
      {!shouldReduceMotion && (
        <div className="hidden lg:block space-y-8 pb-8">
          {cards.map((card, idx) => (
            <DesktopStackCard
              key={card.id}
              card={card}
              index={idx}
              total={cards.length}
              scrollYProgress={scrollYProgress}
              onSelect={onSelectCard}
            />
          ))}
        </div>
      )}

      {/* Mobile / Reduced Motion Clean Vertical Stack */}
      <div
        className={`${
          shouldReduceMotion ? "block" : "lg:hidden"
        } grid grid-cols-1 md:grid-cols-2 gap-6`}
      >
        {cards.map((card, idx) => (
          <motion.article
            key={card.id}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: DURATIONS.card, ease: EASE }}
            className="rounded-[20px] border border-[#E7E8EB] bg-white overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] bg-[#F7F8FA]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {card.highlight && (
                  <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium text-[#0F141C]">
                    {card.highlight}
                  </span>
                )}
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[11.5px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                  0{idx + 1} · {card.eyebrow}
                </p>
                <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.025em] text-[#0F141C]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#53616B]">
                  {card.description}
                </p>
              </div>
            </div>
            <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E7E8EB] flex items-center justify-between gap-3">
              <span className="text-[13.5px] font-medium text-[#0F141C]">
                {card.timing}
              </span>
              {onSelectCard && (
                <button
                  type="button"
                  onClick={() => onSelectCard(card)}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full border border-[#E7E8EB] text-[13px] font-medium text-[#0F141C] hover:border-[#0F141C] cursor-pointer"
                >
                  Details
                </button>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
