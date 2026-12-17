import type { BookingRecord, RoomItem } from "@/context/CmsContext";
import { isRoomBookedForDates } from "../rooms-utils";

export interface RoomHeroSlide {
  key: string;
  image: string;
  room: RoomItem | null;
  name: string;
  subtitle: string;
  pricePerNight: number | null;
  capacity: number | null;
  size: string;
  photoLabel?: string;
}

export interface VerifiedRoomStats {
  totalRooms: number;
  availableRooms: number;
  minPrice: number | null;
  maxCapacity: number;
}

const FALLBACK_HERO_IMAGE = "/images/Lodge-in-Annapurna-base-camp.jpg";

/**
 * Normalizes real rooms data into slides for the /rooms hero showcase.
 * - Multiple rooms: one flagship slide per real room.
 * - Single room: expands all of that room's photographs instead of duplicating cards.
 */
export function buildRoomHeroSlides(rooms: RoomItem[]): RoomHeroSlide[] {
  if (!rooms || rooms.length === 0) {
    return [
      {
        key: "sanctuary-fallback",
        image: FALLBACK_HERO_IMAGE,
        room: null,
        name: "Annapurna Guest House",
        subtitle: "Warm Himalayan Sanctuary • 4,130 Metres",
        pricePerNight: null,
        capacity: null,
        size: "",
      },
    ];
  }

  if (rooms.length === 1) {
    const single = rooms[0];
    const imgs =
      single.images && single.images.length > 0
        ? single.images
        : [FALLBACK_HERO_IMAGE];

    return imgs.map((image, idx) => ({
      key: `${single.id}-photo-${idx}`,
      image,
      room: single,
      name: single.name,
      subtitle: single.view || "Annapurna Base Camp • 4,130m",
      pricePerNight: single.pricePerNight,
      capacity: single.capacity,
      size: single.size,
      photoLabel: imgs.length > 1 ? `View ${idx + 1} of ${imgs.length}` : undefined,
    }));
  }

  return rooms.map((room, idx) => {
    const primaryImage =
      room.images && room.images.length > 0 && room.images[0]
        ? room.images[0]
        : FALLBACK_HERO_IMAGE;

    return {
      key: `${room.id}-${idx}`,
      image: primaryImage,
      room,
      name: room.name,
      subtitle: room.view || "Annapurna Base Camp • 4,130m",
      pricePerNight: room.pricePerNight,
      capacity: room.capacity,
      size: room.size,
    };
  });
}

export function computeVerifiedRoomStats(
  rooms: RoomItem[],
  bookings: BookingRecord[],
  checkIn?: string,
  checkOut?: string
): VerifiedRoomStats {
  if (!rooms || rooms.length === 0) {
    return {
      totalRooms: 0,
      availableRooms: 0,
      minPrice: null,
      maxCapacity: 2,
    };
  }

  let availableRooms = 0;
  let minPrice = Infinity;
  let maxCapacity = 1;

  for (const room of rooms) {
    const booked = isRoomBookedForDates(
      room,
      bookings,
      checkIn || "",
      checkOut || ""
    );
    if (!booked) availableRooms += 1;
    if (typeof room.pricePerNight === "number" && room.pricePerNight > 0) {
      minPrice = Math.min(minPrice, room.pricePerNight);
    }
    if (typeof room.capacity === "number" && room.capacity > maxCapacity) {
      maxCapacity = room.capacity;
    }
  }

  return {
    totalRooms: rooms.length,
    availableRooms,
    minPrice: Number.isFinite(minPrice) ? minPrice : null,
    maxCapacity,
  };
}
