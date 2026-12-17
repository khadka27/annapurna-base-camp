"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { RoomItem, useCms } from "@/context/CmsContext";
import { getRoomSlug } from "@/lib/room-utils";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  BedDouble,
  Mountain,
  Check,
  ArrowUpRight,
} from "lucide-react";

interface RoomDetailsSheetProps {
  room: RoomItem | null;
  rooms: RoomItem[];
  onClose: () => void;
  onSelectRoom: (room: RoomItem) => void;
}

export function RoomDetailsSheet({
  room,
  rooms,
  onClose,
  onSelectRoom,
}: RoomDetailsSheetProps) {
  const { setSelectedRoomForBooking } = useCms();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!room) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [room, onClose]);

  const currentIdx = room ? rooms.findIndex((r) => r.id === room.id) : -1;
  const handlePrev = () => {
    if (currentIdx === -1 || rooms.length < 2) return;
    onSelectRoom(rooms[(currentIdx - 1 + rooms.length) % rooms.length]);
  };
  const handleNext = () => {
    if (currentIdx === -1 || rooms.length < 2) return;
    onSelectRoom(rooms[(currentIdx + 1) % rooms.length]);
  };

  return (
    <AnimatePresence>
      {room && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0E1422]/65 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={room.name}
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.97 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[980px] max-h-[92svh] md:max-h-[86vh] bg-white rounded-t-[26px] md:rounded-[28px] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Close & Prev/Next Controls */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close room details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0F141C] shadow-md flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left: Photography */}
            <div className="md:col-span-6 relative h-[240px] sm:h-[300px] md:h-auto min-h-[240px] bg-[#F3F4F6]">
              <img
                src={room.images?.[0] || "/images/Lodge-in-Annapurna-base-camp.jpg"}
                alt={room.name}
                className="w-full h-full object-cover"
              />
              {rooms.length > 1 && (
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous room"
                    className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F141C] flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next room"
                    className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F141C] flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Right: Scrollable Information */}
            <div className="md:col-span-6 flex flex-col justify-between max-h-[calc(92svh-240px)] md:max-h-[86vh] overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="space-y-5">
                <div className="flex items-center gap-3 text-xs font-medium">
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      room.available ? "text-[#227255]" : "text-[#B93C3C]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        room.available ? "bg-[#227255]" : "bg-[#B93C3C]"
                      }`}
                    />
                    {room.available ? "Available" : "Reserved"}
                  </span>
                  <span className="text-[#E7E8EB]">•</span>
                  <span className="text-[#8B919B]">
                    ${room.pricePerNight} / night
                  </span>
                </div>

                <h3 className="text-[28px] sm:text-[34px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0F141C]">
                  {room.name}
                </h3>

                <p className="text-[15px] text-[#272E3B] leading-[1.6]">
                  {room.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#E7E8EB] text-xs text-[#0F141C]">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#8B919B]" />
                    <span>Up to {room.capacity} Guests</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-[#8B919B]" />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mountain className="w-4 h-4 text-[#8B919B]" />
                    <span className="truncate">{room.view}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B919B]">
                    Included Amenities
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {room.amenities.slice(0, 6).map((a, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-[#272E3B]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#227255] shrink-0" />
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Actions */}
              <div className="pt-4 border-t border-[#E7E8EB] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sticky bottom-0 bg-white pb-1">
                <button
                  type="button"
                  onClick={() => {
                    const target = room;
                    onClose();
                    setSelectedRoomForBooking(target);
                  }}
                  className="flex-1 h-[48px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Book Room
                </button>
                <Link
                  href={`/rooms/${getRoomSlug(room)}`}
                  onClick={onClose}
                  className="h-[48px] px-5 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] text-[#0F141C] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View Full Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
