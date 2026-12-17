"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { LegacyColumnDef } from "@tanstack/react-table/legacy";
import {
  CalendarDays,
  CheckCircle2,
  Download,
  Eye,
  List,
  XCircle,
} from "lucide-react";
import { useCms, type BookingRecord } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { DataTable } from "@/components/admin/shared/DataTable";
import { SearchInput } from "@/components/admin/shared/SearchInput";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";
import { BookingDetailsDrawer } from "@/components/admin/bookings/BookingDetailsDrawer";
import { AvailabilityCalendar } from "@/components/admin/bookings/AvailabilityCalendar";

function calcNights(checkIn: string, checkOut: string): number {
  const t1 = new Date(checkIn).getTime();
  const t2 = new Date(checkOut).getTime();
  if (Number.isNaN(t1) || Number.isNaN(t2) || t2 <= t1) return 1;
  return Math.max(1, Math.ceil((t2 - t1) / (1000 * 60 * 60 * 24)));
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function BookingsWorkspaceInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { bookings, rooms, updateBookingStatus } = useCms();
  const { toast } = useToast();

  const [viewMode, setViewMode] = useState<"table" | "calendar">("table");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "Pending" | "Confirmed" | "Cancelled"
  >("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(
    null
  );
  const [confirmAction, setConfirmAction] = useState<{
    booking: BookingRecord;
    targetStatus: BookingRecord["status"];
  } | null>(null);
  const [mutating, setMutating] = useState(false);

  // Sync URL params safely on mount / query change
  useEffect(() => {
    const viewParam = searchParams?.get("view");
    const qParam = searchParams?.get("q");
    const statusParam = searchParams?.get("status");
    setViewMode(viewParam === "calendar" ? "calendar" : "table");
    if (qParam !== null) setSearchQuery(qParam);
    if (
      statusParam === "Pending" ||
      statusParam === "Confirmed" ||
      statusParam === "Cancelled"
    ) {
      setStatusFilter(statusParam);
    }
  }, [searchParams]);

  const switchView = (nextView: "table" | "calendar") => {
    setViewMode(nextView);
    const params = new URLSearchParams(searchParams?.toString() || "");
    if (nextView === "calendar") params.set("view", "calendar");
    else params.delete("view");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (dateFrom && b.checkIn < dateFrom) return false;
      if (dateTo && b.checkOut > dateTo) return false;
      if (!q) return true;
      return (
        b.id.toLowerCase().includes(q) ||
        b.guestName.toLowerCase().includes(q) ||
        b.guestEmail.toLowerCase().includes(q) ||
        b.guestPhone.toLowerCase().includes(q) ||
        b.roomName.toLowerCase().includes(q)
      );
    });
  }, [bookings, statusFilter, dateFrom, dateTo, searchQuery]);

  const counts = useMemo(
    () => ({
      all: bookings.length,
      Pending: bookings.filter((b) => b.status === "Pending").length,
      Confirmed: bookings.filter((b) => b.status === "Confirmed").length,
      Cancelled: bookings.filter((b) => b.status === "Cancelled").length,
    }),
    [bookings]
  );

  const executeStatusUpdate = async () => {
    if (!confirmAction || mutating) return;
    setMutating(true);
    try {
      await updateBookingStatus(
        confirmAction.booking.id,
        confirmAction.targetStatus
      );
      if (selectedBooking?.id === confirmAction.booking.id) {
        setSelectedBooking({
          ...selectedBooking,
          status: confirmAction.targetStatus,
        });
      }
      toast.success(
        `Reservation ${confirmAction.booking.id} updated to ${confirmAction.targetStatus}.`
      );
      setConfirmAction(null);
    } catch {
      toast.error("Failed to update reservation status.");
    } finally {
      setMutating(false);
    }
  };

  const exportCsv = () => {
    const headers = [
      "ID",
      "Guest Name",
      "Email",
      "Phone",
      "Room",
      "Check-In",
      "Check-Out",
      "Guests",
      "Discount",
      "Total USD",
      "Status",
    ];
    const lines = filteredBookings.map((b) =>
      [
        b.id,
        `"${b.guestName.replace(/"/g, '""')}"`,
        b.guestEmail,
        b.guestPhone,
        `"${b.roomName.replace(/"/g, '""')}"`,
        b.checkIn,
        b.checkOut,
        b.guestsCount,
        b.discountAmount,
        b.totalAmount,
        b.status,
      ].join(",")
    );
    const blob = new Blob([[headers.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "annapurna-bookings.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filteredBookings.length} booking records.`);
  };

  const columns: LegacyColumnDef<BookingRecord, unknown>[] = [
    {
      accessorKey: "id",
      header: "Booking ID",
      cell: ({ row }) => (
        <span className="admin-mono text-[12.5px] font-medium text-[var(--adm-text-sec)]">
          {row.original.id}
        </span>
      ),
    },
    {
      accessorKey: "guestName",
      header: "Guest",
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5 min-w-[160px]">
          <span className="w-8 h-8 rounded-full bg-[var(--adm-subtle)] border border-[var(--adm-border)] flex items-center justify-center text-[11px] font-semibold text-[var(--adm-text)] shrink-0">
            {getInitials(row.original.guestName)}
          </span>
          <div className="min-w-0">
            <p className="font-medium text-[var(--adm-text)] truncate">
              {row.original.guestName}
            </p>
            <p className="text-[12px] text-[var(--adm-muted)] truncate">
              {row.original.guestEmail}
            </p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "roomName",
      header: "Room",
      cell: ({ row }) => (
        <span className="text-[var(--adm-text-sec)] font-medium">
          {row.original.roomName}
        </span>
      ),
    },
    {
      accessorKey: "checkIn",
      header: "Check-in",
      cell: ({ row }) => (
        <span className="tabular-nums text-[var(--adm-text-sec)] whitespace-nowrap">
          {row.original.checkIn}
        </span>
      ),
    },
    {
      accessorKey: "checkOut",
      header: "Check-out",
      cell: ({ row }) => (
        <span className="tabular-nums text-[var(--adm-text-sec)] whitespace-nowrap">
          {row.original.checkOut}
        </span>
      ),
    },
    {
      id: "nights",
      header: "Nights",
      accessorFn: (row) => calcNights(row.checkIn, row.checkOut),
      cell: ({ row }) => (
        <span className="tabular-nums text-[var(--adm-text-sec)]">
          {calcNights(row.original.checkIn, row.original.checkOut)}
        </span>
      ),
    },
    {
      accessorKey: "guestsCount",
      header: "Guests",
      cell: ({ row }) => (
        <span className="tabular-nums text-[var(--adm-text-sec)]">
          {row.original.guestsCount}
        </span>
      ),
    },
    {
      accessorKey: "totalAmount",
      header: "Total",
      cell: ({ row }) => (
        <div className="whitespace-nowrap">
          <span className="font-semibold tabular-nums text-[var(--adm-text)]">
            ${row.original.totalAmount}
          </span>
          {row.original.discountAmount > 0 && (
            <span className="block text-[11px] text-[var(--adm-success)] tabular-nums">
              -${row.original.discountAmount}
            </span>
          )}
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge label={row.original.status} />,
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => {
        const b = row.original;
        return (
          <div
            className="flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {b.status === "Pending" && (
              <>
                <button
                  type="button"
                  title="Approve booking"
                  aria-label={`Approve ${b.id}`}
                  onClick={() =>
                    setConfirmAction({ booking: b, targetStatus: "Confirmed" })
                  }
                  className="w-8 h-8 rounded-[7px] bg-[var(--adm-success-bg)] text-[var(--adm-success)] hover:opacity-85 flex items-center justify-center cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  title="Reject booking"
                  aria-label={`Reject ${b.id}`}
                  onClick={() =>
                    setConfirmAction({ booking: b, targetStatus: "Cancelled" })
                  }
                  className="w-8 h-8 rounded-[7px] bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] hover:opacity-85 flex items-center justify-center cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setSelectedBooking(b)}
              aria-label={`Inspect reservation ${b.id}`}
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-active-nav)] text-[12.5px] font-medium text-[var(--adm-text)] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View</span>
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader
          title="Bookings"
          description="Manage reservations, guest arrivals and booking requests."
          actions={
            <>
              <div className="inline-flex items-center p-1 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-subtle)]">
                <button
                  type="button"
                  onClick={() => switchView("table")}
                  className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-[7px] text-[13px] font-medium cursor-pointer ${
                    viewMode === "table"
                      ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                      : "text-[var(--adm-muted)]"
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Reservations</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchView("calendar")}
                  className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-[7px] text-[13px] font-medium cursor-pointer ${
                    viewMode === "calendar"
                      ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                      : "text-[var(--adm-muted)]"
                  }`}
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Availability Calendar</span>
                </button>
              </div>

              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13.5px] font-medium text-[var(--adm-text)] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </>
          }
        />

        {viewMode === "calendar" ? (
          <AvailabilityCalendar
            rooms={rooms}
            bookings={bookings}
            onSelectBooking={setSelectedBooking}
          />
        ) : (
          <div className="space-y-4">
            {/* Status Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All Bookings", count: counts.all },
                  { id: "Pending", label: "Pending", count: counts.Pending },
                  {
                    id: "Confirmed",
                    label: "Confirmed",
                    count: counts.Confirmed,
                  },
                  {
                    id: "Cancelled",
                    label: "Cancelled",
                    count: counts.Cancelled,
                  },
                ] as const
              ).map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-[8px] text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--adm-primary)] text-[var(--adm-primary-fg)]"
                        : "bg-[var(--adm-card)] border border-[var(--adm-border)] text-[var(--adm-text-sec)] hover:text-[var(--adm-text)]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11.5px] tabular-nums px-1.5 py-0.5 rounded-full ${
                        active
                          ? "bg-white/20 text-inherit"
                          : "bg-[var(--adm-subtle)] text-[var(--adm-muted)]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <DataTable
              data={filteredBookings}
              columns={columns}
              getRowId={(r) => r.id}
              onRowClick={setSelectedBooking}
              emptyTitle="No reservations match your filter"
              emptyDescription="Try clearing your search query, date boundaries, or status filter."
              emptyAction={
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setStatusFilter("all");
                    setDateFrom("");
                    setDateTo("");
                  }}
                  className="h-9 px-4 rounded-[8px] bg-[var(--adm-primary)] text-[var(--adm-primary-fg)] text-[13px] font-medium cursor-pointer"
                >
                  Reset Filters
                </button>
              }
              toolbarLeft={
                <>
                  <SearchInput
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search guest, ID, email, phone, room..."
                    className="w-full sm:w-[300px]"
                  />
                  <div className="flex items-center gap-1.5">
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      aria-label="Filter from check-in date"
                      className="h-10 px-2.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13px] text-[var(--adm-text)]"
                    />
                    <span className="text-[var(--adm-muted)] text-[12px]">
                      –
                    </span>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      aria-label="Filter to check-out date"
                      className="h-10 px-2.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[var(--adm-text)] text-[13px]"
                    />
                  </div>
                </>
              }
              renderMobileCard={(b) => (
                <div
                  onClick={() => setSelectedBooking(b)}
                  className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-4 space-y-3 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="admin-mono text-[11.5px] text-[var(--adm-muted)]">
                        {b.id}
                      </span>
                      <h3 className="text-[15px] font-semibold text-[var(--adm-text)]">
                        {b.guestName}
                      </h3>
                    </div>
                    <StatusBadge label={b.status} />
                  </div>
                  <div className="text-[13px] text-[var(--adm-text-sec)] space-y-1">
                    <p>{b.roomName}</p>
                    <p className="tabular-nums text-[var(--adm-muted)]">
                      {b.checkIn} → {b.checkOut} · {b.guestsCount} guests
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[var(--adm-border)] flex items-center justify-between">
                    <span className="font-semibold tabular-nums text-[15px] text-[var(--adm-text)]">
                      ${b.totalAmount} USD
                    </span>
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {b.status === "Pending" && (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({
                              booking: b,
                              targetStatus: "Confirmed",
                            })
                          }
                          className="h-9 px-3 rounded-[8px] bg-[var(--adm-success)] text-white text-[12.5px] font-medium"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedBooking(b)}
                        className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] text-[12.5px] font-medium text-[var(--adm-text)]"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              )}
            />
          </div>
        )}
      </div>

      <BookingDetailsDrawer
        booking={selectedBooking}
        onClose={() => setSelectedBooking(null)}
        onRequestStatusChange={(booking, targetStatus) =>
          setConfirmAction({ booking, targetStatus })
        }
      />

      <ConfirmDialog
        open={Boolean(confirmAction)}
        title={
          confirmAction?.targetStatus === "Confirmed"
            ? "Approve Reservation"
            : confirmAction?.targetStatus === "Cancelled"
              ? "Cancel Reservation"
              : "Set Reservation to Pending"
        }
        description={
          confirmAction
            ? `Change status of ${confirmAction.booking.id} for ${confirmAction.booking.guestName} (${confirmAction.booking.roomName}) to "${confirmAction.targetStatus}"?`
            : ""
        }
        confirmText={`Set to ${confirmAction?.targetStatus ?? ""}`}
        variant={
          confirmAction?.targetStatus === "Confirmed"
            ? "success"
            : confirmAction?.targetStatus === "Cancelled"
              ? "danger"
              : "warning"
        }
        loading={mutating}
        onConfirm={executeStatusUpdate}
        onCancel={() => setConfirmAction(null)}
      />
    </AdminLayout>
  );
}

export default function AdminBookingsPage() {
  return (
    <Suspense fallback={<AdminLayout><div className="h-64" /></AdminLayout>}>
      <BookingsWorkspaceInner />
    </Suspense>
  );
}
