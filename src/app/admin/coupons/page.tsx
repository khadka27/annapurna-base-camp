"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Percent,
  Plus,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useCms, type CouponItem } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { MetricCard } from "@/components/admin/dashboard/MetricCard";
import { DataTable } from "@/components/admin/shared/DataTable";
import { SearchInput } from "@/components/admin/shared/SearchInput";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

function AdminCouponsInner() {
  const searchParams = useSearchParams();
  const {
    coupons,
    bookings,
    addCoupon,
    toggleCouponActive,
    updateCoupon,
    deleteCoupon,
  } = useCms();
  const { toast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "inactive"
  >("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<CouponItem | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [discountInput, setDiscountInput] = useState(15);
  const [activeInput, setActiveInput] = useState(true);
  const [formError, setFormError] = useState("");

  const [toggleTarget, setToggleTarget] = useState<CouponItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CouponItem | null>(null);
  const [mutating, setMutating] = useState(false);

  useEffect(() => {
    if (searchParams?.get("action") === "new") {
      setEditingCoupon(null);
      setCodeInput("");
      setDiscountInput(15);
      setActiveInput(true);
      setModalOpen(true);
    }
  }, [searchParams]);

  const redemptionsByCode = useMemo(() => {
    const map = new Map<string, number>();
    for (const b of bookings) {
      if (b.status === "Cancelled" || !b.couponCode) continue;
      const key = b.couponCode.toUpperCase();
      map.set(key, (map.get(key) || 0) + 1);
    }
    return map;
  }, [bookings]);

  const totalRedemptions = useMemo(() => {
    let total = 0;
    for (const count of redemptionsByCode.values()) total += count;
    return total;
  }, [redemptionsByCode]);

  const activeCount = coupons.filter((c) => c.active).length;
  const inactiveCount = coupons.length - activeCount;

  const filteredCoupons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return coupons.filter((c) => {
      if (statusFilter === "active" && !c.active) return false;
      if (statusFilter === "inactive" && c.active) return false;
      if (!q) return true;
      return c.code.toLowerCase().includes(q);
    });
  }, [coupons, statusFilter, searchQuery]);

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((curr) => (curr === code ? null : curr));
      }, 1800);
    } catch {
      // Clipboard fallback
    }
  };

  const openCreateModal = () => {
    setEditingCoupon(null);
    setCodeInput("");
    setDiscountInput(15);
    setActiveInput(true);
    setFormError("");
    setModalOpen(true);
  };

  const openEditModal = (c: CouponItem) => {
    setEditingCoupon(c);
    setCodeInput(c.code);
    setDiscountInput(c.discountPercent);
    setActiveInput(c.active);
    setFormError("");
    setModalOpen(true);
  };

  const handleSubmitModal = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const normalized = codeInput.trim().toUpperCase();
    if (!normalized || normalized.length < 3) {
      setFormError("Coupon code must be at least 3 characters.");
      return;
    }
    if (discountInput <= 0 || discountInput > 100) {
      setFormError("Discount percentage must be between 1% and 100%.");
      return;
    }

    if (
      !editingCoupon &&
      coupons.some((c) => c.code.toUpperCase() === normalized)
    ) {
      setFormError(`Coupon "${normalized}" already exists.`);
      return;
    }

    setMutating(true);
    try {
      if (editingCoupon) {
        await updateCoupon(editingCoupon.code, {
          code: normalized,
          discountPercent: Number(discountInput),
          active: activeInput,
        });
        toast.success(`Updated coupon "${normalized}".`);
      } else {
        await addCoupon({
          code: normalized,
          discountPercent: Number(discountInput),
          active: activeInput,
        });
        toast.success(`Created coupon "${normalized}" (${discountInput}% off).`);
      }
      setModalOpen(false);
    } finally {
      setMutating(false);
    }
  };

  const handleConfirmToggle = async () => {
    if (!toggleTarget || mutating) return;
    setMutating(true);
    try {
      const next = !toggleTarget.active;
      await toggleCouponActive(toggleTarget.code, next);
      toast.info(
        `Coupon "${toggleTarget.code}" ${next ? "activated" : "deactivated"}.`
      );
      setToggleTarget(null);
    } finally {
      setMutating(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || mutating) return;
    setMutating(true);
    try {
      await deleteCoupon(deleteTarget.code);
      toast.success(`Deleted coupon "${deleteTarget.code}".`);
      setDeleteTarget(null);
    } finally {
      setMutating(false);
    }
  };

  const columns: LegacyColumnDef<CouponItem, unknown>[] = [
    {
      accessorKey: "code",
      header: "Coupon Code",
      cell: ({ row }) => {
        const code = row.original.code;
        return (
          <div className="flex items-center gap-2">
            <span className="admin-mono text-[13.5px] font-semibold px-2.5 py-1 rounded-[7px] bg-[var(--adm-subtle)] border border-[var(--adm-border)] text-[var(--adm-text)]">
              {code}
            </span>
            <button
              type="button"
              onClick={() => copyCode(code)}
              aria-label={`Copy ${code}`}
              className="w-7 h-7 rounded-[6px] hover:bg-[var(--adm-active-nav)] flex items-center justify-center text-[var(--adm-muted)] cursor-pointer"
            >
              {copiedCode === code ? (
                <Check className="w-3.5 h-3.5 text-[var(--adm-success)]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        );
      },
    },
    {
      accessorKey: "discountPercent",
      header: "Discount",
      cell: ({ row }) => (
        <span className="font-semibold tabular-nums text-[var(--adm-text)]">
          {row.original.discountPercent}% OFF
        </span>
      ),
    },
    {
      id: "usage",
      header: "Redemptions",
      accessorFn: (c) => redemptionsByCode.get(c.code.toUpperCase()) || 0,
      cell: ({ row }) => {
        const count =
          redemptionsByCode.get(row.original.code.toUpperCase()) || 0;
        return (
          <span className="tabular-nums text-[var(--adm-text-sec)]">
            {count} {count === 1 ? "booking" : "bookings"}
          </span>
        );
      },
    },
    {
      accessorKey: "active",
      header: "Status",
      cell: ({ row }) => (
        <StatusBadge label={row.original.active ? "Active" : "Inactive"} />
      ),
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => {
        const c = row.original;
        return (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openEditModal(c)}
              className="h-8 px-2.5 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-active-nav)] text-[12.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => setToggleTarget(c)}
              className="h-8 px-2.5 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-active-nav)] text-[12.5px] font-medium cursor-pointer"
            >
              {c.active ? "Deactivate" : "Activate"}
            </button>
            <button
              type="button"
              onClick={() => setDeleteTarget(c)}
              aria-label={`Delete ${c.code}`}
              className="w-8 h-8 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] flex items-center justify-center cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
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
          title="Discount Coupons"
          description="Manage promotional booking codes and percentage discounts applied at checkout."
          actions={
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Coupon</span>
            </button>
          }
        />

        {/* Real Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <MetricCard
            index={0}
            label="Total Coupons"
            value={coupons.length}
            icon={Tag}
          />
          <MetricCard
            index={1}
            label="Active Coupons"
            value={activeCount}
            icon={CheckCircle2}
            tone="success"
          />
          <MetricCard
            index={2}
            label="Inactive Coupons"
            value={inactiveCount}
            icon={Percent}
          />
          <MetricCard
            index={3}
            label="Recorded Redemptions"
            value={totalRedemptions}
            subtitle="Matched from non-cancelled bookings"
            icon={Tag}
            tone="accent"
          />
        </div>

        <DataTable
          data={filteredCoupons}
          columns={columns}
          getRowId={(c) => c.code}
          emptyTitle="No coupons found"
          emptyDescription="Create your first promotional code or adjust your search filter."
          emptyAction={
            <button
              type="button"
              onClick={openCreateModal}
              className="h-9 px-4 rounded-[8px] bg-[var(--adm-primary)] text-[var(--adm-primary-fg)] text-[13px] font-medium cursor-pointer"
            >
              Create Coupon
            </button>
          }
          toolbarLeft={
            <>
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search coupon code..."
                className="w-full sm:w-[260px]"
              />
              <div className="inline-flex items-center p-1 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-subtle)]">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "active", label: "Active" },
                    { id: "inactive", label: "Inactive" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setStatusFilter(t.id)}
                    className={`h-8 px-3 rounded-[7px] text-[13px] font-medium cursor-pointer ${
                      statusFilter === t.id
                        ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                        : "text-[var(--adm-muted)]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </>
          }
          renderMobileCard={(c) => {
            const count = redemptionsByCode.get(c.code.toUpperCase()) || 0;
            return (
              <div className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="admin-mono text-[14px] font-semibold px-2.5 py-1 rounded bg-[var(--adm-subtle)] border border-[var(--adm-border)]">
                    {c.code}
                  </span>
                  <StatusBadge label={c.active ? "Active" : "Inactive"} />
                </div>
                <p className="text-[14px] font-medium text-[var(--adm-text)]">
                  {c.discountPercent}% OFF ·{" "}
                  <span className="text-[var(--adm-muted)] font-normal">
                    {count} {count === 1 ? "redemption" : "redemptions"}
                  </span>
                </p>
                <div className="pt-2 border-t border-[var(--adm-border)] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(c)}
                    className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] text-[12.5px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setToggleTarget(c)}
                    className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] text-[12.5px] font-medium"
                  >
                    {c.active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(c)}
                    className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] text-[var(--adm-danger)] text-[12.5px] font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          }}
        />
      </div>

      {/* Create / Edit Coupon Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !mutating && setModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.98 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98 }
              }
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] rounded-[14px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-semibold text-[var(--adm-text)]">
                  {editingCoupon ? "Edit Coupon" : "Create Coupon"}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitModal} className="space-y-4">
                {formError && (
                  <p className="p-3 rounded-[8px] bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] text-[13px] font-medium">
                    {formError}
                  </p>
                )}

                <div>
                  <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                    Coupon Code (Uppercase) *
                  </label>
                  <input
                    type="text"
                    required
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                    placeholder="e.g. ANNAPURNA15"
                    className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] admin-mono text-[14px] uppercase text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                  />
                </div>

                <div>
                  <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                    Discount Percentage (%) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    required
                    value={discountInput}
                    onChange={(e) => setDiscountInput(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] tabular-nums text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                  />
                </div>

                <label className="flex items-center justify-between p-3 rounded-[9px] border border-[var(--adm-border)] cursor-pointer">
                  <span className="text-[13.5px] font-medium text-[var(--adm-text)]">
                    Active at checkout
                  </span>
                  <input
                    type="checkbox"
                    checked={activeInput}
                    onChange={(e) => setActiveInput(e.target.checked)}
                    className="w-4 h-4 accent-[var(--adm-accent)]"
                  />
                </label>

                <div className="pt-2 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="h-10 px-4 rounded-[9px] border border-[var(--adm-border)] text-[13.5px] font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={mutating}
                    className="h-10 px-5 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium cursor-pointer"
                  >
                    {mutating
                      ? "Saving..."
                      : editingCoupon
                        ? "Save Changes"
                        : "Activate Coupon"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={Boolean(toggleTarget)}
        title={
          toggleTarget?.active ? "Deactivate coupon" : "Activate coupon"
        }
        description={
          toggleTarget
            ? `Change status of coupon "${toggleTarget.code}" to ${
                toggleTarget.active ? "Inactive" : "Active"
              }?`
            : ""
        }
        confirmText={toggleTarget?.active ? "Deactivate" : "Activate"}
        variant={toggleTarget?.active ? "warning" : "success"}
        loading={mutating}
        onConfirm={handleConfirmToggle}
        onCancel={() => setToggleTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete promo coupon"
        description={
          deleteTarget
            ? `Permanently delete coupon "${deleteTarget.code}"?`
            : ""
        }
        confirmText="Delete Coupon"
        variant="danger"
        loading={mutating}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}

export default function AdminCouponsPage() {
  return (
    <Suspense fallback={<AdminLayout><div className="h-64" /></AdminLayout>}>
      <AdminCouponsInner />
    </Suspense>
  );
}
