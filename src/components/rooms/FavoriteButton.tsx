"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

interface FavoriteButtonProps {
  saved: boolean;
  onToggle: (e: React.MouseEvent<HTMLButtonElement>) => void;
  roomName?: string;
  className?: string;
}

export function FavoriteButton({
  saved,
  onToggle,
  roomName,
  className = "",
}: FavoriteButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle(e);
      }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
      animate={
        prefersReducedMotion
          ? undefined
          : saved
            ? { scale: [1, 1.18, 1] }
            : { scale: 1 }
      }
      transition={{ duration: 0.25 }}
      aria-label={
        saved
          ? `Remove ${roomName ?? "room"} from saved rooms`
          : `Save ${roomName ?? "room"} to favorites`
      }
      aria-pressed={saved}
      className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/90 hover:bg-white text-[#0F141C] shadow-[0_2px_10px_rgba(15,20,28,0.14)] backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] ${className}`}
    >
      <Heart
        className={`w-[18px] h-[18px] transition-colors ${
          saved ? "fill-[#B93C3C] text-[#B93C3C]" : "text-[#0F141C]"
        }`}
        strokeWidth={1.8}
      />
    </motion.button>
  );
}
