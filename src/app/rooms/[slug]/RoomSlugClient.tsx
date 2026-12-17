"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Container } from "@/components/layout/Container";
import { useCms, BookingRecord } from "@/context/CmsContext";
import {
  Check,
  MessageCircle,
  ArrowLeft,
  Users,
  BedDouble,
  Mountain,
  Star,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { getRoomSlug } from "@/lib/room-utils";

export default function RoomSlugClient({ slug }: { slug: string }) {
  const { rooms, addBooking, coupons, heroConfig, bookings } = useCms();

  const room =
    rooms.find((r) => getRoomSlug(r) === slug || r.id === slug) ||
    rooms.find((r) => r.id === "room-1") ||
    rooms[0];

  const todayStr = new Date().toISOString().split("T")[0];
  const defaultOutDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const [checkIn, setCheckIn] = useState(todayStr);
  const [checkOut, setCheckOut] = useState(defaultOutDate);
  const [guestsCount, setGuestsCount] = useState(room ? room.capacity : 2);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    percent: number;
  } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [bookingFormError, setBookingFormError] = useState("");
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const overlappingBooking = bookings.find((b) => {
    if (!room || b.roomId !== room.id || b.status === "Cancelled")
      return false;
    return checkIn < b.checkOut && checkOut > b.checkIn;
  });

  const isAlreadyBooked = Boolean(overlappingBooking);

  if (!room) {
    return (
      <div className="min-h-screen bg-white text-[#14242D] flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-medium mb-4">Room Not Found</h1>
        <Link
          href="/rooms"
          className="px-6 py-3 rounded-lg bg-[#E9A34A] text-[#14242D] font-semibold text-sm"
        >
          Return to Rooms
        </Link>
      </div>
    );
  }

  const dateIn = new Date(checkIn);
  const dateOut = new Date(checkOut);
  const diffTime = Math.max(1, dateOut.getTime() - dateIn.getTime());
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const baseTotal = room.pricePerNight * nights;
  const discountAmount = appliedCoupon
    ? Math.round((baseTotal * appliedCoupon.percent) / 100)
    : 0;
  const grandTotal = Math.max(0, baseTotal - discountAmount);

  const relatedRooms = rooms.filter((r) => r.id !== room.id).slice(0, 2);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    const cleanCode = couponInput.trim().toUpperCase();
    const match = coupons.find((c) => c.code === cleanCode && c.active);

    if (match) {
      setAppliedCoupon({ code: match.code, percent: match.discountPercent });
    } else if (cleanCode === "ANNAPURNA10") {
      setAppliedCoupon({ code: "ANNAPURNA10", percent: 10 });
    } else {
      setCouponError("Invalid or expired coupon code.");
    }
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingFormError("");

    if (!guestName.trim() || guestName.trim().length < 2) {
      setBookingFormError(
        "Please enter a valid full name (minimum 2 characters)."
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guestEmail.trim())) {
      setBookingFormError("Please enter a valid email address.");
      return;
    }

    if (!guestPhone.trim() || guestPhone.trim().length < 6) {
      setBookingFormError("Please enter a valid contact phone number.");
      return;
    }

    const currentTodayStr = new Date().toISOString().split("T")[0];
    if (checkIn < currentTodayStr) {
      setBookingFormError("Check-in date cannot be in the past.");
      return;
    }

    if (checkOut <= checkIn) {
      setBookingFormError("Check-out date must be at least 1 day after check-in.");
      return;
    }

    if (guestsCount < 1) {
      setBookingFormError("Number of guests must be at least 1.");
      return;
    }

    if (isAlreadyBooked) {
      setBookingFormError("This room is already reserved for these dates.");
      return;
    }

    const newRec = await addBooking({
      guestName,
      guestEmail,
      guestPhone,
      roomId: room.id,
      roomName: room.name,
      checkIn,
      checkOut,
      guestsCount: Number(guestsCount),
      couponCode: appliedCoupon ? appliedCoupon.code : undefined,
      discountAmount,
      totalAmount: grandTotal,
      status: "Pending",
    });

    const waUrl = getWhatsAppBookingUrl(
      {
        bookingId: newRec.id,
        roomName: newRec.roomName,
        guestName,
        guestEmail,
        guestPhone,
        checkIn,
        checkOut,
        guestsCount: Number(guestsCount),
        totalAmount: grandTotal,
        discountAmount,
        couponCode: appliedCoupon ? appliedCoupon.code : undefined,
      },
      heroConfig.whatsappNumber
    );

    try {
      window.open(waUrl, "_blank");
    } catch (err) {
      console.error(err);
    }

    setConfirmedBooking(newRec);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#53616B] pt-[76px]">
      <GlassNavbar />

      <main className="flex-grow py-10 sm:py-14 lg:py-16">
        <Container className="space-y-12">
          {/* Breadcrumb Back Link */}
          <div className="flex items-center justify-between border-b border-[#E1E7EA] pb-5">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#53616B] hover:text-[#14242D] transition-colors min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Rooms</span>
            </Link>
            <span className="text-xs text-[#697781]">
              Annapurna Base Camp • 4,130 m
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Gallery & Room Information */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F7F9FA] border border-[#E1E7EA] group">
                  <img
                    src={room.images[selectedImageIdx] || room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen gallery"
                    className="absolute bottom-4 right-4 px-3.5 py-2 rounded-lg bg-white/95 hover:bg-white text-[#14242D] text-xs font-medium shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Fullscreen</span>
                  </button>
                </div>

                {room.images.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {room.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`w-24 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          selectedImageIdx === idx
                            ? "border-[#112B3C]"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${room.name} view ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#697781]">
                  <span className="text-editorial-label text-[#C58A3C]">
                    Mountain Accommodation
                  </span>
                  {room.rating > 0 && (
                    <span className="inline-flex items-center gap-1 text-[#14242D] font-medium">
                      <Star className="w-3.5 h-3.5 fill-[#E9A34A] text-[#E9A34A]" />
                      {room.rating}
                    </span>
                  )}
                </div>

                <h1 className="text-section-heading text-[#14242D]">
                  {room.name}
                </h1>

                <p className="text-base sm:text-lg text-[#53616B] leading-[1.75] max-w-[65ch]">
                  {room.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E1E7EA]">
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-[#173B50]" />
                    <span className="text-sm text-[#14242D]">
                      Up to {room.capacity} Guests
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BedDouble className="w-4 h-4 text-[#173B50]" />
                    <span className="text-sm text-[#14242D]">{room.size}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mountain className="w-4 h-4 text-[#173B50]" />
                    <span className="text-sm text-[#14242D]">{room.view}</span>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="pt-8 border-t border-[#E1E7EA] space-y-5">
                <h2 className="text-sub-heading text-[#14242D]">
                  Room Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {room.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-[#53616B]"
                    >
                      <Check className="w-4 h-4 text-[#227255] shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cancellation Note */}
              <div className="pt-8 border-t border-[#E1E7EA] space-y-2">
                <h3 className="text-sm font-semibold text-[#14242D]">
                  Cancellation &amp; Trekking Flexibility
                </h3>
                <p className="text-sm text-[#53616B] leading-[1.7]">
                  Trail weather and itinerary shifts happen in the Himalayas.
                  Review our{" "}
                  <Link
                    href="/cancellation-policy"
                    className="underline text-[#112B3C] hover:text-[#C58A3C]"
                  >
                    cancellation policy
                  </Link>{" "}
                  for full details.
                </p>
              </div>
            </div>

            {/* Right Column: Sticky Reservation Sidebar */}
            <div className="lg:col-span-5">
              <div className="bg-[#F7F9FA] p-6 sm:p-8 rounded-2xl border border-[#E1E7EA] space-y-6 sticky top-24">
                <div className="flex items-baseline justify-between border-b border-[#E1E7EA] pb-5">
                  <div>
                    <p className="text-editorial-label text-[#C58A3C]">
                      Reserve This Room
                    </p>
                    <h2 className="text-2xl font-medium text-[#14242D] mt-1">
                      Direct Guesthouse Rate
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-medium text-[#14242D]">
                      ${room.pricePerNight}
                    </span>
                    <span className="text-xs text-[#697781] block">
                      per night
                    </span>
                  </div>
                </div>

                {confirmedBooking ? (
                  <div className="space-y-5 py-2">
                    <div className="p-4 rounded-xl bg-white border border-[#E1E7EA] flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#227255] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h3 className="text-lg font-medium text-[#14242D]">
                          Request Submitted ({confirmedBooking.id})
                        </h3>
                        <p className="text-xs text-[#53616B]">
                          Your reservation is pending confirmation. Our lodge
                          desk will follow up shortly.
                        </p>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-[#E1E7EA] text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-[#697781]">Room</span>
                        <span className="font-medium text-[#14242D]">
                          {confirmedBooking.roomName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#697781]">Dates</span>
                        <span className="font-medium text-[#14242D]">
                          {confirmedBooking.checkIn} to{" "}
                          {confirmedBooking.checkOut}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#697781]">Guests</span>
                        <span className="font-medium text-[#14242D]">
                          {confirmedBooking.guestsCount}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-[#E1E7EA] pt-2 text-sm font-semibold text-[#14242D]">
                        <span>Total</span>
                        <span>${confirmedBooking.totalAmount} USD</span>
                      </div>
                    </div>

                    <a
                      href={getWhatsAppBookingUrl(
                        {
                          bookingId: confirmedBooking.id,
                          roomName: confirmedBooking.roomName,
                          guestName: confirmedBooking.guestName,
                          guestEmail: confirmedBooking.guestEmail,
                          guestPhone: confirmedBooking.guestPhone,
                          checkIn: confirmedBooking.checkIn,
                          checkOut: confirmedBooking.checkOut,
                          guestsCount: confirmedBooking.guestsCount,
                          totalAmount: confirmedBooking.totalAmount,
                          discountAmount: confirmedBooking.discountAmount,
                          couponCode: confirmedBooking.couponCode,
                        },
                        heroConfig.whatsappNumber
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 rounded-lg font-semibold bg-[#227255] hover:bg-[#244C43] text-white transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Details on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="w-full py-3 rounded-lg border border-[#E1E7EA] bg-white hover:bg-[#F7F9FA] text-[#14242D] font-medium text-xs transition-colors cursor-pointer"
                    >
                      Make Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                    {bookingFormError && (
                      <div className="p-3 rounded-lg bg-[#B93C3C]/10 border border-[#B93C3C]/30 text-[#B93C3C] text-xs font-medium">
                        {bookingFormError}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-[#53616B] block mb-1">
                          Check-in
                        </label>
                        <input
                          type="date"
                          required
                          min={todayStr}
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-xs focus:outline-none focus:border-[#112B3C]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-[#53616B] block mb-1">
                          Check-out
                        </label>
                        <input
                          type="date"
                          required
                          min={checkIn || todayStr}
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-xs focus:outline-none focus:border-[#112B3C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#53616B] block mb-1">
                        Guests
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        required
                        value={guestsCount}
                        onChange={(e) =>
                          setGuestsCount(
                            Math.max(1, parseInt(e.target.value) || 1)
                          )
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                      />
                    </div>

                    {isAlreadyBooked && (
                      <div className="p-3.5 rounded-lg bg-[#B93C3C]/10 border border-[#B93C3C]/30 text-[#B93C3C] text-xs space-y-1">
                        <strong className="block font-semibold">
                          Reserved for selected dates
                        </strong>
                        <p>
                          Reserved from {overlappingBooking?.checkIn} to{" "}
                          {overlappingBooking?.checkOut}.
                        </p>
                      </div>
                    )}

                    <div className="space-y-3 pt-1">
                      <div>
                        <label className="text-xs font-medium text-[#53616B] block mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Full name"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-[#53616B] block mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="name@example.com"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-[#53616B] block mb-1">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+977 ..."
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#53616B] block mb-1">
                        Promo Code
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Optional promo code"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          className="flex-1 px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm uppercase focus:outline-none focus:border-[#112B3C]"
                        />
                        <button
                          type="button"
                          onClick={handleApplyCoupon}
                          className="px-4 py-2.5 rounded-lg border border-[#E1E7EA] bg-white hover:bg-[#E1E7EA]/40 text-[#14242D] text-xs font-medium cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {appliedCoupon && (
                        <span className="text-xs text-[#227255] flex items-center gap-1 mt-1.5">
                          <Check className="w-3.5 h-3.5" />
                          <span>
                            Applied {appliedCoupon.code} (
                            {appliedCoupon.percent}% off)
                          </span>
                        </span>
                      )}
                      {couponError && (
                        <span className="text-xs text-[#B93C3C] block mt-1.5">
                          {couponError}
                        </span>
                      )}
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-[#E1E7EA] text-sm space-y-2">
                      <div className="flex justify-between text-[#53616B]">
                        <span>
                          ${room.pricePerNight} × {nights}{" "}
                          {nights === 1 ? "night" : "nights"}
                        </span>
                        <span>${baseTotal}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-[#227255]">
                          <span>Discount ({appliedCoupon?.percent}%)</span>
                          <span>-${discountAmount}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-baseline border-t border-[#E1E7EA] pt-2.5 font-semibold text-[#14242D]">
                        <span>Total</span>
                        <span className="text-2xl font-medium">
                          ${grandTotal} USD
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isAlreadyBooked}
                      className="w-full py-3.5 rounded-lg bg-[#E9A34A] hover:bg-[#C58A3C] disabled:bg-[#E1E7EA] disabled:text-[#697781] disabled:cursor-not-allowed text-[#14242D] font-semibold text-[15px] transition-colors cursor-pointer min-h-[48px]"
                    >
                      {isAlreadyBooked
                        ? "Dates Unavailable"
                        : "Confirm Reservation"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Related Rooms */}
          {relatedRooms.length > 0 && (
            <section className="pt-14 border-t border-[#E1E7EA] space-y-8">
              <h2 className="text-sub-heading text-[#14242D]">
                Other Sanctuary Rooms
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedRooms.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/rooms/${getRoomSlug(rel)}`}
                    className="group flex flex-col sm:flex-row gap-5 p-4 rounded-xl border border-[#E1E7EA] hover:bg-[#F7F9FA] transition-colors"
                  >
                    <div className="relative w-full sm:w-44 aspect-[4/3] rounded-lg overflow-hidden shrink-0">
                      <img
                        src={rel.images[0] || "/images/Annapurna-Base-Camp.jpg"}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col justify-center space-y-2">
                      <h3 className="text-xl font-medium text-[#14242D]">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-[#697781]">
                        Up to {rel.capacity} Guests • {rel.size}
                      </p>
                      <p className="text-sm font-semibold text-[#112B3C]">
                        ${rel.pricePerNight} / night
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </Container>
      </main>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#09151D]/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {room.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setSelectedImageIdx(
                    (i) => (i - 1 + room.images.length) % room.images.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedImageIdx((i) => (i + 1) % room.images.length)
                }
                aria-label="Next image"
                className="absolute right-4 sm:right-8 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <img
            src={room.images[selectedImageIdx] || room.images[0]}
            alt={room.name}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
          />
        </div>
      )}

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
