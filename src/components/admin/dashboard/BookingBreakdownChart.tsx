"use client";

import React, { useMemo } from "react";
import type { BookingRecord } from "@/context/CmsContext";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";

interface BookingBreakdownChartProps {
  bookings: BookingRecord[];
}

export function BookingBreakdownChart({ bookings }: BookingBreakdownChartProps) {
  const statusStats = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "Confirmed");
    const pending = bookings.filter((b) => b.status === "Pending");
    const cancelled = bookings.filter((b) => b.status === "Cancelled");

    const total = Math.max(1, bookings.length);
    return [
      {
        label: "Confirmed",
        count: confirmed.length,
        amount: confirmed.reduce((s, b) => s + (b.totalAmount || 0), 0),
        pct: Math.round((confirmed.length / total) * 100),
        barClass: "bg-[var(--adm-success)]",
      },
      {
        label: "Pending",
        count: pending.length,
        amount: pending.reduce((s, b) => s + (b.totalAmount || 0), 0),
        pct: Math.round((pending.length / total) * 100),
        barClass: "bg-[var(--adm-warning)]",
      },
      {
        label: "Cancelled",
        count: cancelled.length,
        amount: cancelled.reduce((s, b) => s + (b.totalAmount || 0), 0),
        pct: Math.round((cancelled.length / total) * 100),
        barClass: "bg-[var(--adm-danger)]",
      },
    ];
  }, [bookings]);

  const roomBreakdown = useMemo(() => {
    const map = new Map<
      string,
      { roomName: string; revenue: number; count: number }
    >();
    for (const b of bookings) {
      if (b.status === "Cancelled") continue;
      const curr = map.get(b.roomName) || {
        roomName: b.roomName,
        revenue: 0,
        count: 0,
      };
      curr.count += 1;
      if (b.status === "Confirmed") curr.revenue += b.totalAmount || 0;
      map.set(b.roomName, curr);
    }
    const items = Array.from(map.values()).sort(
      (a, b) => b.revenue - a.revenue || b.count - a.count
    );
    const maxRev = Math.max(1, ...items.map((i) => i.revenue));
    return items.slice(0, 5).map((i) => ({
      ...i,
      pct: Math.max(6, Math.round((i.revenue / maxRev) * 100)),
    }));
  }, [bookings]);

  return (
    <div className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-5 sm:p-6 flex flex-col justify-between gap-6">
      {/* Status Breakdown */}
      <div>
        <h2 className="text-[16px] font-semibold text-[var(--adm-text)]">
          Reservation Status
        </h2>
        <p className="text-[13px] text-[var(--adm-muted)] mt-0.5">
          Distribution across {bookings.length} recorded bookings
        </p>

        <div className="mt-4 space-y-3.5">
          {statusStats.map((st) => (
            <div key={st.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <StatusBadge label={st.label} />
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="font-medium text-[var(--adm-text)]">
                    {st.count}
                  </span>
                  <span className="text-[var(--adm-muted)] text-[12px]">
                    (${st.amount.toLocaleString("en-US")})
                  </span>
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[var(--adm-subtle)] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${st.barClass}`}
                  style={{ width: `${bookings.length === 0 ? 0 : st.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue by Room */}
      <div className="pt-5 border-t border-[var(--adm-border)]">
        <h3 className="text-[14px] font-semibold text-[var(--adm-text)]">
          Top Rooms by Revenue
        </h3>

        {roomBreakdown.length === 0 ? (
          <p className="mt-3 text-[13px] text-[var(--adm-muted)]">
            No room bookings in this period.
          </p>
        ) : (
          <div className="mt-3.5 space-y-3">
            {roomBreakdown.map((item) => (
              <div key={item.roomName} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-[13px]">
                  <span className="text-[var(--adm-text-sec)] truncate">
                    {item.roomName}
                  </span>
                  <span className="font-medium text-[var(--adm-text)] tabular-nums shrink-0">
                    ${item.revenue.toLocaleString("en-US")}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[var(--adm-subtle)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--adm-accent)]"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
