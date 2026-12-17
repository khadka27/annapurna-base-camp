import { RoomItem, BookingRecord } from "@/context/CmsContext";

export type AvailabilityTab = "all" | "available" | "booked";
export type SortOption =
  | "recommended"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "capacity-desc"
  | "size-desc"
  | "availability";
export type ViewMode = "grid" | "list";

export interface RoomFilterState {
  q: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  minPrice: number | null;
  maxPrice: number | null;
  capacities: number[];
  roomTypes: string[];
  bedTypes: string[];
  amenities: string[];
  views: string[];
  minRating: number | null;
  availabilityTab: AvailabilityTab;
  onlySaved: boolean;
  sort: SortOption;
  viewMode: ViewMode;
}

/** Current date YYYY-MM-DD in Nepal time (Asia/Kathmandu, UTC+05:45) */
export function getNepalTodayStr(): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kathmandu",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    return formatter.format(new Date());
  } catch {
    return new Date().toISOString().split("T")[0];
  }
}

export function addDaysToStr(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().split("T")[0];
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1;
  const t1 = new Date(checkIn).getTime();
  const t2 = new Date(checkOut).getTime();
  if (Number.isNaN(t1) || Number.isNaN(t2)) return 1;
  const diff = Math.ceil((t2 - t1) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function isRoomBookedForDates(
  room: RoomItem,
  bookings: BookingRecord[],
  checkIn: string,
  checkOut: string
): boolean {
  if (room.available === false) return true;
  if (checkIn && checkOut) {
    return bookings.some((b) => {
      if (b.roomId !== room.id || b.status === "Cancelled") return false;
      return checkIn < b.checkOut && checkOut > b.checkIn;
    });
  }
  return bookings.some(
    (b) => b.roomId === room.id && b.status === "Confirmed"
  );
}

/** Infer bed type label from real room name/description/amenities */
export function extractBedType(room: RoomItem): string {
  const text = `${room.name} ${room.description} ${room.amenities.join(" ")}`.toLowerCase();
  if (text.includes("king")) return "King Bed";
  if (text.includes("queen")) return "Queen Bed";
  if (text.includes("twin") || text.includes("two single")) return "Twin Beds";
  if (text.includes("double")) return "Double Bed";
  if (text.includes("single")) return "Single Bed";
  return room.capacity >= 2 ? "Double / Twin Beds" : "Single Bed";
}

export function extractRoomType(room: RoomItem): string {
  if (room.category && room.category.trim()) return room.category.trim();
  const name = room.name.toLowerCase();
  if (name.includes("suite")) return "Suite";
  if (name.includes("deluxe")) return "Deluxe Room";
  if (name.includes("twin")) return "Twin Room";
  if (name.includes("family")) return "Family Room";
  if (name.includes("double")) return "Double Room";
  if (name.includes("single")) return "Single Room";
  return "Mountain Room";
}

export function parseNumericSize(sizeStr: string): number {
  const match = sizeStr.match(/[\d.]+/);
  return match ? parseFloat(match[0]) : 0;
}

/** Simple edit-distance check for 1-character typo tolerance on words >= 4 chars */
function fuzzyIncludes(haystack: string, needle: string): boolean {
  if (haystack.includes(needle)) return true;
  if (needle.length < 4) return false;
  const words = haystack.split(/\s+/);
  for (const w of words) {
    if (Math.abs(w.length - needle.length) > 1) continue;
    let mismatches = 0;
    const len = Math.min(w.length, needle.length);
    for (let i = 0; i < len; i++) {
      if (w[i] !== needle[i]) mismatches++;
      if (mismatches > 1) break;
    }
    mismatches += Math.abs(w.length - needle.length);
    if (mismatches <= 1) return true;
  }
  return false;
}

export function matchesSearchQuery(room: RoomItem, q: string): boolean {
  const trimmed = q.trim().toLowerCase();
  if (!trimmed) return true;
  const haystack = [
    room.name,
    room.category || "",
    room.description,
    room.view,
    room.size,
    extractBedType(room),
    ...room.amenities,
  ]
    .join(" ")
    .toLowerCase();

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return tokens.every((token) => fuzzyIncludes(haystack, token));
}

export function filterAndSortRooms(
  rooms: RoomItem[],
  bookings: BookingRecord[],
  filters: RoomFilterState,
  savedIds: string[],
  ignoreAvailabilityTab = false
): RoomItem[] {
  const filtered = rooms.filter((room) => {
    // 1. Search query
    if (!matchesSearchQuery(room, filters.q)) return false;

    // 2. Guests capacity (if search guests > 0 and user filtered or searched dates)
    if (filters.guests > 1 && filters.capacities.length === 0) {
      // Only enforce capacity if room doesn't meet search guests when rooms exist that do
      const anyFits = rooms.some((r) => r.capacity >= filters.guests);
      if (anyFits && room.capacity < filters.guests) return false;
    }

    // 3. Explicit guest capacity filter (OR within category)
    if (filters.capacities.length > 0) {
      const fitsCap = filters.capacities.some((cap) =>
        cap >= 4 ? room.capacity >= 4 : room.capacity === cap
      );
      if (!fitsCap) return false;
    }

    // 4. Price range
    if (filters.minPrice !== null && room.pricePerNight < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && room.pricePerNight > filters.maxPrice) {
      return false;
    }

    // 5. Room types (OR within category)
    if (filters.roomTypes.length > 0) {
      const rt = extractRoomType(room);
      if (!filters.roomTypes.includes(rt)) return false;
    }

    // 6. Bed types (OR within category)
    if (filters.bedTypes.length > 0) {
      const bt = extractBedType(room);
      if (!filters.bedTypes.includes(bt)) return false;
    }

    // 7. Amenities (AND across selected amenities)
    if (filters.amenities.length > 0) {
      const lowerAmenities = room.amenities.map((a) => a.toLowerCase());
      const hasAll = filters.amenities.every((selected) =>
        lowerAmenities.some((a) => a.includes(selected.toLowerCase()))
      );
      if (!hasAll) return false;
    }

    // 8. Views (OR within category)
    if (filters.views.length > 0) {
      const rv = (room.view || "").toLowerCase();
      const matchesView = filters.views.some((v) =>
        rv.includes(v.toLowerCase())
      );
      if (!matchesView) return false;
    }

    // 9. Rating
    if (filters.minRating !== null && (room.rating || 0) < filters.minRating) {
      return false;
    }

    // 10. Saved / Favorites
    if (filters.onlySaved && !savedIds.includes(room.id)) {
      return false;
    }

    // 11. Availability tab
    if (!ignoreAvailabilityTab && filters.availabilityTab !== "all") {
      const booked = isRoomBookedForDates(
        room,
        bookings,
        filters.checkIn,
        filters.checkOut
      );
      if (filters.availabilityTab === "available" && booked) return false;
      if (filters.availabilityTab === "booked" && !booked) return false;
    }

    return true;
  });

  // Stable sorting
  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case "price-asc":
        return a.pricePerNight - b.pricePerNight;
      case "price-desc":
        return b.pricePerNight - a.pricePerNight;
      case "rating-desc":
        return (b.rating || 0) - (a.rating || 0);
      case "capacity-desc":
        return b.capacity - a.capacity;
      case "size-desc":
        return parseNumericSize(b.size) - parseNumericSize(a.size);
      case "availability": {
        const aBooked = isRoomBookedForDates(
          a,
          bookings,
          filters.checkIn,
          filters.checkOut
        );
        const bBooked = isRoomBookedForDates(
          b,
          bookings,
          filters.checkIn,
          filters.checkOut
        );
        if (aBooked !== bBooked) return aBooked ? 1 : -1;
        return 0;
      }
      case "recommended":
      default: {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return (b.rating || 0) - (a.rating || 0);
      }
    }
  });
}
