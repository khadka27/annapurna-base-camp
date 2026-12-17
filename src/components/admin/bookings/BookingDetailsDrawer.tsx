"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Mail,
  Phone,
  Tag,
  Users,
  X,
  XCircle,
} from "lucide-react";
import type { BookingRecord } from "@/context/CmsContext";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";

interface BookingDetailsDrawerProps {
  booking: BookingRecord | null;
  onClose: () => void;
  onRequestStatusChange: (
    booking: BookingRecord,
    nextStatus: BookingRecord["status"]
  ) => void;
}

function calculateNights(checkIn: string, checkOut: string): number {
  const t1 = new Date(checkIn).getTime();
  const t2 = new Date(checkOut).getTime();
  if (Number.isNaN(t1) || Number.isNaN(t2) || t2 <= t1) return 1;
  return Math.max(1, Math.ceil((t2 - t1) / (1000 * 60 * 60 * 24)));
}

export function BookingDetailsDrawer({
  booking,
  onClose,
  onRequestStatusChange,
}: BookingDetailsDrawerProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!booking) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [booking, onClose]);

  const nights = booking
    ? calculateNights(booking.checkIn, booking.checkOut)
    : 1;
  const grossSubtotal = booking
    ? booking.totalAmount + (booking.discountAmount || 0)
    : 0;

  return (
    <AnimatePresence>
      {booking && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Reservation ${booking.id}`}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end"
        >
          <motion.div
            initial={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? { x: "100%" } : { x: "100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] h-full bg-[var(--adm-card)] border-l border-[var(--adm-border)] shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[var(--adm-border)] flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="admin-mono text-[12px] text-[var(--adm-muted)]">
                  {booking.id}
                </p>
                <h2 className="text-[18px] font-semibold text-[var(--adm-text)]">
                  {booking.guestName}
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <StatusBadge label={booking.status} />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close booking details"
                  className="w-9 h-9 rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Guest Info */}
              <div className="space-y-2.5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                  Guest Contact
                </h3>
                <div className="rounded-[10px] border border-[var(--adm-border)] bg-[var(--adm-subtle)]/50 p-4 space-y-2.5 text-[14px]">
                  <a
                    href={`mailto:${booking.guestEmail}`}
                    className="flex items-center gap-2.5 text-[var(--adm-text)] hover:text-[var(--adm-accent)]"
                  >
                    <Mail className="w-4 h-4 text-[var(--adm-muted)]" />
                    <span className="truncate">{booking.guestEmail}</span>
                  </a>
                  <a
                    href={`tel:${booking.guestPhone}`}
                    className="flex items-center gap-2.5 text-[var(--adm-text)] hover:text-[var(--adm-accent)]"
                  >
                    <Phone className="w-4 h-4 text-[var(--adm-muted)]" />
                    <span>{booking.guestPhone}</span>
                  </a>
                </div>
              </div>

              {/* Stay Summary */}
              <div className="space-y-2.5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                  Reservation Details
                </h3>
                <div className="rounded-[10px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-4 space-y-3 text-[14px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--adm-muted)]">Room Suite</span>
                    <span className="font-semibold text-[var(--adm-text)]">
                      {booking.roomName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--adm-muted)] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Check-in
                    </span>
                    <span className="font-medium tabular-nums">
                      {booking.checkIn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--adm-muted)] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Check-out
                    </span>
                    <span className="font-medium tabular-nums">
                      {booking.checkOut}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--adm-muted)]">Duration</span>
                    <span className="font-medium tabular-nums">
                      {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--adm-muted)] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Guests
                    </span>
                    <span className="font-medium tabular-nums">
                      {booking.guestsCount}{" "}
                      {booking.guestsCount === 1 ? "guest" : "guests"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                  Payment Summary
                </h3>
                <div className="rounded-[10px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-4 space-y-2.5 text-[14px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--adm-muted)]">
                      Stay subtotal
                    </span>
                    <span className="tabular-nums text-[var(--adm-text)]">
                      ${grossSubtotal.toLocaleString("en-US")}
                    </span>
                  </div>
                  {booking.discountAmount > 0 && (
                    <div className="flex items-center justify-between text-[var(--adm-success)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5" />
                        Coupon{" "}
                        {booking.couponCode && (
                          <span className="admin-mono text-[12px] px-1.5 py-0.5 rounded bg-[var(--adm-success-bg)]">
                            {booking.couponCode}
                          </span>
                        )}
                      </span>
                      <span className="tabular-nums">
                        -${booking.discountAmount.toLocaleString("en-US")}
                      </span>
                    </div>
                  )}
                  <div className="pt-2.5 border-t border-[var(--adm-border)] flex items-center justify-between font-semibold text-[15px]">
                    <span className="text-[var(--adm-text)]">Total Amount</span>
                    <span className="tabular-nums text-[var(--adm-text)]">
                      ${booking.totalAmount.toLocaleString("en-US")} USD
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-[12px] text-[var(--adm-muted)]">
                Recorded date: <span className="admin-mono">{booking.createdAt}</span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 border-t border-[var(--adm-border)] bg-[var(--adm-subtle)]/50 flex flex-wrap items-center justify-end gap-2.5 shrink-0">
              {booking.status !== "Confirmed" && (
                <button
                  type="button"
                  onClick={() => onRequestStatusChange(booking, "Confirmed")}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[9px] bg-[var(--adm-success)] hover:opacity-90 text-white text-[13.5px] font-medium cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Approve Booking
                </button>
              )}
              {booking.status !== "Pending" && (
                <button
                  type="button"
                  onClick={() => onRequestStatusChange(booking, "Pending")}
                  className="h-10 px-4 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13.5px] font-medium text-[var(--adm-text)] cursor-pointer"
                >
                  Mark Pending
                </button>
              )}
              {booking.status !== "Cancelled" && (
                <button
                  type="button"
                  onClick={() => onRequestStatusChange(booking, "Cancelled")}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] text-[13.5px] font-medium cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel Reservation
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
