"use client";

import React, { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { BookingRecord, RoomItem } from "@/context/CmsContext";
import { EmptyState } from "@/components/admin/shared/EmptyState";
import { BarChart3 } from "lucide-react";

type MetricKey = "revenue" | "bookings" | "occupancy";

interface RevenueChartProps {
  bookings: BookingRecord[];
  rooms: RoomItem[];
}

function getMonthKey(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length >= 2) return `${parts[0]}-${parts[1]}`;
  return dateStr.slice(0, 7);
}

function formatMonthLabel(monthKey: string): string {
  const [y, m] = monthKey.split("-").map(Number);
  if (!y || !m) return monthKey;
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
}

function calcNights(checkIn: string, checkOut: string): number {
  const t1 = new Date(checkIn).getTime();
  const t2 = new Date(checkOut).getTime();
  if (Number.isNaN(t1) || Number.isNaN(t2) || t2 <= t1) return 1;
  return Math.max(1, Math.ceil((t2 - t1) / (1000 * 60 * 60 * 24)));
}

export function RevenueChart({ bookings, rooms }: RevenueChartProps) {
  const [metric, setMetric] = useState<MetricKey>("revenue");

  const series = useMemo(() => {
    const map = new Map<
      string,
      { monthKey: string; revenue: number; bookings: number; roomNights: number }
    >();

    for (const b of bookings) {
      const dateSource = b.checkIn || b.createdAt;
      if (!dateSource) continue;
      const key = getMonthKey(dateSource);
      const curr = map.get(key) || {
        monthKey: key,
        revenue: 0,
        bookings: 0,
        roomNights: 0,
      };
      curr.bookings += 1;
      if (b.status === "Confirmed") {
        curr.revenue += b.totalAmount || 0;
        curr.roomNights += calcNights(b.checkIn, b.checkOut);
      }
      map.set(key, curr);
    }

    const totalCapacityNightsPerMonth = Math.max(1, rooms.length) * 30;
    return Array.from(map.values())
      .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
      .map((item) => ({
        label: formatMonthLabel(item.monthKey),
        revenue: item.revenue,
        bookings: item.bookings,
        occupancy: Math.min(
          100,
          Math.round((item.roomNights / totalCapacityNightsPerMonth) * 100)
        ),
      }));
  }, [bookings, rooms.length]);

  const metricLabel =
    metric === "revenue"
      ? "Confirmed Revenue"
      : metric === "bookings"
        ? "Reservations Count"
        : "Room-Night Occupancy";

  return (
    <div
      id="analytics"
      className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-5 sm:p-6 flex flex-col justify-between"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--adm-border)]">
        <div>
          <h2 className="text-[16px] font-semibold text-[var(--adm-text)]">
            Revenue &amp; Booking Trends
          </h2>
          <p className="text-[13px] text-[var(--adm-muted)] mt-0.5">
            {metricLabel} grouped from reservation dates
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chart metric selector"
          className="inline-flex items-center p-1 rounded-[9px] bg-[var(--adm-subtle)] border border-[var(--adm-border)] self-start sm:self-auto"
        >
          {(
            [
              { id: "revenue", label: "Revenue" },
              { id: "bookings", label: "Bookings" },
              { id: "occupancy", label: "Occupancy" },
            ] as const
          ).map((tab) => {
            const active = metric === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMetric(tab.id)}
                className={`px-3 py-1.5 rounded-[7px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                    : "text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 h-[280px] w-full">
        {series.length === 0 ? (
          <EmptyState
            icon={BarChart3}
            title="Insufficient reservation history"
            description="Charts will populate automatically as reservations are recorded for your selected date range."
          />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={series}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="adm-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--adm-border)"
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: "var(--adm-muted)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "var(--adm-muted)" }}
                axisLine={false}
                tickLine={false}
                width={52}
                tickFormatter={(v: number) =>
                  metric === "revenue"
                    ? `$${v}`
                    : metric === "occupancy"
                      ? `${v}%`
                      : `${v}`
                }
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--adm-card)",
                  borderColor: "var(--adm-border)",
                  borderRadius: "10px",
                  color: "var(--adm-text)",
                  fontSize: "13px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                }}
                formatter={(val) => {
                  const num = Number(val ?? 0);
                  if (metric === "revenue")
                    return [`$${num.toLocaleString("en-US")}`, "Revenue"];
                  if (metric === "occupancy") return [`${num}%`, "Occupancy"];
                  return [num, "Bookings"];
                }}
              />
              <Area
                type="monotone"
                dataKey={metric}
                stroke="#2563EB"
                strokeWidth={2}
                fill="url(#adm-area-grad)"
                animationDuration={650}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
