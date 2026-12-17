"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  CalendarCheck2,
  Clock,
  DollarSign,
  Download,
  RefreshCw,
} from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { MetricCard } from "@/components/admin/dashboard/MetricCard";
import { RevenueChart } from "@/components/admin/dashboard/RevenueChart";
import { BookingBreakdownChart } from "@/components/admin/dashboard/BookingBreakdownChart";
import { TodaysOperations } from "@/components/admin/dashboard/TodaysOperations";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import {
  addDaysToStr,
  getNepalTodayStr,
} from "@/components/rooms/rooms-utils";

type DateRangePreset =
  | "all"
  | "today"
  | "yesterday"
  | "7d"
  | "30d"
  | "thisMonth"
  | "lastMonth"
  | "custom";

export default function AdminDashboardPage() {
  const { bookings, rooms, updateBookingStatus } = useCms();
  const { toast } = useToast();

  const todayNepal = getNepalTodayStr();
  const [rangePreset, setRangePreset] = useState<DateRangePreset>("all");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const dateBounds = useMemo(() => {
    const yesterday = addDaysToStr(todayNepal, -1);
    const d7 = addDaysToStr(todayNepal, -6);
    const d30 = addDaysToStr(todayNepal, -29);
    const [y, m] = todayNepal.split("-").map(Number);
    const monthStart = `${y}-${String(m).padStart(2, "0")}-01`;
    const prevMonthYear = m === 1 ? y - 1 : y;
    const prevMonth = m === 1 ? 12 : m - 1;
    const prevMonthStart = `${prevMonthYear}-${String(prevMonth).padStart(
      2,
      "0"
    )}-01`;
    const prevMonthLastDay = new Date(prevMonthYear, prevMonth, 0).getDate();
    const prevMonthEnd = `${prevMonthYear}-${String(prevMonth).padStart(
      2,
      "0"
    )}-${String(prevMonthLastDay).padStart(2, "0")}`;

    switch (rangePreset) {
      case "today":
        return { start: todayNepal, end: todayNepal };
      case "yesterday":
        return { start: yesterday, end: yesterday };
      case "7d":
        return { start: d7, end: todayNepal };
      case "30d":
        return { start: d30, end: todayNepal };
      case "thisMonth":
        return { start: monthStart, end: todayNepal };
      case "lastMonth":
        return { start: prevMonthStart, end: prevMonthEnd };
      case "custom":
        return { start: customStart, end: customEnd };
      default:
        return { start: "", end: "" };
    }
  }, [rangePreset, todayNepal, customStart, customEnd]);

  const filteredBookings = useMemo(() => {
    if (!dateBounds.start && !dateBounds.end) return bookings;
    return bookings.filter((b) => {
      const refDate = b.checkIn || b.createdAt;
      if (!refDate) return true;
      if (dateBounds.start && refDate < dateBounds.start) return false;
      if (dateBounds.end && refDate > dateBounds.end) return false;
      return true;
    });
  }, [bookings, dateBounds]);

  const metrics = useMemo(() => {
    const confirmed = filteredBookings.filter((b) => b.status === "Confirmed");
    const pending = filteredBookings.filter((b) => b.status === "Pending");
    const confirmedRevenue = confirmed.reduce(
      (sum, b) => sum + (b.totalAmount || 0),
      0
    );
    const pendingValue = pending.reduce(
      (sum, b) => sum + (b.totalAmount || 0),
      0
    );

    const occupiedTodayCount = bookings.filter(
      (b) =>
        b.status === "Confirmed" &&
        b.checkIn <= todayNepal &&
        b.checkOut > todayNepal
    ).length;

    const availableRoomsCount = rooms.filter((r) => r.available !== false).length;
    const occupancyRate =
      rooms.length > 0
        ? Math.min(100, Math.round((occupiedTodayCount / rooms.length) * 100))
        : 0;

    return {
      confirmedRevenue,
      pendingValue,
      totalBookings: filteredBookings.length,
      confirmedCount: confirmed.length,
      pendingCount: pending.length,
      occupancyRate,
      occupiedTodayCount,
      availableRoomsCount,
    };
  }, [filteredBookings, bookings, rooms, todayNepal]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        fetch("/api/bookings", { cache: "no-store" }),
        fetch("/api/rooms", { cache: "no-store" }),
      ]);
      toast.info("Live reservation and room state refreshed.");
    } catch {
      toast.error("Could not refresh server telemetry.");
    } finally {
      setRefreshing(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "Booking ID",
      "Guest Name",
      "Email",
      "Phone",
      "Room",
      "Check-In",
      "Check-Out",
      "Guests",
      "Total USD",
      "Status",
    ];
    const rows = filteredBookings.map((b) =>
      [
        b.id,
        `"${b.guestName.replace(/"/g, '""')}"`,
        b.guestEmail,
        b.guestPhone,
        `"${b.roomName.replace(/"/g, '""')}"`,
        b.checkIn,
        b.checkOut,
        b.guestsCount,
        b.totalAmount,
        b.status,
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `annapurna-bookings-${todayNepal}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filteredBookings.length} booking records.`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Here's what's happening at your guesthouse today."
          actions={
            <>
              <select
                aria-label="Date range filter"
                value={rangePreset}
                onChange={(e) =>
                  setRangePreset(e.target.value as DateRangePreset)
                }
                className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] font-medium text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
              >
                <option value="all">All recorded dates</option>
                <option value="today">Today (Nepal)</option>
                <option value="yesterday">Yesterday</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="thisMonth">This month</option>
                <option value="lastMonth">Last month</option>
                <option value="custom">Custom range</option>
              </select>

              {rangePreset === "custom" && (
                <div className="flex items-center gap-1.5">
                  <input
                    type="date"
                    value={customStart}
                    onChange={(e) => setCustomStart(e.target.value)}
                    aria-label="Start date"
                    className="h-10 px-2.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13px] text-[var(--adm-text)]"
                  />
                  <span className="text-[var(--adm-muted)] text-[12px]">→</span>
                  <input
                    type="date"
                    value={customEnd}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    aria-label="End date"
                    className="h-10 px-2.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13px] text-[var(--adm-text)]"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13.5px] font-medium text-[var(--adm-text)] transition-colors cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                <span>Refresh</span>
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13.5px] font-medium text-[var(--adm-text)] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </>
          }
        />

        {/* Primary KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
          <MetricCard
            index={0}
            label="Confirmed Revenue"
            value={metrics.confirmedRevenue}
            format="currency"
            subtitle={
              metrics.pendingValue > 0
                ? `$${metrics.pendingValue.toLocaleString("en-US")} pending approval`
                : "Verified confirmed bookings"
            }
            icon={DollarSign}
            tone="success"
          />
          <MetricCard
            index={1}
            label="Total Bookings"
            value={metrics.totalBookings}
            subtitle={`${metrics.confirmedCount} confirmed · ${metrics.pendingCount} pending`}
            icon={CalendarCheck2}
          />
          <MetricCard
            index={2}
            label="Today's Occupancy"
            value={metrics.occupancyRate}
            format="percent"
            subtitle={`${metrics.occupiedTodayCount} of ${rooms.length} rooms occupied today`}
            icon={BedDouble}
            tone="accent"
          />
          <MetricCard
            index={3}
            label="Pending Requests"
            value={metrics.pendingCount}
            subtitle={`${metrics.availableRoomsCount} rooms listed available`}
            icon={Clock}
            tone={metrics.pendingCount > 0 ? "warning" : "default"}
          />
        </div>

        {/* Analytics Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-8">
            <RevenueChart bookings={filteredBookings} rooms={rooms} />
          </div>
          <div className="xl:col-span-4">
            <BookingBreakdownChart bookings={filteredBookings} />
          </div>
        </div>

        {/* Today's Operations Queue */}
        <TodaysOperations
          bookings={bookings}
          todayNepal={todayNepal}
          onUpdateStatus={updateBookingStatus}
        />

        {/* Recent Reservations Preview */}
        <section className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-[var(--adm-border)] flex items-center justify-between gap-4">
            <div>
              <h2 className="text-[16px] font-semibold text-[var(--adm-text)]">
                Recent Reservations
              </h2>
              <p className="text-[13px] text-[var(--adm-muted)]">
                Latest guest submissions across all suites
              </p>
            </div>
            <Link
              href="/admin/bookings"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--adm-accent)] hover:underline"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[var(--adm-subtle)] border-b border-[var(--adm-border)] text-[12px] font-semibold text-[var(--adm-muted)]">
                <tr>
                  <th className="px-5 py-3">Reference</th>
                  <th className="px-4 py-3">Guest</th>
                  <th className="px-4 py-3">Room</th>
                  <th className="px-4 py-3">Stay Dates</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--adm-border)] text-[14px]">
                {filteredBookings.slice(0, 6).map((b) => (
                  <tr
                    key={b.id}
                    className="hover:bg-[var(--adm-active-nav)]/45 transition-colors"
                  >
                    <td className="px-5 py-3.5 admin-mono text-[12.5px] text-[var(--adm-text-sec)]">
                      {b.id}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[var(--adm-text)]">
                      {b.guestName}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--adm-text-sec)]">
                      {b.roomName}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--adm-text-sec)] tabular-nums">
                      {b.checkIn} → {b.checkOut}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[var(--adm-text)] tabular-nums">
                      ${b.totalAmount}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge label={b.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
