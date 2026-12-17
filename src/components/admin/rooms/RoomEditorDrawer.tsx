"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Trash2, X } from "lucide-react";
import type { RoomItem } from "@/context/CmsContext";
import { ImageUploader } from "@/components/admin/shared/ImageUploader";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

export type RoomFormPayload = Omit<RoomItem, "id">;

interface RoomEditorDrawerProps {
  open: boolean;
  editingRoom: RoomItem | null;
  onClose: () => void;
  onSave: (payload: RoomFormPayload, editingId?: string) => Promise<void>;
  onToastError?: (msg: string) => void;
  onToastSuccess?: (msg: string) => void;
}

const DEFAULT_AMENITIES = [
  "Radiant Floor Heating",
  "Panoramic Window",
  "Hot Shower Access",
  "Starlink High-Speed Wi-Fi",
  "Extra Mountain Blankets",
];

function createEmptyRoom(): RoomFormPayload {
  return {
    name: "",
    category: "Deluxe Suite",
    pricePerNight: 250,
    capacity: 2,
    size: "42 m²",
    view: "Annapurna Sanctuary View",
    rating: 4.9,
    description: "",
    images: [],
    amenities: [...DEFAULT_AMENITIES],
    featured: true,
    available: true,
    discountBadge: "",
  };
}

