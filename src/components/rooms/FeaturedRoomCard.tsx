"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BedDouble, Check, Maximize, Mountain, Users } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";
import type { RoomCardCommonProps } from "./RoomCard";
import { RoomImageCarousel } from "./RoomImageCarousel";
import { extractBedType } from "./rooms-utils";

export function FeaturedRoomCard({
  room,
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
    : room.amenities.slice(0, 6);
  const extraCount = Math.max(0, room.amenities.length - 6);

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
          : { opacity: 0, y: 35, scale: 0.985 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="bg-white rounded-[24px] border border-[#E7E8EB] p-4 sm:p-6 lg:p-7 shadow-[0_14px_40px_rgba(15,20,28,0.05)] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-stretch"
    >
      {/* Left: ~55% Large Gallery */}
      <div className="lg:col-span-7">
        <RoomImageCarousel
          images={room.images}
          roomName={room.name}
          availabilityStatus={availabilityStatus}
          saved={saved}
          onToggleSave={() => onToggleSave()}
          onOpenLightbox={(idx) => onOpenLightbox(room, idx)}
          onOpenQuickView={() => onOpenQuickView(room)}
          aspectClass="aspect-[16/10] lg:h-full lg:min-h-[420px]"
        />
      </div>

      {/* Right: ~45% Editorial Room Details */}
      <div className="lg:col-span-5 flex flex-col justify-between py-1">
        <div>
          <p className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
            {room.category || "Sanctuary Suite"}
          </p>

          <h3 className="mt-2 text-[28px] sm:text-[34px] font-medium tracking-[-0.035em] text-[#0F141C] leading-[1.12]">
            {room.name}
          </h3>

          {/* Metadata Row */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-[#53616B]">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#8B919B]" />
              Up to {room.capacity} {room.capacity === 1 ? "guest" : "guests"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-[#8B919B]" />
              {bedType}
            </span>
            {room.size && (
              <span className="inline-flex items-center gap-1.5">
                <Maximize className="w-4 h-4 text-[#8B919B]" />
                {room.size}
              </span>
            )}
            {room.view && (
              <span className="inline-flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-[#8B919B]" />
                {room.view}
              </span>
            )}
          </div>

          <p className="mt-4 text-[15.5px] leading-[1.7] text-[#53616B]">
            {room.description}
          </p>

          {/* Key Amenities Grid */}
          {room.amenities.length > 0 && (
            <div className="mt-6">
              <p className="text-[12px] uppercase tracking-[0.12em] font-semibold text-[#0F141C] mb-3">
                Included Highlights
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {visibleAmenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 text-[13.5px] text-[#53616B]"
                  >
                    <Check className="w-4 h-4 text-[#15805A] shrink-0" />
                    <span className="truncate">{amenity}</span>
                  </div>
                ))}
              </div>
              {extraCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllAmenities((v) => !v)}
                  className="mt-2.5 text-[13px] font-medium text-[#0F141C] underline underline-offset-4 hover:text-[#1B2236] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] rounded"
                >
                  {showAllAmenities
                    ? "Show fewer highlights"
                    : `Show +${extraCount} more highlights`}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Pricing & Action Block */}
        <div className="mt-7 pt-5 border-t border-[#E7E8EB]">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-4">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[30px] font-semibold tracking-[-0.03em] text-[#0F141C] tabular-nums">
                  ${room.pricePerNight}
                </span>
                <span className="text-[14px] text-[#53616B]">/ night</span>
              </div>
              {totalPrice !== null ? (
                <p className="text-[13.5px] font-medium text-[#15805A] mt-0.5 tabular-nums">
                  ${totalPrice} total for {nights}{" "}
                  {nights === 1 ? "night" : "nights"}
                </p>
              ) : (
                <p className="text-[13px] text-[#8B919B] mt-0.5">
                  Taxes & warm bedding included
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onOpenQuickView(room)}
              className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[14.5px] font-medium text-[#0F141C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
            >
              View Details
            </button>
            <button
              type="button"
              disabled={isUnavailable}
              onClick={() => onBookNow(room)}
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] disabled:bg-[#E7E8EB] disabled:text-[#8B919B] disabled:cursor-not-allowed text-[14.5px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
            >
              {isUnavailable ? "Booked for Dates" : "Book Now"}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
