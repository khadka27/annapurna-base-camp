"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  ImagePlus,
  LayoutGrid,
  List,
  Loader2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useCms, type GalleryItem } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { SearchInput } from "@/components/admin/shared/SearchInput";
import { EmptyState } from "@/components/admin/shared/EmptyState";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

const GALLERY_CATEGORY_OPTIONS = [
  "Guest House",
  "Restaurant & Dining",
  "Mountains & Peaks",
  "Lodge Life",
  "Sanctuary",
  "Suites",
  "Dining",
  "Peaks",
];

export default function AdminGalleryPage() {
  const { gallery, rooms, addGalleryItem, deleteGalleryItem } = useCms();
  const { toast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const [view, setView] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest" | "title">(
    "newest"
  );

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [inspectorItem, setInspectorItem] = useState<GalleryItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  // Upload Panel state
  const [uploadCategory, setUploadCategory] = useState("Guest House");
  const [customTitle, setCustomTitle] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [mutating, setMutating] = useState(false);

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    for (const g of gallery) {
      if (g.category?.trim()) set.add(g.category.trim());
    }
    return Array.from(set);
  }, [gallery]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = gallery.filter((g) => {
      if (categoryFilter !== "all" && g.category !== categoryFilter)
        return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.imageUrl.toLowerCase().includes(q)
      );
    });

    if (sortOrder === "title") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortOrder === "oldest") {
      return [...list].reverse();
    }
    return list;
  }, [gallery, categoryFilter, searchQuery, sortOrder]);

  const handleMultiFileUpload = async (files: FileList | File[]) => {
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (arr.length === 0) return;

    setUploadProgress({ done: 0, total: arr.length });
    let uploadedCount = 0;

    for (let i = 0; i < arr.length; i++) {
      const file = arr[i];
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (data?.success && data?.url) {
          const cleanName =
            arr.length === 1 && customTitle.trim()
              ? customTitle.trim()
              : file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
          await addGalleryItem({
            title: cleanName,
            category: uploadCategory,
            imageUrl: data.url,
          });
          uploadedCount++;
        }
      } catch {
        // Continue remaining uploads
      }
      setUploadProgress({ done: i + 1, total: arr.length });
    }

    setUploadProgress(null);
    setCustomTitle("");
    if (uploadedCount > 0) {
      toast.success(
        `Uploaded and published ${uploadedCount} photograph${
          uploadedCount === 1 ? "" : "s"
        }.`
      );
    } else {
      toast.error("Failed to upload selected image(s).");
    }
  };

  const handleUrlPublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customUrl.trim()) {
      toast.warning("Enter both an image caption and image URL.");
      return;
    }
    setMutating(true);
    try {
      await addGalleryItem({
        title: customTitle.trim(),
        category: uploadCategory,
        imageUrl: customUrl.trim(),
      });
      toast.success(`Published "${customTitle.trim()}" to gallery.`);
      setCustomTitle("");
      setCustomUrl("");
    } finally {
      setMutating(false);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const isUrlReferencedInRooms = (imageUrl: string) =>
    rooms.filter((r) => r.images.includes(imageUrl)).map((r) => r.name);

  const handleDeleteOne = async () => {
    if (!deleteTarget || mutating) return;
    setMutating(true);
    try {
      await deleteGalleryItem(deleteTarget.id);
      if (inspectorItem?.id === deleteTarget.id) setInspectorItem(null);
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget.id));
      toast.success(`Deleted "${deleteTarget.title}".`);
      setDeleteTarget(null);
    } finally {
      setMutating(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0 || mutating) return;
    setMutating(true);
    try {
      for (const id of selectedIds) {
        await deleteGalleryItem(id);
      }
      toast.success(`Deleted ${selectedIds.length} gallery photographs.`);
      setSelectedIds([]);
      setBulkDeleteOpen(false);
    } finally {
      setMutating(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader
          title="Gallery"
          description="Upload, organize, inspect, and publish mountain & guesthouse photography."
          actions={
            <div className="inline-flex items-center p-1 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-subtle)]">
              <button
                type="button"
                onClick={() => setView("grid")}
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
                onClick={() => setView("list")}
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-[7px] text-[13px] font-medium cursor-pointer ${
                  view === "list"
                    ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                    : "text-[var(--adm-muted)]"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>List</span>
              </button>
            </div>
          }
        />

        {/* Drag & Drop Multi-Image Uploader Card */}
        <section className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-semibold text-[var(--adm-text)]">
                Upload Media
              </h2>
              <p className="text-[13px] text-[var(--adm-muted)]">
                Drop multiple images at once or paste an external image URL
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="gal-upload-cat"
                className="text-[12.5px] font-medium text-[var(--adm-muted)]"
              >
                Target category:
              </label>
              <select
                id="gal-upload-cat"
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13px] text-[var(--adm-text)]"
              >
                {GALLERY_CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files?.length) {
                handleMultiFileUpload(e.dataTransfer.files);
              }
            }}
            className={`flex flex-col items-center justify-center gap-2.5 rounded-[10px] border border-dashed py-7 px-4 text-center transition-colors cursor-pointer ${
              dragOver
                ? "border-[var(--adm-accent)] bg-[var(--adm-accent)]/6"
                : "border-[var(--adm-border)] bg-[var(--adm-subtle)]/40 hover:bg-[var(--adm-subtle)]"
            }`}
          >
            {uploadProgress ? (
              <div className="flex items-center gap-2.5 text-[14px] font-medium text-[var(--adm-text)]">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--adm-accent)]" />
                <span>
                  Uploading {uploadProgress.done} of {uploadProgress.total}{" "}
                  images...
                </span>
              </div>
            ) : (
              <>
                <div className="w-10 h-10 rounded-[10px] bg-[var(--adm-card)] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)]">
                  <Upload className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[var(--adm-text)]">
                    Drop photographs here or click to select files
                  </p>
                  <p className="text-[12.5px] text-[var(--adm-muted)]">
                    Supports multi-image selection · Stored via /api/upload
                  </p>
                </div>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={Boolean(uploadProgress)}
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  handleMultiFileUpload(e.target.files);
                }
              }}
            />
          </label>

          {/* Optional Direct URL Publish */}
          <form
            onSubmit={handleUrlPublish}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-[var(--adm-border)]"
          >
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="Caption / photo title"
              className="sm:col-span-4 h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
            />
            <input
              type="text"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="Or paste image URL (/images/... or https://...)"
              className="sm:col-span-6 h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
            />
            <button
              type="submit"
              disabled={mutating}
              className="sm:col-span-2 h-10 px-4 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              <span>Publish URL</span>
            </button>
          </form>
        </section>

        {/* Filter & Bulk Selection Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search titles, categories, filenames..."
              className="w-full sm:w-[270px]"
            />

            <select
              aria-label="Filter gallery category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
            >
              <option value="all">All categories ({gallery.length})</option>
              {availableCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort gallery items"
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(
                  e.target.value as "newest" | "oldest" | "title"
                )
              }
              className="h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)]"
            >
              <option value="newest">Sort: Newest first</option>
              <option value="oldest">Sort: Oldest first</option>
              <option value="title">Sort: Title A–Z</option>
            </select>
          </div>

          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-[var(--adm-text)]">
                {selectedIds.length} selected
              </span>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="h-9 px-3 rounded-[8px] border border-[var(--adm-border)] text-[12.5px] font-medium cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setBulkDeleteOpen(true)}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[8px] bg-[var(--adm-danger)] text-white text-[12.5px] font-medium cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Selected
              </button>
            </div>
          )}
        </div>

        {/* Media Grid / List */}
        {filteredItems.length === 0 ? (
          <EmptyState
            title="No matching media assets"
            description="Upload photographs above or clear your current category/search filter."
          />
        ) : view === "list" ? (
          <div className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] divide-y divide-[var(--adm-border)] overflow-hidden">
            {filteredItems.map((item) => {
              const checked = selectedIds.includes(item.id);
              const refs = isUrlReferencedInRooms(item.imageUrl);
              return (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-[var(--adm-active-nav)]/40 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => toggleSelect(item.id)}
                      aria-label={`Select ${item.title}`}
                      aria-pressed={checked}
                      className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                        checked
                          ? "bg-[var(--adm-primary)] border-[var(--adm-primary)] text-[var(--adm-primary-fg)]"
                          : "border-[var(--adm-border)] bg-[var(--adm-card)]"
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      onClick={() => setInspectorItem(item)}
                      className="w-16 h-11 rounded-[7px] object-cover border border-[var(--adm-border)] shrink-0 cursor-pointer"
                    />

                    <div className="min-w-0">
                      <p className="font-medium text-[14px] text-[var(--adm-text)] truncate">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-[var(--adm-muted)] truncate">
                        {item.category}
                        {refs.length > 0 && ` · Used in ${refs.join(", ")}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setInspectorItem(item)}
                      className="h-8 px-3 rounded-[7px] border border-[var(--adm-border)] text-[12.5px] font-medium cursor-pointer"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label={`Delete ${item.title}`}
                      className="w-8 h-8 rounded-[7px] border border-[var(--adm-border)] hover:bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => {
              const checked = selectedIds.includes(item.id);
              const refs = isUrlReferencedInRooms(item.imageUrl);
              return (
                <article
                  key={item.id}
                  className={`rounded-[12px] border bg-[var(--adm-card)] overflow-hidden transition-all ${
                    checked
                      ? "border-[var(--adm-accent)] ring-2 ring-[var(--adm-accent)]/20"
                      : "border-[var(--adm-border)] hover:shadow-[0_6px_18px_rgba(17,24,39,0.06)]"
                  }`}
                >
                  <div className="relative aspect-[16/11] bg-[var(--adm-subtle)] group">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      onClick={() => setInspectorItem(item)}
                      className="w-full h-full object-cover cursor-pointer"
                    />

                    <button
                      type="button"
                      onClick={() => toggleSelect(item.id)}
                      aria-label={`Select ${item.title}`}
                      aria-pressed={checked}
                      className={`absolute top-2.5 left-2.5 w-6 h-6 rounded-[6px] border flex items-center justify-center shadow-sm transition-opacity cursor-pointer ${
                        checked
                          ? "bg-[var(--adm-accent)] border-[var(--adm-accent)] text-white opacity-100"
                          : "bg-white/90 border-gray-300 text-transparent md:opacity-0 md:group-hover:opacity-100"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label={`Delete ${item.title}`}
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-[8px] bg-white/92 hover:bg-white text-[#DC2626] flex items-center justify-center shadow-sm md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div
                    onClick={() => setInspectorItem(item)}
                    className="p-3.5 space-y-1 cursor-pointer"
                  >
                    <p className="text-[13.5px] font-medium text-[var(--adm-text)] truncate">
                      {item.title}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--adm-muted)]">
                      <span>{item.category}</span>
                      {refs.length > 0 && (
                        <span className="text-[var(--adm-warning)] font-medium">
                          Referenced
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Image Details Slide-Over Drawer */}
      <AnimatePresence>
        {inspectorItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectorItem(null)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end"
          >
            <motion.div
              initial={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: "100%" } : { x: "100%" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] h-full bg-[var(--adm-card)] border-l border-[var(--adm-border)] shadow-2xl flex flex-col justify-between"
            >
              <div className="px-6 py-4 border-b border-[var(--adm-border)] flex items-center justify-between">
                <h2 className="text-[16px] font-semibold text-[var(--adm-text)]">
                  Asset Details
                </h2>
                <button
                  type="button"
                  onClick={() => setInspectorItem(null)}
                  className="w-8 h-8 rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                <div className="aspect-[16/11] rounded-[12px] overflow-hidden border border-[var(--adm-border)] bg-[var(--adm-subtle)]">
                  <img
                    src={inspectorItem.imageUrl}
                    alt={inspectorItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3 text-[13.5px]">
                  <div>
                    <p className="text-[12px] text-[var(--adm-muted)]">
                      Caption / Title
                    </p>
                    <p className="font-medium text-[var(--adm-text)] mt-0.5">
                      {inspectorItem.title}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-[var(--adm-muted)]">
                      Category
                    </p>
                    <p className="font-medium text-[var(--adm-text)] mt-0.5">
                      {inspectorItem.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-[var(--adm-muted)]">
                      File Path / URL
                    </p>
                    <p className="admin-mono text-[12px] break-all text-[var(--adm-text-sec)] mt-0.5">
                      {inspectorItem.imageUrl}
                    </p>
                  </div>

                  {isUrlReferencedInRooms(inspectorItem.imageUrl).length >
                    0 && (
                    <div className="p-3.5 rounded-[10px] bg-[var(--adm-warning-bg)] text-[var(--adm-warning)] text-[12.5px] flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        This image URL is also referenced by room(s):{" "}
                        {isUrlReferencedInRooms(inspectorItem.imageUrl).join(
                          ", "
                        )}
                        .
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[var(--adm-border)] flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(inspectorItem)}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[9px] bg-[var(--adm-danger)] text-white text-[13.5px] font-medium cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Asset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete gallery photograph"
        description={
          deleteTarget
            ? `Permanently delete "${deleteTarget.title}" from the media library?${
                isUrlReferencedInRooms(deleteTarget.imageUrl).length > 0
                  ? ` Note: This URL is referenced by ${isUrlReferencedInRooms(
                      deleteTarget.imageUrl
                    ).join(", ")}.`
                  : ""
              }`
            : ""
        }
        confirmText="Delete Photo"
        variant="danger"
        loading={mutating}
        onConfirm={handleDeleteOne}
        onCancel={() => setDeleteTarget(null)}
      />

      <ConfirmDialog
        open={bulkDeleteOpen}
        title={`Delete ${selectedIds.length} photographs?`}
        description="Selected items will be permanently removed from the gallery database."
        confirmText="Delete All Selected"
        variant="danger"
        loading={mutating}
        onConfirm={handleBulkDelete}
        onCancel={() => setBulkDeleteOpen(false)}
      />
    </AdminLayout>
  );
}
