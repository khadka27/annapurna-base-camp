"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCms } from "@/context/CmsContext";
import {
  Calendar as CalendarIcon,
  Users,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Plus,
  Minus,
} from "lucide-react";

const getTodayStr = () => new Date().toISOString().split("T")[0];
const getDefaultOutDate = () =>
  new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

const addDaysToStr = (dateStr: string, days: number) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return dt.toISOString().split("T")[0];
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

const WEEKDAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

interface CustomCalendarProps {
  checkIn: string;
  checkOut: string;
  activePicker: "checkIn" | "checkOut";
  setActivePicker: (picker: "checkIn" | "checkOut") => void;
  onSelectDate: (dateStr: string) => void;
  onApplyPresetNights: (nights: number) => void;
  onClose: () => void;
}

function CustomCalendar({
  checkIn,
  checkOut,
  activePicker,
  setActivePicker,
  onSelectDate,
  onApplyPresetNights,
  onClose,
}: CustomCalendarProps) {
  const referenceDateStr = activePicker === "checkIn" ? checkIn : checkOut;
  const [initY, initM] = referenceDateStr.split("-").map(Number);

  const [viewYear, setViewYear] = useState<number>(
    initY || new Date().getFullYear()
  );
  const [viewMonth, setViewMonth] = useState<number>(
    typeof initM === "number" ? initM - 1 : new Date().getMonth()
  );

  const todayStr = getTodayStr();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);

  const nights = calculateNights(checkIn, checkOut);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed inset-x-4 bottom-4 sm:absolute sm:inset-auto sm:left-0 sm:bottom-full sm:mb-3 z-50 w-auto sm:w-[330px] bg-white border border-[#E1E7EA] rounded-2xl shadow-[0_24px_48px_-12px_rgba(17,43,60,0.18)] p-4 text-[#14242D]"
    >
      <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7F9FA] rounded-xl border border-[#E1E7EA] mb-3">
        <button
          type="button"
          onClick={() => setActivePicker("checkIn")}
          className={`py-2 px-3 rounded-lg text-left transition-colors cursor-pointer ${
            activePicker === "checkIn"
              ? "bg-white text-[#14242D] shadow-sm border border-[#E1E7EA]"
              : "text-[#697781] hover:text-[#14242D]"
          }`}
        >
          <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#697781]">
            Check-In
          </span>
          <span className="text-xs font-semibold">
            {formatDateObj(checkIn).date || "Select"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActivePicker("checkOut")}
          className={`py-2 px-3 rounded-lg text-left transition-colors cursor-pointer ${
            activePicker === "checkOut"
              ? "bg-white text-[#14242D] shadow-sm border border-[#E1E7EA]"
              : "text-[#697781] hover:text-[#14242D]"
          }`}
        >
          <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#697781]">
            Check-Out
          </span>
          <span className="text-xs font-semibold">
            {formatDateObj(checkOut).date || "Select"}
          </span>
        </button>
      </div>

      <div className="flex items-center justify-between pb-2.5 px-1 border-b border-[#E1E7EA] mb-2">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="p-2 rounded-lg hover:bg-[#F7F9FA] text-[#53616B] hover:text-[#14242D] transition-colors cursor-pointer"
          aria-label="Previous Month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-sm font-medium text-[#14242D]">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </div>

        <button
          type="button"
          onClick={handleNextMonth}
          className="p-2 rounded-lg hover:bg-[#F7F9FA] text-[#53616B] hover:text-[#14242D] transition-colors cursor-pointer"
          aria-label="Next Month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center font-medium text-[11px] text-[#697781] py-1">
        {WEEKDAY_NAMES.map((name) => (
          <div key={name}>{name}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 gap-x-0.5 text-center text-xs py-1">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} className="h-9" />;

          const cellDateStr = `${viewYear}-${String(viewMonth + 1).padStart(
            2,
            "0"
          )}-${String(day).padStart(2, "0")}`;

          const isPast = cellDateStr < todayStr;
          const isCheckIn = cellDateStr === checkIn;
          const isCheckOut = cellDateStr === checkOut;
          const isInRange = cellDateStr > checkIn && cellDateStr < checkOut;

          let cellClass =
            "h-9 w-full text-xs font-medium flex items-center justify-center transition-colors cursor-pointer ";

          if (isPast) {
            cellClass +=
              "text-[#CBD5DC] cursor-not-allowed pointer-events-none";
          } else if (isCheckIn || isCheckOut) {
            cellClass +=
              "bg-[#112B3C] text-white font-semibold rounded-lg";
          } else if (isInRange) {
            cellClass += "bg-[#F7F9FA] text-[#112B3C]";
          } else {
            cellClass += "hover:bg-[#F7F9FA] text-[#14242D] rounded-lg";
          }

          return (
            <button
              key={cellDateStr}
              type="button"
              disabled={isPast}
              onClick={() => onSelectDate(cellDateStr)}
              className={cellClass}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="pt-3 mt-2 border-t border-[#E1E7EA] flex items-center justify-between text-xs">
        <span className="text-[#53616B]">
          <strong className="text-[#14242D] font-semibold">{nights}</strong>{" "}
          {nights === 1 ? "night" : "nights"}
        </span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 5].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => onApplyPresetNights(num)}
              className={`px-2 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${
                nights === num
                  ? "bg-[#112B3C] text-white border-[#112B3C]"
                  : "bg-[#F7F9FA] border-[#E1E7EA] text-[#53616B] hover:text-[#14242D]"
              }`}
            >
              {num}N
            </button>
          ))}
          <button
            type="button"
            onClick={onClose}
            className="ml-1 px-2.5 py-1 rounded-md bg-[#E9A34A] text-[#14242D] font-semibold text-[11px] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

