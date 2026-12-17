"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCms, RoomItem } from "@/context/CmsContext";
import { getRoomSlug } from "@/lib/room-utils";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  Calendar,
  Users,
  Search,
  Check,
  ArrowRight,
  SlidersHorizontal,
  BedDouble,
  Info,
  RotateCcw,
  Star,
} from "lucide-react";

const calculateNights = (dIn: string, dOut: string) => {
  try {
    const tIn = new Date(dIn).getTime();
    const tOut = new Date(dOut).getTime();
    const diff = Math.ceil((tOut - tIn) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  } catch {
    return 1;
  }
};

const formatDateObj = (dateStr: string) => {
  if (!dateStr) return { day: "", date: "", year: "" };
  try {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    const day = dateObj.toLocaleDateString("en-US", { weekday: "short" });
    const formatted = dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    return { day, date: formatted, year: dateObj.getFullYear() };
  } catch {
    return { day: "", date: dateStr, year: "" };
  }
};

export function RoomShowcase() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    rooms,
    bookings,
    setSelectedRoomForBooking,
    setBookingDraft,
    bookingDraft,
  } = useCms();

  const [availabilityFilter, setAvailabilityFilter] = useState<
    "all" | "available" | "booked"
  >("all");
  const [isEditingSearch, setIsEditingSearch] = useState(false);

  const urlCheckIn = searchParams.get("checkIn") || "";
  const urlCheckOut = searchParams.get("checkOut") || "";
  const urlGuests = searchParams.get("guests") || "";

  const searchCheckIn = urlCheckIn || bookingDraft?.checkIn || "";
  const searchCheckOut = urlCheckOut || bookingDraft?.checkOut || "";
  const searchGuests = urlGuests
    ? parseInt(urlGuests, 10)
    : bookingDraft?.guestsCount || 2;

  const hasSearch = Boolean(searchCheckIn && searchCheckOut);
  const nightsCount = hasSearch
    ? calculateNights(searchCheckIn, searchCheckOut)
    : 1;

  const [editCheckIn, setEditCheckIn] = useState(searchCheckIn);
  const [editCheckOut, setEditCheckOut] = useState(searchCheckOut);
  const [editGuests, setEditGuests] = useState(searchGuests);

  useEffect(() => {
    if (searchCheckIn) setEditCheckIn(searchCheckIn);
    if (searchCheckOut) setEditCheckOut(searchCheckOut);
    if (searchGuests) setEditGuests(searchGuests);
  }, [searchCheckIn, searchCheckOut, searchGuests]);

  const isRoomBooked = (room: RoomItem) => {
    if (room.available === false) return true;
    if (hasSearch) {
      return bookings.some((b) => {
        if (b.roomId !== room.id || b.status === "Cancelled") return false;
        return searchCheckIn < b.checkOut && searchCheckOut > b.checkIn;
      });
    }
    return bookings.some(
      (b) => b.roomId === room.id && b.status === "Confirmed"
    );
  };

  const matchesCapacity = (room: RoomItem) => {
    if (!hasSearch) return true;
    return room.capacity >= searchGuests;
  };

  const capacityMatchingRooms = rooms.filter(matchesCapacity);
  const hasCapacityFilter = hasSearch && capacityMatchingRooms.length > 0;
  const baseRooms = hasCapacityFilter ? capacityMatchingRooms : rooms;

  const bookedCount = baseRooms.filter(isRoomBooked).length;
  const availableCount = baseRooms.length - bookedCount;

  const filteredRooms = baseRooms.filter((room) => {
    const booked = isRoomBooked(room);
    if (availabilityFilter === "available") return !booked;
    if (availabilityFilter === "booked") return booked;
    return true;
  });

  const handleClearSearch = () => {
    setBookingDraft(null);
    router.push("/rooms");
    setIsEditingSearch(false);
  };

  const handleApplyUpdatedSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingDraft({
      checkIn: editCheckIn,
      checkOut: editCheckOut,
      guestsCount: editGuests,
    });
    const params = new URLSearchParams({
      checkIn: editCheckIn,
      checkOut: editCheckOut,
      guests: editGuests.toString(),
    });
    router.push(`/rooms?${params.toString()}`);
    setIsEditingSearch(false);
  };

  const checkInFormatted = formatDateObj(searchCheckIn);
  const checkOutFormatted = formatDateObj(searchCheckOut);

  return (
    <section id="rooms" className="py-14 sm:py-20 lg:py-24 bg-white">
      <Container className="space-y-12">
        {/* Active Search Bar */}
        {hasSearch && (
          <div className="rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E1E7EA]">
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#14242D]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <Calendar className="w-4 h-4 text-[#173B50]" />
                  {checkInFormatted.date} ({checkInFormatted.day}) –{" "}
                  {checkOutFormatted.date} ({checkOutFormatted.day})
                </span>
                <span className="text-[#E1E7EA]">|</span>
                <span>
                  {nightsCount} {nightsCount === 1 ? "night" : "nights"}
                </span>
                <span className="text-[#E1E7EA]">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#173B50]" />
                  {searchGuests} {searchGuests === 1 ? "Guest" : "Guests"}
                </span>
                <span className="text-[#E1E7EA]">|</span>
                <span className="text-[#227255] font-medium">
                  {availableCount} of {baseRooms.length} available
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingSearch(!isEditingSearch)}
                  className="px-3.5 py-2 rounded-lg bg-white border border-[#E1E7EA] hover:bg-[#F7F9FA] text-xs font-semibold text-[#14242D] transition-colors inline-flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isEditingSearch ? "Close" : "Modify Search"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="px-3.5 py-2 rounded-lg border border-[#E1E7EA] hover:bg-white text-xs font-medium text-[#53616B] hover:text-[#14242D] transition-colors inline-flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {isEditingSearch && (
              <form
                onSubmit={handleApplyUpdatedSearch}
                className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
              >
                <div>
                  <label className="block text-xs font-medium text-[#53616B] mb-1.5">
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={editCheckIn}
                    onChange={(e) => setEditCheckIn(e.target.value)}
                    required
                    className="w-full bg-white border border-[#E1E7EA] rounded-lg px-3.5 py-2.5 text-sm text-[#14242D] focus:outline-none focus:border-[#112B3C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#53616B] mb-1.5">
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={editCheckOut}
                    min={editCheckIn}
                    onChange={(e) => setEditCheckOut(e.target.value)}
                    required
                    className="w-full bg-white border border-[#E1E7EA] rounded-lg px-3.5 py-2.5 text-sm text-[#14242D] focus:outline-none focus:border-[#112B3C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#53616B] mb-1.5">
                    Guests
                  </label>
                  <div className="flex items-center justify-between bg-white border border-[#E1E7EA] rounded-lg px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setEditGuests((g) => Math.max(1, g - 1))}
                      className="w-7 h-7 rounded-md hover:bg-[#F7F9FA] text-[#14242D] font-semibold cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-sm font-medium text-[#14242D]">
                      {editGuests} {editGuests === 1 ? "Guest" : "Guests"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditGuests((g) => Math.min(10, g + 1))}
                      className="w-7 h-7 rounded-md hover:bg-[#F7F9FA] text-[#14242D] font-semibold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-lg bg-[#E9A34A] hover:bg-[#C58A3C] text-[#14242D] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                >
                  <Search className="w-4 h-4" />
                  <span>Update Dates</span>
                </button>
              </form>
            )}

            {hasSearch && !hasCapacityFilter && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-white border border-[#E1E7EA] text-xs text-[#53616B]">
                <Info className="w-4 h-4 text-[#C58A3C] shrink-0 mt-0.5" />
                <span>
                  Individual lodge rooms accommodate up to 2–3 trekkers each. For
                  a group of <strong className="text-[#14242D]">{searchGuests} guests</strong>,
                  you may reserve adjacent rooms.
                </span>
              </div>
            )}
          </div>
        )}

        {/* Header & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Sanctuary Accommodations"
            title="Rooms & Mountain Suites"
            description={
              hasSearch
                ? `Showing availability from ${checkInFormatted.date} to ${checkOutFormatted.date} (${nightsCount} ${
                    nightsCount === 1 ? "night" : "nights"
                  }).`
                : "Warmly insulated rooms with down bedding, mountain views, and access to our heated dining hall."
            }
          />

          <div className="flex flex-wrap items-center gap-1 border-b border-[#E1E7EA] pb-1">
            {[
              { id: "all" as const, label: `All (${baseRooms.length})` },
              {
                id: "available" as const,
                label: `Available (${availableCount})`,
              },
              { id: "booked" as const, label: `Booked (${bookedCount})` },
            ].map((tab) => {
              const isActive = availabilityFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAvailabilityFilter(tab.id)}
                  className={`relative px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[44px] ${
                    isActive
                      ? "text-[#14242D]"
                      : "text-[#697781] hover:text-[#14242D]"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute left-4 right-4 -bottom-[5px] h-[2px] bg-[#112B3C]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rooms 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filteredRooms.length === 0 ? (
            <div className="col-span-full py-16 px-6 text-center rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] space-y-4 max-w-xl mx-auto">
              <h3 className="text-card-title text-[#14242D]">
                {availabilityFilter === "booked"
                  ? "No Booked Rooms for These Dates"
                  : availabilityFilter === "available"
                  ? "All Rooms Reserved for Selected Dates"
                  : "No Matching Rooms"}
              </h3>
              <p className="text-sm text-[#53616B] max-w-md mx-auto">
                {availabilityFilter === "booked"
                  ? "All mountain rooms are currently open for instant reservation."
                  : "Try adjusting your dates or viewing all rooms."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {availabilityFilter !== "all" && (
                  <button
                    type="button"
                    onClick={() => setAvailabilityFilter("all")}
                    className="px-5 py-2.5 rounded-lg bg-[#112B3C] text-white text-sm font-semibold cursor-pointer"
                  >
                    View All Rooms ({baseRooms.length})
                  </button>
                )}
                {hasSearch && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="px-5 py-2.5 rounded-lg border border-[#E1E7EA] bg-white text-[#14242D] text-sm font-medium cursor-pointer"
                  >
                    Reset Dates
                  </button>
                )}
              </div>
            </div>
          ) : (
            filteredRooms.map((room) => {
              const slug = getRoomSlug(room);
              const booked = isRoomBooked(room);
              const totalPrice = room.pricePerNight * nightsCount;

              const handleBookRoomClick = () => {
                setBookingDraft({
                  checkIn:
                    searchCheckIn || new Date().toISOString().split("T")[0],
                  checkOut:
                    searchCheckOut ||
                    new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
                      .toISOString()
                      .split("T")[0],
                  guestsCount: searchGuests || 2,
                });
                setSelectedRoomForBooking(room);
              };

              return (
                <article
                  key={room.id}
                  className="bg-white rounded-xl border border-[#E1E7EA] overflow-hidden flex flex-col justify-between group transition-shadow duration-300 hover:shadow-[0_16px_40px_-12px_rgba(17,43,60,0.1)]"
                >
                  <Link
                    href={`/rooms/${slug}${
                      hasSearch
                        ? `?checkIn=${encodeURIComponent(
                            searchCheckIn
                          )}&checkOut=${encodeURIComponent(
                            searchCheckOut
                          )}&guests=${searchGuests}`
                        : ""
                    }`}
                    className="relative aspect-[16/10] overflow-hidden bg-[#F7F9FA] block"
                  >
                    <img
                      src={room.images[0] || "/images/Annapurna-Base-Camp.jpg"}
                      alt={room.name}
                      className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.03]"
                    />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-md text-xs font-medium bg-white/95 backdrop-blur-sm ${
                        booked ? "text-[#B93C3C]" : "text-[#227255]"
                      }`}
                    >
                      {booked ? "Booked" : "Available"}
                    </span>
                  </Link>

                  <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-card-title text-[#14242D]">
                          <Link
                            href={`/rooms/${slug}`}
                            className="hover:text-[#173B50] transition-colors"
                          >
                            {room.name}
                          </Link>
                        </h3>
                        {room.rating > 0 && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#53616B] shrink-0 pt-1">
                            <Star className="w-3.5 h-3.5 fill-[#E9A34A] text-[#E9A34A]" />
                            {room.rating}
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base text-[#53616B] leading-[1.7] line-clamp-3">
                        {room.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#697781] pt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#173B50]" />
                          Up to {room.capacity} Guests
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="w-3.5 h-3.5 text-[#173B50]" />
                          {room.size}
                        </span>
                        {room.view && <span>{room.view}</span>}
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 border-t border-[#E1E7EA]">
                        {room.amenities.slice(0, 4).map((amenity, idx) => (
                          <span
                            key={idx}
                            className="text-xs text-[#53616B] inline-flex items-center gap-1.5"
                          >
                            <Check className="w-3.5 h-3.5 text-[#227255]" />
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#E1E7EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-semibold text-[#14242D]">
                            ${room.pricePerNight}
                          </span>
                          <span className="text-xs text-[#697781]">
                            / night
                          </span>
                        </div>
                        {hasSearch && (
                          <p className="text-xs text-[#173B50] font-medium mt-0.5">
                            ${totalPrice} total for {nightsCount}{" "}
                            {nightsCount === 1 ? "night" : "nights"}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          href={`/rooms/${slug}${
                            hasSearch
                              ? `?checkIn=${encodeURIComponent(
                                  searchCheckIn
                                )}&checkOut=${encodeURIComponent(
                                  searchCheckOut
                                )}&guests=${searchGuests}`
                              : ""
                          }`}
                          className="px-4 py-2.5 rounded-lg border border-[#E1E7EA] hover:bg-[#F7F9FA] text-sm font-medium text-[#14242D] transition-colors min-h-[44px] inline-flex items-center"
                        >
                          View Room
                        </Link>
                        {!booked && (
                          <button
                            type="button"
                            onClick={handleBookRoomClick}
                            className="px-5 py-2.5 rounded-lg bg-[#E9A34A] hover:bg-[#C58A3C] text-[#14242D] text-sm font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer min-h-[44px]"
                          >
                            <span>Book Room</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </Container>
    </section>
  );
}
