"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, DoorOpen, XCircle } from "lucide-react";
import type { BookingRecord } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";
import { EmptyState } from "@/components/admin/shared/EmptyState";

interface TodaysOperationsProps {
  bookings: BookingRecord[];
  todayNepal: string;
  onUpdateStatus: (
    id: string,
    status: BookingRecord["status"]
  ) => Promise<void>;
}

type OpsTab = "pending" | "arrivals" | "departures" | "occupied";

export function TodaysOperations({
  bookings,
  todayNepal,
  onUpdateStatus,
}: TodaysOperationsProps) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<OpsTab>("pending");
  const [pendingAction, setPendingAction] = useState<{
    booking: BookingRecord;
    targetStatus: BookingRecord["status"];
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const buckets = useMemo(() => {
    const pending = bookings.filter((b) => b.status === "Pending");
    const arrivals = bookings.filter(
      (b) => b.status !== "Cancelled" && b.checkIn === todayNepal
    );
    const departures = bookings.filter(
      (b) => b.status !== "Cancelled" && b.checkOut === todayNepal
    );
    const occupied = bookings.filter(
      (b) =>
        b.status === "Confirmed" &&
        b.checkIn <= todayNepal &&
        b.checkOut > todayNepal
    );
    return { pending, arrivals, departures, occupied };
  }, [bookings, todayNepal]);

  const activeRows = buckets[activeTab];

  const tabs: { id: OpsTab; label: string; count: number }[] = [
    { id: "pending", label: "Pending Approvals", count: buckets.pending.length },
    { id: "arrivals", label: "Today's Arrivals", count: buckets.arrivals.length },
    {
      id: "departures",
      label: "Today's Departures",
      count: buckets.departures.length,
    },
    { id: "occupied", label: "Occupied Rooms", count: buckets.occupied.length },
  ];

  const handleConfirm = async () => {
    if (!pendingAction) return;
    setSubmitting(true);
    try {
      await onUpdateStatus(pendingAction.booking.id, pendingAction.targetStatus);
      toast.success(
        `Reservation ${pendingAction.booking.id} updated to ${pendingAction.targetStatus}.`
      );
      setPendingAction(null);
    } catch {
      toast.error("Failed to update reservation status.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] overflow-hidden">
        <div className="p-5 sm:px-6 border-b border-[var(--adm-border)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-semibold text-[var(--adm-text)]">
              Today&apos;s Operations
            </h2>
            <p className="text-[13px] text-[var(--adm-muted)] mt-0.5">
              Nepal local date ({todayNepal}) · Arrivals, departures &amp; urgent approvals
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-[8px] text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--adm-primary)] text-[var(--adm-primary-fg)]"
                      : "bg-[var(--adm-subtle)] text-[var(--adm-text-sec)] hover:text-[var(--adm-text)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[11px] tabular-nums ${
                      active
                        ? "bg-white/20 text-inherit"
                        : "bg-[var(--adm-card)] text-[var(--adm-muted)]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 sm:px-6">
          {activeRows.length === 0 ? (
            <EmptyState
              icon={activeTab === "pending" ? Clock : DoorOpen}
              title={`No ${tabs.find((t) => t.id === activeTab)?.label.toLowerCase()}`}
              description="Everything in this operational queue is currently clear."
              action={
                <Link
                  href="/admin/bookings"
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[8px] border border-[var(--adm-border)] text-[13px] font-medium text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]"
                >
                  Open All Bookings
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              }
            />
          ) : (
            <div className="divide-y divide-[var(--adm-border)]">
              {activeRows.map((b) => (
                <div
                  key={b.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="admin-mono text-[12px] font-medium px-2 py-0.5 rounded bg-[var(--adm-subtle)] border border-[var(--adm-border)] text-[var(--adm-text-sec)]">
                        {b.id}
                      </span>
                      <span className="text-[14.5px] font-semibold text-[var(--adm-text)]">
                        {b.guestName}
                      </span>
                      <StatusBadge label={b.status} />
                    </div>
                    <p className="text-[13px] text-[var(--adm-muted)]">
                      <strong className="font-medium text-[var(--adm-text-sec)]">
                        {b.roomName}
                      </strong>{" "}
                      · {b.checkIn} → {b.checkOut} · {b.guestsCount}{" "}
                      {b.guestsCount === 1 ? "guest" : "guests"} ·{" "}
                      <span className="tabular-nums font-medium text-[var(--adm-text)]">
                        ${b.totalAmount}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {b.status === "Pending" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              booking: b,
                              targetStatus: "Confirmed",
                            })
                          }
                          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[8px] bg-[var(--adm-success)] hover:opacity-90 text-white text-[13px] font-medium cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              booking: b,
                              targetStatus: "Cancelled",
                            })
                          }
                          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[8px] border border-[var(--adm-border)] hover:bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] text-[13px] font-medium cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      </>
                    )}
                    <Link
                      href={`/admin/bookings?q=${encodeURIComponent(b.id)}`}
                      className="inline-flex items-center gap-1 h-9 px-3 rounded-[8px] border border-[var(--adm-border)] hover:bg-[var(--adm-active-nav)] text-[13px] font-medium text-[var(--adm-text)]"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ConfirmDialog
        open={Boolean(pendingAction)}
        title={
          pendingAction?.targetStatus === "Confirmed"
            ? "Confirm guest reservation"
            : "Reject booking request"
        }
        description={
          pendingAction
            ? `Update reservation ${pendingAction.booking.id} for ${pendingAction.booking.guestName} (${pendingAction.booking.roomName}) to ${pendingAction.targetStatus}?`
            : ""
        }
        confirmText={
          pendingAction?.targetStatus === "Confirmed"
            ? "Approve Booking"
            : "Reject Booking"
        }
        variant={
          pendingAction?.targetStatus === "Confirmed" ? "success" : "danger"
        }
        loading={submitting}
        onConfirm={handleConfirm}
        onCancel={() => setPendingAction(null)}
      />
    </>
  );
}
