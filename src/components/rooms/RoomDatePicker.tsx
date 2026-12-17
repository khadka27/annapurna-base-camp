"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  getNepalTodayStr,
  calculateNights,
  formatShortDate,
} from "./rooms-utils";

interface RoomDatePickerProps {
  checkIn: string;
  checkOut: string;
  activePicker: "checkIn" | "checkOut";
  setActivePicker: (p: "checkIn" | "checkOut") => void;
  onSelectDate: (dateStr: string) => void;
  onClearDates: () => void;
  onClose: () => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function MonthGrid({
  year,
  month,
  todayStr,
  checkIn,
  checkOut,
  onSelect,
}: {
  year: number;
  month: number;
  todayStr: string;
  checkIn: string;
  checkOut: string;
  onSelect: (dateStr: string) => void;
}) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="space-y-3">
      <div className="text-center text-sm font-medium text-[#0F141C]">
        {MONTH_NAMES[month]} {year}
      </div>

      <div className="grid grid-cols-7 text-center text-[11px] font-medium text-[#8B919B]">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`e-${idx}`} className="h-9" />;
          const dateStr = `${year}-${String(month + 1).padStart(
            2,
            "0"
          )}-${String(day).padStart(2, "0")}`;

          const isPast = dateStr < todayStr;
          const isStart = dateStr === checkIn;
          const isEnd = dateStr === checkOut;
          const isInRange =
            Boolean(checkIn && checkOut) &&
            dateStr > checkIn &&
            dateStr < checkOut;

          return (
            <button
              key={dateStr}
              type="button"
              disabled={isPast}
              onClick={() => onSelect(dateStr)}
              className={`h-9 w-full text-xs font-medium flex items-center justify-center transition-colors cursor-pointer ${
                isPast
                  ? "text-[#CBD5DC] cursor-not-allowed pointer-events-none"
                  : isStart || isEnd
                  ? "bg-[#1B2236] text-white rounded-full font-semibold"
                  : isInRange
                  ? "bg-[#F2F3F5] text-[#0F141C]"
                  : "text-[#0F141C] hover:bg-[#F2F3F5] rounded-full"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function RoomDatePicker({
  checkIn,
  checkOut,
  activePicker,
  setActivePicker,
  onSelectDate,
  onClearDates,
  onClose,
}: RoomDatePickerProps) {
  const todayStr = getNepalTodayStr();
  const baseStr =
    (activePicker === "checkIn" ? checkIn : checkOut) || todayStr;
  const [initY, initM] = baseStr.split("-").map(Number);

  const [viewYear, setViewYear] = useState(initY || new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(
    typeof initM === "number" ? initM - 1 : new Date().getMonth()
  );

  const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
  const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;

  const prev = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const next = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const hasDates = Boolean(checkIn && checkOut);
  const nights = hasDates ? calculateNights(checkIn, checkOut) : 0;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 sm:inset-auto sm:absolute sm:left-0 sm:top-full sm:mt-3 bg-white sm:rounded-[20px] sm:border sm:border-[#E7E8EB] sm:shadow-[0_24px_60px_-15px_rgba(15,20,28,0.18)] p-5 sm:p-6 w-full sm:w-[640px] flex flex-col justify-between overflow-y-auto"
      role="dialog"
      aria-label="Select check-in and check-out dates"
    >
      <div className="space-y-5">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#E7E8EB] pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActivePicker("checkIn")}
              className={`px-3.5 py-2 rounded-xl text-left text-xs border transition-colors cursor-pointer ${
                activePicker === "checkIn"
                  ? "border-[#1B2236] bg-[#F7F8FA] text-[#0F141C]"
                  : "border-[#E7E8EB] text-[#53616B]"
              }`}
            >
              <span className="block text-[10px] uppercase tracking-wider text-[#8B919B]">
                Check-in
              </span>
              <span className="font-medium">
                {checkIn ? formatShortDate(checkIn) : "Add date"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActivePicker("checkOut")}
              className={`px-3.5 py-2 rounded-xl text-left text-xs border transition-colors cursor-pointer ${
                activePicker === "checkOut"
                  ? "border-[#1B2236] bg-[#F7F8FA] text-[#0F141C]"
                  : "border-[#E7E8EB] text-[#53616B]"
              }`}
            >
              <span className="block text-[10px] uppercase tracking-wider text-[#8B919B]">
                Check-out
              </span>
              <span className="font-medium">
                {checkOut ? formatShortDate(checkOut) : "Add date"}
              </span>
            </button>

            {hasDates && (
              <span className="text-xs font-medium text-[#0F141C] ml-2">
                {nights} {nights === 1 ? "night" : "nights"}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close calendar"
            className="w-9 h-9 rounded-full hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous month"
            className="w-9 h-9 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-[#8B919B]">
            Nepal Local Time (NPT)
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next month"
            className="w-9 h-9 rounded-full border border-[#E7E8EB] hover:bg-[#F2F3F5] flex items-center justify-center text-[#0F141C] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dual-month on desktop, single-month on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <MonthGrid
            year={viewYear}
            month={viewMonth}
            todayStr={todayStr}
            checkIn={checkIn}
            checkOut={checkOut}
            onSelect={onSelectDate}
          />
          <div className="hidden sm:block">
            <MonthGrid
              year={nextYear}
              month={nextMonth}
              todayStr={todayStr}
              checkIn={checkIn}
              checkOut={checkOut}
              onSelect={onSelectDate}
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-5 mt-5 border-t border-[#E7E8EB] flex items-center justify-between">
        <button
          type="button"
          onClick={onClearDates}
          className="text-xs font-medium text-[#53616B] hover:text-[#0F141C] underline cursor-pointer"
        >
          Clear dates
        </button>

        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-full bg-[#1B2236] hover:bg-[#0E1422] text-white text-xs font-medium cursor-pointer"
        >
          Apply Dates
        </button>
      </div>
    </div>
  );
}
