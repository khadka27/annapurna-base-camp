"use client";

import React, { useState, useEffect } from "react";
import { useCms, BookingRecord } from "@/context/CmsContext";
import { X, MessageCircle, CheckCircle2, Printer } from "lucide-react";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";

export function BookingModal() {
  const {
    selectedRoomForBooking,
    setSelectedRoomForBooking,
    addBooking,
    coupons,
    heroConfig,
    bookings,
    bookingDraft,
  } = useCms();

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const todayStr = new Date().toISOString().split("T")[0];
  const defaultOutDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const [checkIn, setCheckIn] = useState(bookingDraft?.checkIn || todayStr);
  const [checkOut, setCheckOut] = useState(
    bookingDraft?.checkOut || defaultOutDate
  );
  const [guestsCount, setGuestsCount] = useState(
    bookingDraft?.guestsCount || 2
  );
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponStatusMsg, setCouponStatusMsg] = useState("");

  const [formError, setFormError] = useState("");
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);

  useEffect(() => {
    if (bookingDraft) {
      if (bookingDraft.checkIn) setCheckIn(bookingDraft.checkIn);
      if (bookingDraft.checkOut) setCheckOut(bookingDraft.checkOut);
      if (bookingDraft.guestsCount) setGuestsCount(bookingDraft.guestsCount);
    }
  }, [bookingDraft, selectedRoomForBooking]);

  if (!selectedRoomForBooking) return null;

  const dateIn = new Date(checkIn);
  const dateOut = new Date(checkOut);
  const diffTime = Math.max(1, dateOut.getTime() - dateIn.getTime());
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const baseTotal = nights * selectedRoomForBooking.pricePerNight;
  const discountAmount = Math.round((baseTotal * appliedDiscount) / 100);
  const finalTotal = Math.max(0, baseTotal - discountAmount);

  const overlappingBooking = bookings.find((b) => {
    if (b.roomId !== selectedRoomForBooking.id || b.status === "Cancelled")
      return false;
    return checkIn < b.checkOut && checkOut > b.checkIn;
  });

  const isAlreadyBooked = Boolean(overlappingBooking);

  const handleApplyCoupon = () => {
    const match = coupons.find(
      (c) => c.code.toUpperCase() === couponCode.trim().toUpperCase() && c.active
    );
    if (match) {
      setAppliedDiscount(match.discountPercent);
      setCouponStatusMsg(`Applied ${match.discountPercent}% discount`);
    } else {
      setAppliedDiscount(0);
      setCouponStatusMsg("Invalid or expired coupon code");
    }
  };

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!guestName.trim() || guestName.trim().length < 2) {
      setFormError(
        "Please enter a valid guest full name (minimum 2 characters)."
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guestEmail.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (!guestPhone.trim() || guestPhone.trim().length < 6) {
      setFormError("Please enter a valid contact phone number.");
      return;
    }

    const currentTodayStr = new Date().toISOString().split("T")[0];
    if (checkIn < currentTodayStr) {
      setFormError("Check-in date cannot be in the past.");
      return;
    }

    if (checkOut <= checkIn) {
      setFormError("Check-out date must be at least 1 day after check-in.");
      return;
    }

    if (guestsCount < 1) {
      setFormError("Number of guests must be at least 1.");
      return;
    }

    if (isAlreadyBooked) {
      setFormError(
        "This room is already reserved for these dates. Please choose different dates."
      );
      return;
    }

    const record = await addBooking({
      guestName,
      guestEmail,
      guestPhone,
      roomId: selectedRoomForBooking.id,
      roomName: selectedRoomForBooking.name,
      checkIn,
      checkOut,
      guestsCount,
      couponCode: appliedDiscount > 0 ? couponCode : undefined,
      discountAmount,
      totalAmount: finalTotal,
      status: "Pending",
    });

    const waUrl = getWhatsAppBookingUrl(
      {
        bookingId: record.id,
        roomName: record.roomName,
        guestName,
        guestEmail,
        guestPhone,
        checkIn,
        checkOut,
        guestsCount,
        totalAmount: finalTotal,
        discountAmount,
        couponCode: appliedDiscount > 0 ? couponCode : undefined,
      },
      heroConfig.whatsappNumber
    );

    try {
      window.open(waUrl, "_blank");
    } catch (err) {
      console.error(err);
    }

    setConfirmedBooking(record);
  };

  const closeModal = () => {
    setConfirmedBooking(null);
    setSelectedRoomForBooking(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09151D]/70 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Room Reservation"
    >
      <div className="bg-white border border-[#E1E7EA] rounded-2xl w-full max-w-2xl text-[#14242D] overflow-hidden shadow-2xl relative my-6 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E1E7EA] flex items-center justify-between bg-[#F7F9FA]">
          <div>
            <p className="text-editorial-label text-[#C58A3C]">
              Reservation Request
            </p>
            <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#14242D] mt-0.5">
              {selectedRoomForBooking.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="w-10 h-10 rounded-lg border border-[#E1E7EA] bg-white hover:bg-[#F7F9FA] flex items-center justify-center text-[#53616B] hover:text-[#14242D] cursor-pointer"
            aria-label="Close reservation modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-grow">
            <div className="p-5 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-[#227255] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xl font-medium text-[#14242D]">
                  Booking Request Submitted
                </h4>
                <p className="text-sm text-[#53616B]">
                  Reference ID:{" "}
                  <strong className="text-[#14242D]">
                    {confirmedBooking.id}
                  </strong>{" "}
                  • Status:{" "}
                  <span className="font-medium text-[#C58A3C]">
                    Pending Confirmation
                  </span>
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E1E7EA] space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#E1E7EA]">
                <span className="text-editorial-label text-[#112B3C]">
                  Reservation Summary
                </span>
                <span className="text-xs text-[#697781]">
                  {confirmedBooking.createdAt}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs text-[#697781] block">Guest</span>
                  <span className="font-medium text-[#14242D]">
                    {confirmedBooking.guestName}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#697781] block">Phone</span>
                  <span className="font-medium text-[#14242D]">
                    {confirmedBooking.guestPhone}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#697781] block">Dates</span>
                  <span className="font-medium text-[#14242D]">
                    {confirmedBooking.checkIn} to {confirmedBooking.checkOut}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#697781] block">Guests</span>
                  <span className="font-medium text-[#14242D]">
                    {confirmedBooking.guestsCount} Person(s)
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E1E7EA] flex justify-between items-baseline">
                <span className="text-sm font-medium text-[#53616B]">
                  Total Amount
                </span>
                <span className="text-2xl font-medium text-[#14242D]">
                  ${confirmedBooking.totalAmount} USD
                </span>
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

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-lg font-medium border border-[#E1E7EA] hover:bg-[#F7F9FA] text-[#14242D] transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Summary</span>
              </button>

              <button
                type="button"
                onClick={closeModal}
                className="flex-1 py-3 rounded-lg font-semibold bg-[#E9A34A] hover:bg-[#C58A3C] text-[#14242D] transition-colors text-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleReservationSubmit}
            className="p-6 sm:p-8 space-y-5 overflow-y-auto flex-grow"
          >
            {formError && (
              <div className="p-3.5 rounded-lg bg-[#B93C3C]/10 border border-[#B93C3C]/30 text-[#B93C3C] text-xs font-medium">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-[#53616B] block mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] placeholder-[#697781] text-sm focus:outline-none focus:border-[#112B3C]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#53616B] block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] placeholder-[#697781] text-sm focus:outline-none focus:border-[#112B3C]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#53616B] block mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+977 ..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] placeholder-[#697781] text-sm focus:outline-none focus:border-[#112B3C]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#53616B] block mb-1.5">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={99}
                  required
                  value={guestsCount}
                  onChange={(e) =>
                    setGuestsCount(Math.max(1, parseInt(e.target.value) || 1))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#53616B] block mb-1.5">
                  Check-in Date
                </label>
                <input
                  type="date"
                  required
                  min={todayStr}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#53616B] block mb-1.5">
                  Check-out Date
                </label>
                <input
                  type="date"
                  required
                  min={checkIn || todayStr}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                />
              </div>
            </div>

            {isAlreadyBooked && (
              <div className="p-4 rounded-lg bg-[#B93C3C]/10 border border-[#B93C3C]/30 text-[#B93C3C] text-xs space-y-1">
                <strong className="block font-semibold">
                  Room reserved for selected dates
                </strong>
                <p>
                  Reserved from {overlappingBooking?.checkIn} to{" "}
                  {overlappingBooking?.checkOut}. Please select alternative
                  dates.
                </p>
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-[#53616B] block mb-1.5">
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Optional promo code"
                  className="flex-1 px-3.5 py-2.5 rounded-lg bg-white border border-[#E1E7EA] text-[#14242D] text-sm focus:outline-none focus:border-[#112B3C]"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2.5 rounded-lg border border-[#E1E7EA] bg-[#F7F9FA] hover:bg-[#E1E7EA]/50 text-[#14242D] font-medium text-xs cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponStatusMsg && (
                <span className="text-xs block mt-1.5 text-[#227255]">
                  {couponStatusMsg}
                </span>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] space-y-2 text-sm">
              <div className="flex justify-between text-[#53616B]">
                <span>
                  {selectedRoomForBooking.name} ({nights}{" "}
                  {nights > 1 ? "nights" : "night"}, {guestsCount}{" "}
                  {guestsCount > 1 ? "guests" : "guest"})
                </span>
                <span>${baseTotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#227255] font-medium">
                  <span>Promo discount ({appliedDiscount}%)</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-2.5 border-t border-[#E1E7EA] text-[#14242D] font-semibold">
                <span>Total</span>
                <span className="text-2xl font-medium">${finalTotal} USD</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isAlreadyBooked}
              className="w-full py-3.5 rounded-lg font-semibold text-[15px] text-[#14242D] bg-[#E9A34A] hover:bg-[#C58A3C] disabled:bg-[#E1E7EA] disabled:text-[#697781] disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[48px]"
            >
              {isAlreadyBooked
                ? "Dates Unavailable"
                : "Confirm Reservation Request"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
