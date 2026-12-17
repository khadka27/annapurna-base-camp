"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { LegacyColumnDef } from "@tanstack/react-table/legacy";
import {
  Edit3,
  ExternalLink,
  LayoutGrid,
  List,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { useCms, type RoomItem } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { getRoomSlug } from "@/lib/room-utils";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { SearchInput } from "@/components/admin/shared/SearchInput";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { DataTable } from "@/components/admin/shared/DataTable";
import { EmptyState } from "@/components/admin/shared/EmptyState";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";
import {
  RoomEditorDrawer,
  type RoomFormPayload,
} from "@/components/admin/rooms/RoomEditorDrawer";

function AdminRoomsInner() {
  const searchParams = useSearchParams();
  const { rooms, addRoom, updateRoom, deleteRoom } = useCms();
  const { toast } = useToast();

  const [view, setView] = useState<"grid" | "table">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState<
    "all" | "available" | "unavailable"
  >("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState<
    "default" | "price-asc" | "price-desc" | "capacity-desc"
  >("default");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<RoomItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RoomItem | null>(null);
  const [toggleTarget, setToggleTarget] = useState<RoomItem | null>(null);
  const [mutating, setMutating] = useState(false);

  useEffect(() => {
    const qParam = searchParams?.get("q");
    const actionParam = searchParams?.get("action");
    if (qParam) setSearchQuery(qParam);
    if (actionParam === "new") {
      setEditingRoom(null);
      setDrawerOpen(true);
    }
  }, [searchParams]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const r of rooms) {
      if (r.category?.trim()) set.add(r.category.trim());
    }
    return Array.from(set);
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = rooms.filter((r) => {
      if (availabilityFilter === "available" && r.available === false)
        return false;
      if (availabilityFilter === "unavailable" && r.available !== false)
        return false;
      if (
        categoryFilter !== "all" &&
        (r.category?.trim() || "") !== categoryFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.view.toLowerCase().includes(q) ||
        (r.category || "").toLowerCase().includes(q)
      );
    });

    if (sortBy === "price-asc")
      return [...list].sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sortBy === "price-desc")
      return [...list].sort((a, b) => b.pricePerNight - a.pricePerNight);
    if (sortBy === "capacity-desc")
      return [...list].sort((a, b) => b.capacity - a.capacity);
    return list;
  }, [rooms, availabilityFilter, categoryFilter, searchQuery, sortBy]);

  const handleSaveRoom = async (
    payload: RoomFormPayload,
    editingId?: string
  ) => {
    if (editingId) {
      await updateRoom(editingId, payload);
      toast.success(`Updated "${payload.name}" cleanly.`);
    } else {
      await addRoom(payload);
      toast.success(`Published "${payload.name}" live to website.`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || mutating) return;
    setMutating(true);
    try {
      await deleteRoom(deleteTarget.id);
      toast.success(`Deleted "${deleteTarget.name}".`);
      setDeleteTarget(null);
    } finally {
      setMutating(false);
    }
  };

  const handleConfirmToggle = async () => {
    if (!toggleTarget || mutating) return;
    setMutating(true);
    try {
      const next = toggleTarget.available === false;
      await updateRoom(toggleTarget.id, { available: next });
      toast.info(
        `"${toggleTarget.name}" marked as ${
          next ? "Available" : "Unavailable"
        }.`
      );
      setToggleTarget(null);
    } finally {
      setMutating(false);
    }
  };

  const columns: LegacyColumnDef<RoomItem, unknown>[] = [
    {
      accessorKey: "name",
      header: "Room Suite",
      cell: ({ row }) => {
        const r = row.original;
        return (
          <div className="flex items-center gap-3 min-w-[210px]">
            <img
              src={r.images[0] || "/images/Lodge-in-Annapurna-base-camp.jpg"}
              alt={r.name}
              className="w-12 h-9 rounded-[7px] object-cover border border-[var(--adm-border)] shrink-0"
            />
            <div className="min-w-0">
              <p className="font-medium text-[var(--adm-text)] truncate">
                {r.name}
              </p>
              <p className="text-[12px] text-[var(--adm-muted)] truncate">
                {r.view}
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
          {row.original.category || "Standard Suite"}
        </span>
      ),
    },
    {
      accessorKey: "capacity",
      header: "Capacity",
      cell: ({ row }) => (
        <span className="tabular-nums text-[var(--adm-text-sec)]">
          {row.original.capacity} guests
        </span>
      ),
    },
    {
      accessorKey: "pricePerNight",
      header: "Nightly Rate",
      cell: ({ row }) => (
        <span className="font-semibold tabular-nums text-[var(--adm-text)]">
          ${row.original.pricePerNight}
        </span>
      ),
    },
    {
      accessorKey: "available",
      header: "Availability",
      cell: ({ row }) => (
        <StatusBadge
          label={row.original.available !== false ? "Available" : "Unavailable"}
        />
      ),
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => {
        const r = row.original;
        return (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setEditingRoom(r);
                setDrawerOpen(true);
              }}
              aria-label={`Edit ${r.name}`}
              className="h-8 px-2.5 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-active-nav)] text-[12.5px] font-medium text-[var(--adm-text)] inline-flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit
            </button>
            <Link
              href={`/rooms/${getRoomSlug(r)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Preview ${r.name}`}
              className="w-8 h-8 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-active-nav)] flex items-center justify-center text-[var(--adm-muted)]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setDeleteTarget(r)}
              aria-label={`Delete ${r.name}`}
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
          title="Rooms"
          description="Manage guesthouse rooms, nightly rates, photographs, and booking availability."
          actions={
            <>
              <div className="inline-flex items-center p-1 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-subtle)]">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                  className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-[7px] text-[13px] font-medium cursor-pointer ${
                    view === "grid"
                      ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                      : "text-[var(--adm-muted)]"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView("table")}
                  aria-label="Table view"
                  className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-[7px] text-[13px] font-medium cursor-pointer ${
                    view === "table"
                      ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                      : "text-[var(--adm-muted)]"
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Table</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingRoom(null);
                  setDrawerOpen(true);
                }}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Room</span>
              </button>
            </>
          }
        />

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search rooms, views, categories..."
              className="w-full sm:w-[280px]"
            />

            <select
              aria-label="Filter by availability"
              value={availabilityFilter}
              onChange={(e) =>
                setAvailabilityFilter(
                  e.target.value as "all" | "available" | "unavailable"
                )
              }
              className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
            >
              <option value="all">All statuses ({rooms.length})</option>
              <option value="available">Available only</option>
              <option value="unavailable">Unavailable only</option>
            </select>

            {categories.length > 0 && (
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
              >
                <option value="all">All categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            )}
          </div>

          <select
            aria-label="Sort rooms"
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value as
                  | "default"
                  | "price-asc"
                  | "price-desc"
                  | "capacity-desc"
              )
            }
            className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)] self-start md:self-auto"
          >
            <option value="default">Sort: Default order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="capacity-desc">Guest Capacity</option>
          </select>
        </div>

        {/* Rooms Content */}
        {view === "table" ? (
          <DataTable
            data={filteredRooms}
            columns={columns}
            getRowId={(r) => r.id}
            emptyTitle="No matching rooms"
            emptyDescription="Try clearing your search or adding a new guesthouse room."
          />
        ) : filteredRooms.length === 0 ? (
          <EmptyState
            title="No rooms match your filter"
            description="Adjust your filters or add a new room suite."
            action={
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setAvailabilityFilter("all");
                  setCategoryFilter("all");
                }}
                className="h-9 px-4 rounded-[8px] bg-[var(--adm-primary)] text-[var(--adm-primary-fg)] text-[13px] font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredRooms.map((room) => (
              <article
                key={room.id}
                className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(17,24,39,0.06)]"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[var(--adm-subtle)] overflow-hidden">
                    <img
                      src={
                        room.images[0] ||
                        "/images/Lodge-in-Annapurna-base-camp.jpg"
                      }
                      alt={room.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <StatusBadge
                        label={
                          room.available !== false ? "Available" : "Unavailable"
                        }
                      />
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[12px] font-medium text-[var(--adm-muted)]">
                          {room.category || "Sanctuary Room"}
                        </p>
                        <h3 className="text-[16px] font-semibold text-[var(--adm-text)] truncate mt-0.5">
                          {room.name}
                        </h3>
                      </div>
                      <span className="text-[16px] font-semibold tabular-nums text-[var(--adm-text)] shrink-0">
                        ${room.pricePerNight}
                        <span className="text-[12px] font-normal text-[var(--adm-muted)]">
                          /nt
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[13px] text-[var(--adm-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {room.capacity} guests
                      </span>
                      <span>·</span>
                      <span className="truncate">{room.view}</span>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[var(--adm-border)] bg-[var(--adm-subtle)]/35 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setToggleTarget(room)}
                    className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[12.5px] font-medium text-[var(--adm-text)] cursor-pointer"
                  >
                    {room.available !== false
                      ? "Mark Unavailable"
                      : "Mark Available"}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingRoom(room);
                        setDrawerOpen(true);
                      }}
                      className="inline-flex items-center gap-1 h-9 px-3 rounded-[8px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[12.5px] font-medium cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <Link
                      href={`/rooms/${getRoomSlug(room)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Preview room on live site"
                      aria-label={`Preview ${room.name}`}
                      className="w-9 h-9 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] flex items-center justify-center text-[var(--adm-text-sec)]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(room)}
                      aria-label={`Delete ${room.name}`}
                      className="w-9 h-9 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <RoomEditorDrawer
        open={drawerOpen}
        editingRoom={editingRoom}
        onClose={() => setDrawerOpen(false)}
        onSave={handleSaveRoom}
        onToastError={(m) => toast.error(m)}
        onToastSuccess={(m) => toast.success(m)}
      />

      <ConfirmDialog
        open={Boolean(toggleTarget)}
        title={
          toggleTarget?.available !== false
            ? "Mark room as unavailable"
            : "Mark room as available"
        }
        description={
          toggleTarget
            ? `Change booking visibility for "${toggleTarget.name}" to ${
                toggleTarget.available !== false ? "Unavailable" : "Available"
              }?`
            : ""
        }
        confirmText={
          toggleTarget?.available !== false
            ? "Mark Unavailable"
            : "Mark Available"
        }
        variant={toggleTarget?.available !== false ? "warning" : "success"}
        loading={mutating}
        onConfirm={handleConfirmToggle}
        onCancel={() => setToggleTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete room suite"
        description={
          deleteTarget
            ? `Permanently delete "${deleteTarget.name}" from the database? This cannot be undone.`
            : ""
        }
        confirmText="Delete Room"
        variant="danger"
        loading={mutating}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}

export default function AdminRoomsPage() {
  return (
    <Suspense fallback={<AdminLayout><div className="h-64" /></AdminLayout>}>
      <AdminRoomsInner />
    </Suspense>
  );
}
