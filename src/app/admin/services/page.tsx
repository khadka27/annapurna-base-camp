"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Eye, Plus, Trash2, X } from "lucide-react";
import { useCms, type ServiceItem } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { DynamicIcon } from "@/components/DynamicIcon";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { DataTable } from "@/components/admin/shared/DataTable";
import { SearchInput } from "@/components/admin/shared/SearchInput";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

const SERVICE_CATEGORIES: ServiceItem["category"][] = [
  "Wellness & Safety",
  "Dining & Comfort",
  "Connectivity",
  "Logistics & Transport",
];

function AdminServicesInner() {
  const searchParams = useSearchParams();
  const { services, addService, deleteService } = useCms();
  const { toast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [pricingFilter, setPricingFilter] = useState<
    "all" | "included" | "paid"
  >("all");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [previewService, setPreviewService] = useState<ServiceItem | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = useState<ServiceItem | null>(null);
  const [mutating, setMutating] = useState(false);

  // Create form state
  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<ServiceItem["category"]>("Wellness & Safety");
  const [price, setPrice] = useState(0);
  const [icon, setIcon] = useState("mountain");
  const [description, setDescription] = useState("");
  const [included, setIncluded] = useState(true);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const q = searchParams?.get("q");
    const action = searchParams?.get("action");
    if (q) setSearchQuery(q);
    if (action === "new") setDrawerOpen(true);
  }, [searchParams]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((s) => {
      if (categoryFilter !== "all" && s.category !== categoryFilter) return false;
      if (pricingFilter === "included" && !s.included) return false;
      if (pricingFilter === "paid" && s.included) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [services, categoryFilter, pricingFilter, searchQuery]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!title.trim() || title.trim().length < 3) {
      setFormError("Service title must be at least 3 characters.");
      return;
    }
    setMutating(true);
    try {
      await addService({
        title: title.trim(),
        category,
        price: included ? 0 : Number(price || 0),
        icon: icon.trim() || "mountain",
        description:
          description.trim() ||
          `${title.trim()} service at Annapurna Guest House.`,
        included,
      });
      toast.success(`Published service "${title.trim()}".`);
      setTitle("");
      setDescription("");
      setPrice(0);
      setIncluded(true);
      setDrawerOpen(false);
    } finally {
      setMutating(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || mutating) return;
    setMutating(true);
    try {
      await deleteService(deleteTarget.id);
      toast.success(`Deleted "${deleteTarget.title}".`);
      setDeleteTarget(null);
    } finally {
      setMutating(false);
    }
  };

  const columns: LegacyColumnDef<ServiceItem, unknown>[] = [
    {
      accessorKey: "title",
      header: "Service",
      cell: ({ row }) => {
        const s = row.original;
        return (
          <div className="flex items-center gap-3 min-w-[220px]">
            <span className="w-9 h-9 rounded-[8px] bg-[var(--adm-subtle)] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-text)] shrink-0">
              <DynamicIcon name={s.icon} className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-medium text-[var(--adm-text)] truncate">
                {s.title}
              </p>
              <p className="text-[12px] text-[var(--adm-muted)] truncate max-w-[320px]">
                {s.description}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => (
        <span className="text-[var(--adm-text-sec)]">
          {row.original.category}
        </span>
      ),
    },
    {
      accessorKey: "price",
      header: "Pricing",
      cell: ({ row }) => {
        const s = row.original;
        return s.included ? (
          <span className="text-[var(--adm-success)] font-medium">
            Included
          </span>
        ) : (
          <span className="tabular-nums font-medium text-[var(--adm-text)]">
            {s.price > 0 ? `$${s.price} USD` : "On request"}
          </span>
        );
      },
    },
    {
      accessorKey: "included",
      header: "Type",
      cell: ({ row }) => (
        <StatusBadge
          label={row.original.included ? "Included" : "Add-on"}
          variant={row.original.included ? "success" : "neutral"}
        />
      ),
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => {
        const s = row.original;
        return (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPreviewService(s)}
              className="h-8 px-2.5 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-active-nav)] text-[12.5px] font-medium text-[var(--adm-text)] inline-flex items-center gap-1 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Preview
            </button>
            <button
              type="button"
              onClick={() => setDeleteTarget(s)}
              aria-label={`Delete ${s.title}`}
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
          title="Services"
          description="Manage dining, hot showers, trekking assistance, connectivity, and safety facilities."
          actions={
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Service</span>
            </button>
          }
        />

        <DataTable
          data={filteredServices}
          columns={columns}
          getRowId={(s) => s.id}
          emptyTitle="No matching services"
          emptyDescription="Try clearing your search or category filter."
          toolbarLeft={
            <>
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search services..."
                className="w-full sm:w-[260px]"
              />

              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
              >
                <option value="all">All categories ({services.length})</option>
                {SERVICE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by pricing type"
                value={pricingFilter}
                onChange={(e) =>
                  setPricingFilter(
                    e.target.value as "all" | "included" | "paid"
                  )
                }
                className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
              >
                <option value="all">All pricing types</option>
                <option value="included">Complimentary / Included</option>
                <option value="paid">Paid add-on / On request</option>
              </select>
            </>
          }
          renderMobileCard={(s) => (
            <div className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-[8px] bg-[var(--adm-subtle)] border border-[var(--adm-border)] flex items-center justify-center">
                    <DynamicIcon name={s.icon} className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-[14.5px] text-[var(--adm-text)]">
                      {s.title}
                    </p>
                    <p className="text-[12px] text-[var(--adm-muted)]">
                      {s.category}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  label={s.included ? "Included" : `$${s.price}`}
                  variant={s.included ? "success" : "neutral"}
                />
              </div>
              <p className="text-[13px] text-[var(--adm-text-sec)] line-clamp-2">
                {s.description}
              </p>
              <div className="pt-2 border-t border-[var(--adm-border)] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewService(s)}
                  className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] text-[12.5px] font-medium"
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(s)}
                  className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] text-[var(--adm-danger)] text-[12.5px] font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        />
      </div>

      {/* Add Service Slide-Over Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => !mutating && setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end"
          >
            <motion.div
              initial={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: "100%" } : { x: "100%" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[460px] h-full bg-[var(--adm-card)] border-l border-[var(--adm-border)] shadow-2xl flex flex-col justify-between"
            >
              <div className="px-6 py-4 border-b border-[var(--adm-border)] flex items-center justify-between">
                <div>
                  <h2 className="text-[17px] font-semibold text-[var(--adm-text)]">
                    Add Guesthouse Service
                  </h2>
                  <p className="text-[12.5px] text-[var(--adm-muted)]">
                    Publish a facility or guest service live
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="w-9 h-9 rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                id="create-service-form"
                onSubmit={handleCreate}
                className="flex-1 overflow-y-auto p-6 space-y-5"
              >
                {formError && (
                  <p className="p-3 rounded-[8px] bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] text-[13px] font-medium">
                    {formError}
                  </p>
                )}

                <div>
                  <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Boiled Water Refill Station"
                    className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                  />
                </div>

                <div>
                  <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ServiceItem["category"])
                    }
                    className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)]"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Pricing Type
                    </label>
                    <select
                      value={included ? "true" : "false"}
                      onChange={(e) => setIncluded(e.target.value === "true")}
                      className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)]"
                    >
                      <option value="true">Included with stay</option>
                      <option value="false">Paid add-on</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Price (USD)
                    </label>
                    <input
                      type="number"
                      min={0}
                      disabled={included}
                      value={included ? 0 : price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                    Icon Key
                  </label>
                  <select
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)]"
                  >
                    <option value="mountain">Mountain</option>
                    <option value="utensils">Utensils / Dining</option>
                    <option value="flame">Flame / Hot Shower</option>
                    <option value="wifi">Wi-Fi</option>
                    <option value="activity">Activity / Medical</option>
                    <option value="helicopter">Helicopter / Transport</option>
                  </select>
                </div>

                <div>
                  <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe hours, availability, and details for guests..."
                    className="w-full px-3 py-2.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                  />
                </div>
              </form>

              <div className="px-6 py-4 border-t border-[var(--adm-border)] bg-[var(--adm-subtle)]/50 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="h-10 px-4 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="create-service-form"
                  disabled={mutating}
                  className="h-10 px-5 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium cursor-pointer"
                >
                  {mutating ? "Publishing..." : "Publish Service"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Dialog */}
      <AnimatePresence>
        {previewService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewService(null)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] rounded-[14px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <span className="w-10 h-10 rounded-[10px] bg-[var(--adm-subtle)] border border-[var(--adm-border)] flex items-center justify-center">
                  <DynamicIcon name={previewService.icon} className="w-5 h-5" />
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewService(null)}
                  className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div>
                <p className="text-[12px] font-medium text-[var(--adm-muted)]">
                  {previewService.category}
                </p>
                <h3 className="text-[18px] font-semibold text-[var(--adm-text)] mt-0.5">
                  {previewService.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--adm-text-sec)]">
                  {previewService.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--adm-border)] flex items-center justify-between text-[13px]">
                <span className="text-[var(--adm-muted)]">Pricing</span>
                <StatusBadge
                  label={
                    previewService.included
                      ? "Included with stay"
                      : previewService.price > 0
                        ? `$${previewService.price} USD`
                        : "On request"
                  }
                  variant={previewService.included ? "success" : "neutral"}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete service perk"
        description={
          deleteTarget
            ? `Permanently delete "${deleteTarget.title}" from your guesthouse services?`
            : ""
        }
        confirmText="Delete Service"
        variant="danger"
        loading={mutating}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}

export default function AdminServicesPage() {
  return (
    <Suspense fallback={<AdminLayout><div className="h-64" /></AdminLayout>}>
      <AdminServicesInner />
    </Suspense>
  );
}
