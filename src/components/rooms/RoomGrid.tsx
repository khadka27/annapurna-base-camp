"use client";

import React from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import type { BookingRecord, RoomItem } from "@/context/CmsContext";
import { FeaturedRoomCard } from "./FeaturedRoomCard";
import { RoomCard } from "./RoomCard";
import { RoomListCard } from "./RoomListCard";
import { isRoomBookedForDates, type ViewMode } from "./rooms-utils";

interface RoomGridProps {
  rooms: RoomItem[];
  bookings: BookingRecord[];
  view: ViewMode;
  checkIn: string;
  checkOut: string;
  nights: number;
  savedIds: string[];
  onToggleSave: (roomId: string) => void;
  onOpenQuickView: (room: RoomItem) => void;
  onOpenLightbox: (room: RoomItem, imageIndex: number) => void;
  onBookNow: (room: RoomItem) => void;
}

export function RoomGrid({
  rooms,
  bookings,
  view,
  checkIn,
  checkOut,
  nights,
  savedIds,
  onToggleSave,
  onOpenQuickView,
  onOpenLightbox,
  onBookNow,
}: RoomGridProps) {
  const hasDates = Boolean(checkIn && checkOut);
  const displayNights = hasDates ? nights : 0;

  // Single-room adaptive showcase so there is never an awkward empty half-grid
  if (rooms.length === 1) {
    const singleRoom = rooms[0];
    const booked = isRoomBookedForDates(
      singleRoom,
      bookings,
      checkIn,
      checkOut
    );

    return (
      <LayoutGroup>
        <div className="w-full">
          <FeaturedRoomCard
            key={singleRoom.id}
            room={singleRoom}
            index={0}
            nights={displayNights}
            isBookedForSelectedDates={booked}
            saved={savedIds.includes(singleRoom.id)}
            onToggleSave={() => onToggleSave(singleRoom.id)}
            onOpenQuickView={onOpenQuickView}
            onOpenLightbox={onOpenLightbox}
            onBookNow={onBookNow}
          />
        </div>
      </LayoutGroup>
    );
  }

  if (view === "list") {
    return (
      <LayoutGroup>
        <div className="flex flex-col gap-5">
          <AnimatePresence mode="popLayout">
            {rooms.map((room, index) => {
              const booked = isRoomBookedForDates(
                room,
                bookings,
                checkIn,
                checkOut
              );

              return (
                <RoomListCard
                  key={room.id}
                  room={room}
                  index={index}
                  nights={displayNights}
                  isBookedForSelectedDates={booked}
                  saved={savedIds.includes(room.id)}
                  onToggleSave={() => onToggleSave(room.id)}
                  onOpenQuickView={onOpenQuickView}
                  onOpenLightbox={onOpenLightbox}
                  onBookNow={onBookNow}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    );
  }

  const gridColumnsClass =
    rooms.length === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <LayoutGroup>
      <div className={`grid ${gridColumnsClass} gap-6 lg:gap-7`}>
        <AnimatePresence mode="popLayout">
          {rooms.map((room, index) => {
            const booked = isRoomBookedForDates(
              room,
              bookings,
              checkIn,
              checkOut
            );

            return (
              <RoomCard
                key={room.id}
                room={room}
                index={index}
                nights={displayNights}
                isBookedForSelectedDates={booked}
                saved={savedIds.includes(room.id)}
                onToggleSave={() => onToggleSave(room.id)}
                onOpenQuickView={onOpenQuickView}
                onOpenLightbox={onOpenLightbox}
                onBookNow={onBookNow}
              />
            );
          })}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