interface CustomGuestsDropdownProps {
  guests: number;
  setGuests: (val: number) => void;
  onClose: () => void;
}

function CustomGuestsDropdown({
  guests,
  setGuests,
  onClose,
}: CustomGuestsDropdownProps) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed inset-x-4 bottom-4 sm:absolute sm:inset-auto sm:right-48 sm:bottom-full sm:mb-3 z-50 w-auto sm:w-[300px] bg-white border border-[#E1E7EA] rounded-2xl shadow-[0_24px_48px_-12px_rgba(17,43,60,0.18)] p-4 text-[#14242D]"
    >
      <div className="pb-3 border-b border-[#E1E7EA] flex items-center justify-between">
        <span className="text-sm font-semibold text-[#14242D]">Guests</span>
        <span className="text-xs text-[#697781]">Max 10 guests</span>
      </div>

      <div className="py-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-[#14242D]">Trekkers</div>
          <div className="text-xs text-[#697781]">Private &amp; shared rooms</div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={guests <= 1}
            onClick={() => setGuests(Math.max(1, guests - 1))}
            aria-label="Decrease guests"
            className="w-9 h-9 rounded-lg border border-[#E1E7EA] hover:bg-[#F7F9FA] disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5 text-[#14242D]" />
          </button>
          <span className="w-6 text-center font-semibold text-sm text-[#14242D]">
            {guests}
          </span>
          <button
            type="button"
            disabled={guests >= 10}
            onClick={() => setGuests(Math.min(10, guests + 1))}
            aria-label="Increase guests"
            className="w-9 h-9 rounded-lg border border-[#E1E7EA] hover:bg-[#F7F9FA] disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#14242D]" />
          </button>
        </div>
      </div>

      <div className="pt-2 border-t border-[#E1E7EA] space-y-1">
        {[
          { count: 1, label: "Solo Trekker" },
          { count: 2, label: "2 Guests" },
          { count: 3, label: "3 Guests" },
          { count: 4, label: "4+ Group" },
        ].map((item) => (
          <button
            key={item.count}
            type="button"
            onClick={() => {
              setGuests(item.count);
              onClose();
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
              guests === item.count
                ? "bg-[#F7F9FA] text-[#14242D] font-semibold"
                : "hover:bg-[#F7F9FA] text-[#53616B]"
            }`}
          >
            <span>{item.label}</span>
            {guests === item.count && (
              <Check className="w-3.5 h-3.5 text-[#112B3C]" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function HeroBookingBar() {
  const { setBookingDraft } = useCms();

  const [checkIn, setCheckIn] = useState(getTodayStr);
  const [checkOut, setCheckOut] = useState(getDefaultOutDate);
  const [guests, setGuests] = useState(2);

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [activePicker, setActivePicker] = useState<"checkIn" | "checkOut">(
    "checkIn"
  );
  const [guestsOpen, setGuestsOpen] = useState(false);

  const barRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
        setGuestsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleOpenCalendar = (target: "checkIn" | "checkOut") => {
    setActivePicker(target);
    setCalendarOpen(true);
    setGuestsOpen(false);
  };

  const handleSelectDate = (dateStr: string) => {
    if (activePicker === "checkIn") {
      setCheckIn(dateStr);
      if (dateStr >= checkOut) {
        setCheckOut(addDaysToStr(dateStr, 1));
      }
      setActivePicker("checkOut");
    } else {
      if (dateStr > checkIn) {
        setCheckOut(dateStr);
        setCalendarOpen(false);
      } else {
        setCheckIn(dateStr);
        setCheckOut(addDaysToStr(dateStr, 1));
        setActivePicker("checkOut");
      }
    }
  };

  const handleApplyPresetNights = (nights: number) => {
    setCheckOut(addDaysToStr(checkIn, nights));
    setCalendarOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCalendarOpen(false);
    setGuestsOpen(false);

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

  const nightsCount = calculateNights(checkIn, checkOut);

  return (
    <div ref={barRef} className="w-full max-w-[1120px] mx-auto relative z-30">
      <div className="relative bg-white rounded-2xl border border-[#E1E7EA] shadow-[0_24px_48px_-12px_rgba(17,43,60,0.14)] p-2 sm:p-2.5">
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col lg:flex-row items-stretch lg:items-center"
        >
          {/* Check-In & Check-Out */}
          <div className="grid grid-cols-2 lg:flex lg:flex-[2] items-stretch divide-x divide-[#E1E7EA]">
            <button
              type="button"
              onClick={() => handleOpenCalendar("checkIn")}
              className={`w-full px-4 sm:px-6 py-3.5 rounded-xl text-left transition-colors cursor-pointer min-h-[60px] ${
                calendarOpen && activePicker === "checkIn"
                  ? "bg-[#F7F9FA]"
                  : "hover:bg-[#F7F9FA]/70"
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#697781] mb-1">
                <CalendarIcon className="w-3.5 h-3.5 text-[#173B50]" />
                <span>Check-in</span>
              </div>
              <div className="text-sm sm:text-base font-medium text-[#14242D]">
                {formatDateObj(checkIn).date}{" "}
                <span className="text-xs font-normal text-[#697781]">
                  ({formatDateObj(checkIn).day})
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleOpenCalendar("checkOut")}
              className={`w-full px-4 sm:px-6 py-3.5 rounded-xl text-left transition-colors cursor-pointer min-h-[60px] ${
                calendarOpen && activePicker === "checkOut"
                  ? "bg-[#F7F9FA]"
                  : "hover:bg-[#F7F9FA]/70"
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#697781] mb-1">
                <CalendarIcon className="w-3.5 h-3.5 text-[#173B50]" />
                <span>Check-out</span>
              </div>
              <div className="text-sm sm:text-base font-medium text-[#14242D]">
                {formatDateObj(checkOut).date}{" "}
                <span className="text-xs font-normal text-[#697781]">
                  • {nightsCount} {nightsCount === 1 ? "night" : "nights"}
                </span>
              </div>
            </button>
          </div>

          <div className="hidden lg:block w-px h-10 bg-[#E1E7EA] mx-1 shrink-0" />

          {/* Guests */}
          <button
            type="button"
            onClick={() => {
              setGuestsOpen(!guestsOpen);
              setCalendarOpen(false);
            }}
            className={`w-full lg:flex-1 px-4 sm:px-6 py-3.5 rounded-xl text-left transition-colors cursor-pointer border-t lg:border-t-0 border-[#E1E7EA] min-h-[60px] flex items-center justify-between ${
              guestsOpen ? "bg-[#F7F9FA]" : "hover:bg-[#F7F9FA]/70"
            }`}
          >
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#697781] mb-1">
                <Users className="w-3.5 h-3.5 text-[#173B50]" />
                <span>Guests</span>
              </div>
              <div className="text-sm sm:text-base font-medium text-[#14242D]">
                {guests} {guests === 1 ? "Guest" : "Guests"}
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#697781] transition-transform duration-200 ${
                guestsOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Primary CTA */}
          <div className="pt-2 lg:pt-0 lg:pl-2 shrink-0">
            <button
              type="submit"
              className="w-full lg:w-auto px-7 py-4 rounded-xl bg-[#E9A34A] hover:bg-[#C58A3C] text-[#14242D] text-[15px] font-semibold transition-colors cursor-pointer min-h-[54px] whitespace-nowrap"
            >
              Check Availability
            </button>
          </div>
        </form>

        {calendarOpen && (
          <CustomCalendar
            checkIn={checkIn}
            checkOut={checkOut}
            activePicker={activePicker}
            setActivePicker={setActivePicker}
            onSelectDate={handleSelectDate}
            onApplyPresetNights={handleApplyPresetNights}
            onClose={() => setCalendarOpen(false)}
          />
        )}

        {guestsOpen && (
          <CustomGuestsDropdown
            guests={guests}
            setGuests={setGuests}
            onClose={() => setGuestsOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
