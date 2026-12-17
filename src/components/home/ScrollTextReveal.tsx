"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue,
} from "framer-motion";
import { ImageReveal } from "@/components/animations/ImageReveal";

const STATEMENT =
  "At 4,130 metres above sea level, Annapurna Guest House welcomes trekkers with warm rooms, freshly prepared meals and the quiet beauty of the Himalayas.";

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.3, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className="inline-block mr-[0.26em] text-[#0F141C]"
    >
      {word}
    </motion.span>
  );
}

export function ScrollTextReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = STATEMENT.split(" ");

  return (
    <section
      id="welcome"
      ref={containerRef}
      className="py-20 sm:py-28 lg:py-36 bg-white"
    >
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#1B2236] text-white text-[12px] font-medium tracking-[0.12em] uppercase">
              About Us
            </span>

            {/* Accompanying Guesthouse Photograph with Vertical Image Mask */}
            <ImageReveal
              direction="up"
              className="rounded-[24px] aspect-[4/3] bg-[#F3F4F6]"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/images/Lodge-in-Annapurna-base-camp.jpg"
                  alt="Annapurna Guest House at 4,130m"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          <div className="lg:col-span-8 lg:pt-4">
            <p
              className="max-w-[660px] font-medium tracking-[-0.025em] leading-[1.4]"
              style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}
            >
              {shouldReduceMotion
                ? STATEMENT
                : words.map((word, idx) => {
                    const start = idx / words.length;
                    const end = start + 1 / words.length;
                    return (
                      <Word
                        key={idx}
                        word={word}
                        progress={scrollYProgress}
                        range={[start, end]}
                      />
                    );
                  })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
