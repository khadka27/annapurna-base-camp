"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Maximize2,
  Mountain,
  Users,
  X,
} from "lucide-react";
import type { RoomItem } from "@/context/CmsContext";
import { getRoomSlug } from "@/lib/room-utils";
import { EASE } from "@/components/animations/motion-config";
import { FavoriteButton } from "./FavoriteButton";
import { extractBedType, formatShortDate } from "./rooms-utils";

interface RoomQuickViewProps {
  room: RoomItem | null;
  checkIn: string;
  checkOut: string;
  nights: number;
  isBookedForSelectedDates: boolean;
  saved: boolean;
  onToggleSave: (roomId: string) => void;
  onOpenLightbox: (room: RoomItem, imageIndex: number) => void;
  onBookNow: (room: RoomItem) => void;
  onClose: () => void;
}

export function RoomQuickView({
  room,
  checkIn,
  checkOut,
  nights,
  isBookedForSelectedDates,
  saved,
  onToggleSave,
  onOpenLightbox,
  onBookNow,
  onClose,
}: RoomQuickViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [room?.id]);

  useEffect(() => {
    if (!room) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [room, onClose]);

  const images =
    room && room.images.length > 0 ? room.images : ["/images/room-deluxe.jpg"];
  const clampedIdx = Math.min(activeImage, images.length - 1);
  const bedType = room ? extractBedType(room) : "";
  const isUnavailable =
    Boolean(room && !room.available) ||
    (nights > 0 && isBookedForSelectedDates);
  const totalPrice =
    room && nights > 0 ? room.pricePerNight * nights : null;

  return (
    <AnimatePresence>
      {room && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label={`${room.name} details`}
          className="fixed inset-0 z-[105] bg-[#0F141C]/55 backdrop-blur-sm flex items-center justify-center sm:p-5 md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full sm:h-auto sm:max-h-[90vh] max-w-[1060px] bg-white sm:rounded-[24px] shadow-[0_28px_70px_rgba(15,20,28,0.22)] overflow-hidden flex flex-col"
          >
            {/* Top Mobile/Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#E7E8EB] shrink-0">
              <div className="min-w-0 pr-4">
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#C49552]">
                  {room.category || "Accommodation"}
                </p>
                <h2 className="text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] text-[#0F141C] truncate">
                  {room.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <FavoriteButton
                  saved={saved}
                  onToggle={() => onToggleSave(room.id)}
                  roomName={room.name}
                  className="border border-[#E7E8EB] shadow-none"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close room details"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[#0F141C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                {/* Left Column: Gallery */}
                <div className="lg:col-span-6 lg:sticky lg:top-0">
                  <div className="relative aspect-[16/11] w-full rounded-[16px] overflow-hidden bg-[#F7F8FA]">
                    <img
                      src={images[clampedIdx]}
                      alt={`${room.name} — photo ${clampedIdx + 1}`}
                      className="w-full h-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => onOpenLightbox(room, clampedIdx)}
                      aria-label="Expand gallery to fullscreen"
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 hover:bg-white text-[#0F141C] px-3 py-2 text-[12.5px] font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      Fullscreen
                    </button>

                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImage(
                              (i) => (i - 1 + images.length) % images.length
                            )
                          }
                          aria-label="Previous room photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/92 hover:bg-white text-[#0F141C] shadow-sm transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImage((i) => (i + 1) % images.length)
                          }
                          aria-label="Next room photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/92 hover:bg-white text-[#0F141C] shadow-sm transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Thumbnails */}
                  {images.length > 1 && (
                    <div className="mt-3 grid grid-cols-4 sm:grid-cols-5 gap-2">
                      {images.map((src, idx) => (
                        <button
                          key={`${src}-${idx}`}
                          type="button"
                          onClick={() => setActiveImage(idx)}
                          aria-label={`Select photo ${idx + 1}`}
                          className={`aspect-[16/11] rounded-[10px] overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] ${
                            idx === clampedIdx
                              ? "border-[#1B2236] opacity-100"
                              : "border-transparent opacity-60 hover:opacity-90"
                          }`}
                        >
                          <img
                            src={src}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column: Specs, Amenities & Booking */}
                <div className="lg:col-span-6 space-y-6">
                  {/* Specs Bar */}
                  <div className="grid grid-cols-2 gap-3 rounded-[16px] bg-[#F7F8FA] border border-[#E7E8EB] p-4">
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#0F141C]">
                      <Users className="w-4 h-4 text-[#53616B] shrink-0" />
                      <span>
                        Up to {room.capacity}{" "}
                        {room.capacity === 1 ? "guest" : "guests"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#0F141C]">
                      <BedDouble className="w-4 h-4 text-[#53616B] shrink-0" />
                      <span>{bedType}</span>
                    </div>
                    {room.size && (
                      <div className="flex items-center gap-2.5 text-[13.5px] text-[#0F141C]">
                        <Maximize className="w-4 h-4 text-[#53616B] shrink-0" />
                        <span>{room.size}</span>
                      </div>
                    )}
                    {room.view && (
                      <div className="flex items-center gap-2.5 text-[13.5px] text-[#0F141C]">
                        <Mountain className="w-4 h-4 text-[#53616B] shrink-0" />
                        <span>{room.view}</span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-[14px] uppercase tracking-[0.12em] font-semibold text-[#0F141C] mb-2">
                      Room Overview
                    </h3>
                    <p className="text-[15px] leading-[1.7] text-[#53616B]">
                      {room.description}
                    </p>
                  </div>

                  {/* Full Amenities */}
                  {room.amenities.length > 0 && (
                    <div>
                      <h3 className="text-[14px] uppercase tracking-[0.12em] font-semibold text-[#0F141C] mb-3">
                        Amenities & Comforts
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {room.amenities.map((amenity) => (
                          <div
                            key={amenity}
                            className="flex items-center gap-2 text-[14px] text-[#53616B]"
                          >
                            <Check className="w-4 h-4 text-[#15805A] shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Selected Dates Summary & CTA (Desktop inside column) */}
                  <div className="hidden lg:block rounded-[18px] border border-[#E7E8EB] bg-[#F7F8FA] p-5">
                    <div className="flex items-end justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[28px] font-semibold tracking-[-0.03em] text-[#0F141C] tabular-nums">
                            ${room.pricePerNight}
                          </span>
                          <span className="text-[14px] text-[#53616B]">
                            / night
                          </span>
                        </div>
                        {totalPrice !== null ? (
                          <p className="text-[13px] font-medium text-[#15805A] mt-0.5 tabular-nums">
                            ${totalPrice} total · {formatShortDate(checkIn)} –{" "}
                            {formatShortDate(checkOut)} ({nights}{" "}
                            {nights === 1 ? "night" : "nights"})
                          </p>
                        ) : (
                          <p className="text-[13px] text-[#53616B] mt-0.5">
                            Instant reservation confirmation at Annapurna Base Camp
                          </p>
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-medium ${
                          isUnavailable
                            ? "bg-[#B93C3C]/10 text-[#B93C3C]"
                            : "bg-[#15805A]/10 text-[#15805A]"
                        }`}
                      >
                        {isUnavailable
                          ? "Booked for selected dates"
                          : nights > 0
                            ? "Available"
                            : "Available to check"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={isUnavailable}
                        onClick={() => {
                          onClose();
                          onBookNow(room);
                        }}
                        className="flex-1 inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] disabled:bg-[#E7E8EB] disabled:text-[#8B919B] disabled:cursor-not-allowed text-[14.5px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
                      >
                        {isUnavailable ? "Booked" : "Book Now"}
                      </button>

                      <Link
                        href={`/rooms/${getRoomSlug(room)}`}
                        onClick={onClose}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-5 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[14px] font-medium text-[#0F141C] transition-colors"
                      >
                        Full Page
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Full page link visible on tablet/mobile */}
                  <div className="lg:hidden pt-1">
                    <Link
                      href={`/rooms/${getRoomSlug(room)}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1B2236] underline underline-offset-4"
                    >
                      Open dedicated room page
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Bar for Mobile & Tablet */}
            <div className="lg:hidden border-t border-[#E7E8EB] bg-white px-5 py-3.5 flex items-center justify-between gap-4 shrink-0 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[22px] font-semibold tracking-[-0.025em] text-[#0F141C] tabular-nums">
                    ${room.pricePerNight}
                  </span>
                  <span className="text-[13px] text-[#53616B]">/ night</span>
                </div>
                {totalPrice !== null && (
                  <p className="text-[12px] font-medium text-[#15805A] tabular-nums">
                    ${totalPrice} total · {nights}{" "}
                    {nights === 1 ? "night" : "nights"}
                  </p>
                )}
              </div>

              <button
                type="button"
                disabled={isUnavailable}
                onClick={() => {
                  onClose();
                  onBookNow(room);
                }}
                className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] disabled:bg-[#E7E8EB] disabled:text-[#8B919B] disabled:cursor-not-allowed text-[14px] font-medium text-white transition-colors"
              >
                {isUnavailable ? "Booked" : "Book Now"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
