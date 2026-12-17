"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BookingRecord, RoomItem } from "@/context/CmsContext";
import {
  addDaysToStr,
  getNepalTodayStr,
} from "@/components/rooms/rooms-utils";

interface AvailabilityCalendarProps {
  rooms: RoomItem[];
  bookings: BookingRecord[];
  onSelectBooking: (booking: BookingRecord) => void;
}

type CalendarRangeMode = "week" | "month";

export function AvailabilityCalendar({
  rooms,
  bookings,
  onSelectBooking,
}: AvailabilityCalendarProps) {
  const todayStr = getNepalTodayStr();
  const [mode, setMode] = useState<CalendarRangeMode>("month");
  const [anchorDate, setAnchorDate] = useState<string>(todayStr);
  const [roomFilterId, setRoomFilterId] = useState<string>("all");

  const daysList = useMemo(() => {
    if (mode === "week") {
      return Array.from({ length: 7 }, (_, i) => addDaysToStr(anchorDate, i));
    }
    const [y, m] = anchorDate.split("-").map(Number);
    const totalDays = new Date(y, m, 0).getDate();
    return Array.from({ length: totalDays }, (_, i) => {
      const day = String(i + 1).padStart(2, "0");
      return `${y}-${String(m).padStart(2, "0")}-${day}`;
    });
  }, [anchorDate, mode]);

  const monthTitle = useMemo(() => {
    const [y, m, d] = anchorDate.split("-").map(Number);
    if (!y || !m) return anchorDate;
    const dt = new Date(y, m - 1, d || 1);
    return dt.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }, [anchorDate]);

  const visibleRooms = useMemo(() => {
    if (roomFilterId === "all") return rooms;
    return rooms.filter((r) => r.id === roomFilterId);
  }, [rooms, roomFilterId]);

  const stepPeriod = (dir: -1 | 1) => {
    if (mode === "week") {
      setAnchorDate((prev) => addDaysToStr(prev, dir * 7));
    } else {
      const [y, m] = anchorDate.split("-").map(Number);
      const next = new Date(Date.UTC(y, m - 1 + dir, 1));
      setAnchorDate(next.toISOString().split("T")[0]);
    }
  };

  return (
    <div className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 sm:px-5 border-b border-[var(--adm-border)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-subtle)] p-0.5">
            <button
              type="button"
              onClick={() => stepPeriod(-1)}
              aria-label="Previous period"
              className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[var(--adm-text-sec)] hover:bg-[var(--adm-card)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setAnchorDate(todayStr)}
              className="h-8 px-3 rounded-[6px] text-[13px] font-medium text-[var(--adm-text)] hover:bg-[var(--adm-card)] cursor-pointer"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => stepPeriod(1)}
              aria-label="Next period"
              className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[var(--adm-text-sec)] hover:bg-[var(--adm-card)] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-[15px] font-semibold text-[var(--adm-text)] ml-1">
            {monthTitle}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Room Filter */}
          <select
            aria-label="Filter calendar by room"
            value={roomFilterId}
            onChange={(e) => setRoomFilterId(e.target.value)}
            className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
          >
            <option value="all">All rooms ({rooms.length})</option>
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>

          {/* Week / Month Toggle */}
          <div className="inline-flex items-center p-0.5 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-subtle)]">
            <button
              type="button"
              onClick={() => setMode("week")}
              className={`h-8 px-3 rounded-[6px] text-[12.5px] font-medium cursor-pointer ${
                mode === "week"
                  ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                  : "text-[var(--adm-muted)]"
              }`}
            >
              Weekly
            </button>
            <button
              type="button"
              onClick={() => setMode("month")}
              className={`h-8 px-3 rounded-[6px] text-[12.5px] font-medium cursor-pointer ${
                mode === "month"
                  ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                  : "text-[var(--adm-muted)]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="px-4 sm:px-5 py-2.5 border-b border-[var(--adm-border)] bg-[var(--adm-subtle)]/40 flex flex-wrap items-center gap-4 text-[12px] text-[var(--adm-text-sec)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--adm-success)]" />
          Confirmed / Occupied
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--adm-warning)]" />
          Pending Approval
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm border border-[var(--adm-border)] bg-[var(--adm-card)]" />
          Available
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--adm-danger-bg)] border border-[var(--adm-danger)]/30" />
          Room Marked Unavailable
        </span>
      </div>

      {/* Horizontal Contained Calendar Grid */}
      <div className="overflow-x-auto">
        <div
          className="min-w-[780px]"
          style={{
            gridTemplateColumns: `220px repeat(${daysList.length}, minmax(34px, 1fr))`,
            display: "grid",
          }}
        >
          {/* Header Row */}
          <div className="sticky left-0 z-10 bg-[var(--adm-subtle)] px-4 py-2.5 border-b border-r border-[var(--adm-border)] text-[12px] font-semibold text-[var(--adm-muted)]">
            Room Suite
          </div>
          {daysList.map((dayStr) => {
            const isToday = dayStr === todayStr;
            const dayNum = Number(dayStr.split("-")[2]);
            return (
              <div
                key={dayStr}
                className={`py-2.5 px-1 text-center border-b border-r border-[var(--adm-border)] text-[11.5px] font-medium tabular-nums ${
                  isToday
                    ? "bg-[var(--adm-accent)]/12 text-[var(--adm-accent)] font-semibold"
                    : "bg-[var(--adm-subtle)] text-[var(--adm-muted)]"
                }`}
              >
                {dayNum}
              </div>
            );
          })}

          {/* Room Rows */}
          {visibleRooms.map((room) => {
            const roomBookings = bookings.filter(
              (b) => b.roomId === room.id && b.status !== "Cancelled"
            );

            return (
              <React.Fragment key={room.id}>
                <div className="sticky left-0 z-10 bg-[var(--adm-card)] px-4 py-3 border-b border-r border-[var(--adm-border)] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[var(--adm-text)] truncate">
                      {room.name}
                    </p>
                    <p className="text-[11.5px] text-[var(--adm-muted)] tabular-nums">
                      ${room.pricePerNight}/nt · {room.capacity}p
                    </p>
                  </div>
                </div>

                {daysList.map((dayStr) => {
                  const match = roomBookings.find(
                    (b) => dayStr >= b.checkIn && dayStr < b.checkOut
                  );
                  const isStart = match?.checkIn === dayStr;

                  if (!room.available && !match) {
                    return (
                      <div
                        key={dayStr}
                        title={`${room.name}: Marked unavailable`}
                        className="border-b border-r border-[var(--adm-border)] bg-[var(--adm-danger-bg)]/45"
                      />
                    );
                  }

                  if (!match) {
                    return (
                      <div
                        key={dayStr}
                        title={`${room.name}: Available on ${dayStr}`}
                        className="border-b border-r border-[var(--adm-border)] bg-[var(--adm-card)]"
                      />
                    );
                  }

                  const isPending = match.status === "Pending";
                  return (
                    <button
                      key={dayStr}
                      type="button"
                      onClick={() => onSelectBooking(match)}
                      title={`${match.guestName} (${match.status}) · ${match.checkIn} → ${match.checkOut}`}
                      className={`border-b border-r border-[var(--adm-border)] text-left px-1 flex items-center overflow-hidden transition-opacity hover:opacity-85 cursor-pointer ${
                        isPending
                          ? "bg-[var(--adm-warning)] text-white"
                          : "bg-[var(--adm-success)] text-white"
                      }`}
                    >
                      {isStart && (
                        <span className="text-[10.5px] font-semibold truncate whitespace-nowrap">
                          {match.guestName.split(" ")[0]}
                        </span>
                      )}
                    </button>
                  );
                })}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
