"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BedDouble, Maximize, Mountain, Users } from "lucide-react";
import type { RoomItem } from "@/context/CmsContext";
import { EASE } from "@/components/animations/motion-config";
import { RoomImageCarousel } from "./RoomImageCarousel";
import { extractBedType } from "./rooms-utils";

export interface RoomCardCommonProps {
  room: RoomItem;
  index?: number;
  nights: number;
  isBookedForSelectedDates: boolean;
  saved: boolean;
  onToggleSave: () => void;
  onOpenQuickView: (room: RoomItem) => void;
  onOpenLightbox: (room: RoomItem, imageIndex: number) => void;
  onBookNow: (room: RoomItem) => void;
}

export function RoomCard({
  room,
  index = 0,
  nights,
  isBookedForSelectedDates,
  saved,
  onToggleSave,
  onOpenQuickView,
  onOpenLightbox,
  onBookNow,
}: RoomCardCommonProps) {
  const prefersReducedMotion = useReducedMotion();
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const bedType = extractBedType(room);
  const visibleAmenities = showAllAmenities
    ? room.amenities
    : room.amenities.slice(0, 4);
  const extraCount = Math.max(0, room.amenities.length - 4);

  const availabilityStatus: "Available" | "Booked" | "Check dates" =
    !room.available || (nights > 0 && isBookedForSelectedDates)
      ? "Booked"
      : nights > 0
        ? "Available"
        : "Check dates";

  const isUnavailable = availabilityStatus === "Booked";
  const totalPrice = nights > 0 ? room.pricePerNight * nights : null;

  return (
    <motion.article
      layout
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 35, scale: 0.98 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.32),
        ease: EASE,
      }}
      className="group flex flex-col justify-between bg-white rounded-[20px] border border-[#E7E8EB] p-4 sm:p-5 transition-all duration-300 hover:border-[#D0D4DC] hover:shadow-[0_14px_38px_rgba(15,20,28,0.06)]"
    >
      <div>
        <RoomImageCarousel
          images={room.images}
          roomName={room.name}
          availabilityStatus={availabilityStatus}
          saved={saved}
          onToggleSave={() => onToggleSave()}
          onOpenLightbox={(idx) => onOpenLightbox(room, idx)}
          onOpenQuickView={() => onOpenQuickView(room)}
        />

        <div className="pt-4 sm:pt-5">
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => onOpenQuickView(room)}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] rounded-md"
            >
              <h3 className="text-[20px] sm:text-[22px] font-medium tracking-[-0.025em] text-[#0F141C] group-hover:text-[#1B2236] transition-colors leading-snug">
                {room.name}
              </h3>
            </button>
          </div>

          {/* Metadata Specs */}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[13px] text-[#53616B]">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#8B919B]" />
              Up to {room.capacity} {room.capacity === 1 ? "guest" : "guests"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="w-3.5 h-3.5 text-[#8B919B]" />
              {bedType}
            </span>
            {room.size && (
              <span className="inline-flex items-center gap-1.5">
                <Maximize className="w-3.5 h-3.5 text-[#8B919B]" />
                {room.size}
              </span>
            )}
            {room.view && (
              <span className="inline-flex items-center gap-1.5">
                <Mountain className="w-3.5 h-3.5 text-[#8B919B]" />
                {room.view}
              </span>
            )}
          </div>

          {/* 2-line Description */}
          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#53616B] line-clamp-2">
            {room.description}
          </p>

          {/* Top 4 Amenities + "+N more" */}
          {room.amenities.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {visibleAmenities.map((amenity) => (
                <span
                  key={amenity}
                  className="inline-flex items-center rounded-full bg-[#F7F8FA] border border-[#E7E8EB] px-2.5 py-1 text-[12px] font-medium text-[#53616B]"
                >
                  {amenity}
                </span>
              ))}
              {extraCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllAmenities((v) => !v)}
                  className="inline-flex items-center rounded-full bg-white border border-[#E7E8EB] hover:border-[#0F141C] px-2.5 py-1 text-[12px] font-medium text-[#0F141C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
                >
                  {showAllAmenities ? "Show less" : `+${extraCount} more`}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Pricing & Actions Footer */}
      <div className="mt-5 pt-4 border-t border-[#E7E8EB] flex items-end justify-between gap-3 flex-wrap">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-[22px] font-semibold tracking-[-0.025em] text-[#0F141C] tabular-nums">
              ${room.pricePerNight}
            </span>
            <span className="text-[13px] text-[#53616B]">/ night</span>
          </div>
          {totalPrice !== null ? (
            <p className="text-[12.5px] font-medium text-[#15805A] mt-0.5 tabular-nums">
              ${totalPrice} total for {nights}{" "}
              {nights === 1 ? "night" : "nights"}
            </p>
          ) : (
            <p className="text-[12px] text-[#8B919B] mt-0.5">
              Select dates for stay total
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenQuickView(room)}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
          >
            View Details
          </button>

          <button
            type="button"
            disabled={isUnavailable}
            onClick={() => onBookNow(room)}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#1B2236] hover:bg-[#0F141C] disabled:bg-[#E7E8EB] disabled:text-[#8B919B] disabled:cursor-not-allowed text-[13.5px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
          >
            {isUnavailable ? "Booked" : "Book Now"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
