"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useCms } from "@/context/CmsContext";
import { Calendar, Users, Minus, Plus, X } from "lucide-react";
import { EASE, DURATIONS, useResponsiveMotion } from "@/components/animations/motion-config";

const getTodayStr = () => new Date().toISOString().split("T")[0];
const getDefaultOutDate = () =>
  new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

export function BookingSearch() {
  const router = useRouter();
  const { setBookingDraft } = useCms();
  const shouldReduceMotion = useReducedMotion();
  const { distanceFactor } = useResponsiveMotion();

  const [checkIn, setCheckIn] = useState(getTodayStr);
  const [checkOut, setCheckOut] = useState(getDefaultOutDate);
  const [guests, setGuests] = useState(2);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileSheetOpen(false);
    setBookingDraft({
      checkIn,
      checkOut,
      guestsCount: guests,
    });
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: guests.toString(),
    });
    router.push(`/rooms?${params.toString()}`);
  };

  return (
    <section
      id="availability-search"
      className="relative z-20 bg-white border-b border-[#E7E8EB] py-8 sm:py-10"
    >
      <div className="w-full max-w-[1140px] mx-auto px-5 sm:px-8">
        {/* Desktop Reservation Bar with 750ms entrance + 80ms field stagger */}
        <motion.form
          onSubmit={handleSubmit}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 0,
                  y: Math.round(50 * distanceFactor),
                  scale: 0.97,
                }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: DURATIONS.text, ease: EASE }}
          className="hidden md:flex items-center justify-between rounded-full border border-[#E7E8EB] bg-white p-2 pl-7 shadow-[0_8px_30px_-14px_rgba(15,20,28,0.08)]"
        >
          <div className="flex-1 flex items-center divide-x divide-[#E7E8EB]">
            <motion.label
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              className="flex-1 pr-6 py-2 cursor-pointer"
            >
              <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B919B] mb-0.5">
                <Calendar className="w-3.5 h-3.5 text-[#1B2236]" />
                Check-in
              </span>
              <input
                type="date"
                min={getTodayStr()}
                value={checkIn}
                onChange={(e) => {
                  const val = e.target.value;
                  setCheckIn(val);
                  if (val >= checkOut) {
                    const next = new Date(val);
                    next.setDate(next.getDate() + 1);
                    setCheckOut(next.toISOString().split("T")[0]);
                  }
                }}
                className="w-full text-[15px] font-medium text-[#0F141C] bg-transparent focus:outline-none cursor-pointer"
              />
            </motion.label>

            <motion.label
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
              className="flex-1 px-6 py-2 cursor-pointer"
            >
              <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B919B] mb-0.5">
                <Calendar className="w-3.5 h-3.5 text-[#1B2236]" />
                Check-out
              </span>
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full text-[15px] font-medium text-[#0F141C] bg-transparent focus:outline-none cursor-pointer"
              />
            </motion.label>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
              className="flex-1 pl-6 pr-4 py-2 flex items-center justify-between"
            >
              <div>
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B919B] mb-0.5">
                  <Users className="w-3.5 h-3.5 text-[#1B2236]" />
                  Guests
                </span>
                <span className="text-[15px] font-medium text-[#0F141C]">
                  {guests} {guests === 1 ? "Guest" : "Guests"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                  className="w-8 h-8 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  aria-label="Increase guests"
                  className="w-8 h-8 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>

          <motion.button
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
            type="submit"
            className="h-[52px] px-8 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-[15px] font-medium transition-colors cursor-pointer shrink-0"
          >
            Check Availability
          </motion.button>
        </motion.form>

        {/* Mobile Trigger */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: DURATIONS.card, ease: EASE }}
          className="md:hidden"
        >
          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            className="w-full h-[58px] px-6 rounded-full bg-[#1B2236] text-white text-[15px] font-medium flex items-center justify-between cursor-pointer"
          >
            <span>
              {checkIn} → {checkOut} • {guests}{" "}
              {guests === 1 ? "Guest" : "Guests"}
            </span>
            <span className="text-xs uppercase tracking-wider text-[#B9C8FF]">
              Check
            </span>
          </button>
        </motion.div>
      </div>

      {/* Mobile Bottom Sheet */}
      {mobileSheetOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-[#0E1422]/60 backdrop-blur-sm flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Check Availability"
        >
          <form
            onSubmit={handleSubmit}
            className="w-full bg-white rounded-t-[26px] p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E8EB]">
              <h3 className="text-lg font-medium text-[#0F141C]">
                Check Room Availability
              </h3>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close"
                className="w-10 h-10 rounded-full bg-[#F2F3F5] flex items-center justify-center text-[#0F141C]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-[#8B919B] block mb-1">
                  Check-in
                </label>
                <input
                  type="date"
                  min={getTodayStr()}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl border border-[#E7E8EB] text-sm text-[#0F141C]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#8B919B] block mb-1">
                  Check-out
                </label>
                <input
                  type="date"
                  min={checkIn}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl border border-[#E7E8EB] text-sm text-[#0F141C]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-[#F2F3F5]">
              <span className="text-sm font-medium text-[#0F141C]">Guests</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-10 h-10 rounded-full bg-white border border-[#E7E8EB] flex items-center justify-center text-[#0F141C]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-medium text-[#0F141C]">
                  {guests}
                </span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  className="w-10 h-10 rounded-full bg-white border border-[#E7E8EB] flex items-center justify-center text-[#0F141C]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-[54px] rounded-full bg-[#1B2236] text-white text-[15px] font-medium"
            >
              Check Availability
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