export function RoomEditorDrawer({
  open,
  editingRoom,
  onClose,
  onSave,
  onToastError,
  onToastSuccess,
}: RoomEditorDrawerProps) {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<RoomFormPayload>(createEmptyRoom);
  const [newAmenity, setNewAmenity] = useState("");
  const [uploadTargetUrl, setUploadTargetUrl] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    if (editingRoom) {
      setForm({
        name: editingRoom.name,
        category: editingRoom.category || "",
        pricePerNight: editingRoom.pricePerNight,
        capacity: editingRoom.capacity,
        size: editingRoom.size,
        view: editingRoom.view,
        rating: editingRoom.rating,
        description: editingRoom.description,
        images: [...editingRoom.images],
        amenities: [...editingRoom.amenities],
        featured: editingRoom.featured,
        available: editingRoom.available,
        discountBadge: editingRoom.discountBadge || "",
      });
    } else {
      setForm(createEmptyRoom());
    }
    setUploadTargetUrl("");
    setNewAmenity("");
    setErrors({});
    setDirty(false);
  }, [open, editingRoom]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !saving) {
        if (dirty) setConfirmDiscardOpen(true);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, dirty, saving, onClose]);

  const requestClose = () => {
    if (saving) return;
    if (dirty) setConfirmDiscardOpen(true);
    else onClose();
  };

  const updateField = <K extends keyof RoomFormPayload>(
    key: K,
    val: RoomFormPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setDirty(true);
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const addImageUrl = (url: string) => {
    const clean = url.trim();
    if (!clean) return;
    if (!form.images.includes(clean)) {
      updateField("images", [...form.images, clean]);
    }
    setUploadTargetUrl("");
  };

  const removeImageAt = (idx: number) => {
    updateField(
      "images",
      form.images.filter((_, i) => i !== idx)
    );
  };

  const handleAddAmenity = () => {
    const val = newAmenity.trim();
    if (!val) return;
    if (!form.amenities.includes(val)) {
      updateField("amenities", [...form.amenities, val]);
    }
    setNewAmenity("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 3) {
      errs.name = "Room name must be at least 3 characters.";
    }
    if (Number(form.pricePerNight) <= 0) {
      errs.pricePerNight = "Nightly rate must be greater than $0.";
    }
    if (Number(form.capacity) < 1) {
      errs.capacity = "Capacity must be at least 1 guest.";
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      errs.description = "Provide a concise room description (min 10 chars).";
    }
    if (form.images.length === 0) {
      errs.images = "Upload or add at least one room photograph.";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);
    try {
      await onSave(
        {
          ...form,
          name: form.name.trim(),
          category: form.category?.trim() || undefined,
          discountBadge: form.discountBadge?.trim() || undefined,
        },
        editingRoom?.id
      );
      setDirty(false);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={requestClose}
            role="dialog"
            aria-modal="true"
            aria-label={editingRoom ? `Edit ${editingRoom.name}` : "Add New Room"}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end"
          >
            <motion.div
              initial={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: "100%" } : { x: "100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[620px] h-full bg-[var(--adm-card)] border-l border-[var(--adm-border)] shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="px-6 py-4 border-b border-[var(--adm-border)] flex items-center justify-between gap-4 shrink-0">
                <div>
                  <h2 className="text-[18px] font-semibold text-[var(--adm-text)]">
                    {editingRoom ? "Edit Room" : "Add New Room"}
                  </h2>
                  <p className="text-[12.5px] text-[var(--adm-muted)]">
                    {editingRoom
                      ? `Updating ${editingRoom.name}`
                      : "Configure pricing, capacity, amenities, and photographs"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={requestClose}
                  aria-label="Close room editor"
                  className="w-9 h-9 rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Form */}
              <form
                id="room-editor-form"
                onSubmit={handleSubmit}
                className="flex-1 overflow-y-auto p-6 space-y-7"
              >
                {/* Basic Information */}
                <section className="space-y-4">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        Room Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="e.g. Royal Annapurna Base Suite"
                        className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                      {errors.name && (
                        <p className="mt-1 text-[12px] text-[var(--adm-danger)]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        Category
                      </label>
                      <input
                        type="text"
                        value={form.category || ""}
                        onChange={(e) =>
                          updateField("category", e.target.value)
                        }
                        placeholder="e.g. Sanctuary Suite"
                        className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        Badge (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.discountBadge || ""}
                        onChange={(e) =>
                          updateField("discountBadge", e.target.value)
                        }
                        placeholder="e.g. MOUNTAIN VIEW"
                        className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                    </div>
                  </div>
                </section>

                {/* Pricing & Capacity */}
                <section className="space-y-4 pt-5 border-t border-[var(--adm-border)]">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                    Pricing &amp; Capacity
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        Nightly Rate (USD) *
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={form.pricePerNight}
                        onChange={(e) =>
                          updateField("pricePerNight", Number(e.target.value))
                        }
                        className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] tabular-nums focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                      {errors.pricePerNight && (
                        <p className="mt-1 text-[12px] text-[var(--adm-danger)]">
                          {errors.pricePerNight}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        Guest Capacity *
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={form.capacity}
                        onChange={(e) =>
                          updateField("capacity", Number(e.target.value))
                        }
                        className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] tabular-nums focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        Room Size
                      </label>
                      <input
                        type="text"
                        value={form.size}
                        onChange={(e) => updateField("size", e.target.value)}
                        placeholder="e.g. 42 m²"
                        className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                    </div>
                  </div>
                </section>

                {/* Details & Description */}
                <section className="space-y-4 pt-5 border-t border-[var(--adm-border)]">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                    Room Details
                  </h3>
                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Mountain View
                    </label>
                    <input
                      type="text"
                      value={form.view}
                      onChange={(e) => updateField("view", e.target.value)}
                      placeholder="e.g. 360° Annapurna I & Fishtail View"
                      className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[13px] font-medium text-[var(--adm-text)]">
                        Description *
                      </label>
                      <span className="text-[11.5px] text-[var(--adm-muted)] tabular-nums">
                        {form.description.length} / 600
                      </span>
                    </div>
                    <textarea
                      rows={4}
                      maxLength={600}
                      value={form.description}
                      onChange={(e) =>
                        updateField("description", e.target.value)
                      }
                      placeholder="Describe room atmosphere, bedding, insulation, and views..."
                      className="w-full px-3 py-2.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                    />
                    {errors.description && (
                      <p className="mt-1 text-[12px] text-[var(--adm-danger)]">
                        {errors.description}
                      </p>
                    )}
                  </div>
                </section>

                {/* Amenities */}
                <section className="space-y-3 pt-5 border-t border-[var(--adm-border)]">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                    Amenities
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {form.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--adm-border)] bg-[var(--adm-subtle)] text-[12.5px] text-[var(--adm-text)]"
                      >
                        {amenity}
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              "amenities",
                              form.amenities.filter((a) => a !== amenity)
                            )
                          }
                          aria-label={`Remove ${amenity}`}
                          className="text-[var(--adm-muted)] hover:text-[var(--adm-danger)] cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newAmenity}
                      onChange={(e) => setNewAmenity(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddAmenity();
                        }
                      }}
                      placeholder="Add amenity (e.g. Private Bathroom)"
                      className="flex-1 h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                    />
                    <button
                      type="button"
                      onClick={handleAddAmenity}
                      className="h-10 px-3.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-subtle)] hover:bg-[var(--adm-active-nav)] text-[13px] font-medium text-[var(--adm-text)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                </section>

                {/* Images */}
                <section className="space-y-4 pt-5 border-t border-[var(--adm-border)]">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                    Room Photographs *
                  </h3>

                  {form.images.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {form.images.map((src, idx) => (
                        <div
                          key={`${src}-${idx}`}
                          className="relative aspect-[16/10] rounded-[10px] overflow-hidden border border-[var(--adm-border)] bg-[var(--adm-subtle)] group"
                        >
                          <img
                            src={src}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeImageAt(idx)}
                            aria-label="Remove room image"
                            className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          {idx === 0 && (
                            <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-black/65 text-white text-[10.5px] font-medium">
                              Cover
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <ImageUploader
                    value={uploadTargetUrl}
                    onChange={setUploadTargetUrl}
                    onUploadSuccess={(url) => {
                      addImageUrl(url);
                      onToastSuccess?.("Image uploaded and added to room.");
                    }}
                    onUploadError={onToastError}
                    label="Upload photo or paste URL"
                  />

                  {uploadTargetUrl.trim() && (
                    <button
                      type="button"
                      onClick={() => addImageUrl(uploadTargetUrl)}
                      className="h-9 px-3.5 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-subtle)] text-[13px] font-medium text-[var(--adm-text)] cursor-pointer"
                    >
                      Add pasted URL to gallery
                    </button>
                  )}

                  {errors.images && (
                    <p className="text-[12px] text-[var(--adm-danger)]">
                      {errors.images}
                    </p>
                  )}
                </section>

                {/* Availability & Publishing */}
                <section className="space-y-3 pt-5 border-t border-[var(--adm-border)]">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                    Availability &amp; Publishing
                  </h3>

                  <label className="flex items-center justify-between p-3.5 rounded-[10px] border border-[var(--adm-border)] cursor-pointer">
                    <div>
                      <p className="text-[14px] font-medium text-[var(--adm-text)]">
                        Available for Booking
                      </p>
                      <p className="text-[12px] text-[var(--adm-muted)]">
                        Allow trekkers to reserve this room online
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={form.available}
                      onChange={(e) =>
                        updateField("available", e.target.checked)
                      }
                      className="w-4 h-4 accent-[var(--adm-accent)]"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3.5 rounded-[10px] border border-[var(--adm-border)] cursor-pointer">
                    <div>
                      <p className="text-[14px] font-medium text-[var(--adm-text)]">
                        Featured on Homepage
                      </p>
                      <p className="text-[12px] text-[var(--adm-muted)]">
                        Highlight in the homepage accommodation showcase
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        updateField("featured", e.target.checked)
                      }
                      className="w-4 h-4 accent-[var(--adm-accent)]"
                    />
                  </label>
                </section>
              </form>

              {/* Sticky Save / Cancel Bar */}
              <div className="px-6 py-4 border-t border-[var(--adm-border)] bg-[var(--adm-subtle)]/50 flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  disabled={saving}
                  onClick={requestClose}
                  className="h-10 px-4 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13.5px] font-medium text-[var(--adm-text)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="room-editor-form"
                  disabled={saving}
                  className="h-10 px-5 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium transition-colors cursor-pointer disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingRoom
                      ? "Save Changes"
                      : "Publish Room"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={confirmDiscardOpen}
        title="Discard unsaved changes?"
        description="You have modified fields in this room editor. Leaving now will discard your unsaved changes."
        confirmText="Discard Changes"
        variant="warning"
        onConfirm={() => {
          setConfirmDiscardOpen(false);
          setDirty(false);
          onClose();
        }}
        onCancel={() => setConfirmDiscardOpen(false)}
      />
    </>
  );
}
