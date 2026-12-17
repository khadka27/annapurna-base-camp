"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Laptop,
  RotateCcw,
  Save,
  Smartphone,
  Tablet,
} from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

export default function AdminHeroPage() {
  const { heroConfig, updateHeroConfig } = useCms();
  const { toast } = useToast();

  const [title, setTitle] = useState(heroConfig.title);
  const [subtitle, setSubtitle] = useState(heroConfig.subtitle);
  const [badge, setBadge] = useState(heroConfig.badge);
  const [seasonalBanner, setSeasonalBanner] = useState(
    heroConfig.seasonalBanner || "Spring 2026 Himalayan Expedition Season Open"
  );
  const [autoSpeed, setAutoSpeed] = useState(heroConfig.autoSlideSpeed);
  const [whatsappNumber, setWhatsappNumber] = useState(
    heroConfig.whatsappNumber || "9779846063557"
  );

  const [previewDevice, setPreviewDevice] = useState<
    "desktop" | "tablet" | "mobile"
  >("desktop");
  const [saving, setSaving] = useState(false);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  // Sync from DB when heroConfig loads initially
  useEffect(() => {
    setTitle(heroConfig.title);
    setSubtitle(heroConfig.subtitle);
    setBadge(heroConfig.badge);
    setSeasonalBanner(
      heroConfig.seasonalBanner ||
        "Spring 2026 Himalayan Expedition Season Open"
    );
    setAutoSpeed(heroConfig.autoSlideSpeed);
    setWhatsappNumber(heroConfig.whatsappNumber || "9779846063557");
  }, [heroConfig]);

  const isDirty =
    title !== heroConfig.title ||
    subtitle !== heroConfig.subtitle ||
    badge !== heroConfig.badge ||
    seasonalBanner !== heroConfig.seasonalBanner ||
    Number(autoSpeed) !== Number(heroConfig.autoSlideSpeed) ||
    whatsappNumber !== heroConfig.whatsappNumber;

  const handleReset = () => {
    setTitle(heroConfig.title);
    setSubtitle(heroConfig.subtitle);
    setBadge(heroConfig.badge);
    setSeasonalBanner(heroConfig.seasonalBanner);
    setAutoSpeed(heroConfig.autoSlideSpeed);
    setWhatsappNumber(heroConfig.whatsappNumber || "9779846063557");
    toast.info("Reverted unsaved homepage edits.");
  };

  const handleConfirmSave = async () => {
    setSaving(true);
    try {
      await updateHeroConfig({
        title,
        subtitle,
        badge,
        seasonalBanner,
        autoSlideSpeed: Number(autoSpeed || 5000),
        whatsappNumber,
      });
      toast.success("Homepage hero & dispatch configuration saved live.");
      setConfirmSaveOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader
          title="Homepage & Hero CMS"
          description="Edit live homepage copy, seasonal announcement banner, and WhatsApp dispatch contact."
          actions={
            <>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium ${
                  isDirty
                    ? "bg-[var(--adm-warning-bg)] text-[var(--adm-warning)]"
                    : "bg-[var(--adm-success-bg)] text-[var(--adm-success)]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isDirty ? "bg-[var(--adm-warning)]" : "bg-[var(--adm-success)]"
                  }`}
                />
                {isDirty ? "Unsaved edits" : "Live on website"}
              </span>

              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13.5px] font-medium text-[var(--adm-text)]"
              >
                <span>Open Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </>
          }
        />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Visual Form Editor */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setConfirmSaveOpen(true);
            }}
            className="xl:col-span-5 rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-5 sm:p-6 space-y-5"
          >
            <div>
              <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                Hero Headline
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                Subtitle Description
              </label>
              <textarea
                rows={3}
                required
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full px-3 py-2.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                Hero Eyebrow / Location Badge
              </label>
              <input
                type="text"
                required
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                Seasonal Banner Text
              </label>
              <input
                type="text"
                value={seasonalBanner}
                onChange={(e) => setSeasonalBanner(e.target.value)}
                className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                  Auto-Slide Speed (ms)
                </label>
                <input
                  type="number"
                  min={1500}
                  step={500}
                  required
                  value={autoSpeed}
                  onChange={(e) => setAutoSpeed(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] tabular-nums"
                />
              </div>

              <div>
                <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                  WhatsApp Dispatch Number
                </label>
                <input
                  type="text"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] admin-mono text-[13.5px] text-[var(--adm-text)]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--adm-border)] flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                disabled={!isDirty}
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] disabled:opacity-40 text-[13.5px] font-medium text-[var(--adm-text)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save &amp; Publish
              </button>
            </div>
          </form>

          {/* Right: Live Responsive Hero Preview */}
          <div className="xl:col-span-7 rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[var(--adm-border)] flex items-center justify-between gap-3">
              <p className="text-[13.5px] font-semibold text-[var(--adm-text)]">
                Live Hero Preview
              </p>

              <div className="inline-flex items-center p-1 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-subtle)]">
                {(
                  [
                    { id: "desktop", icon: Laptop, label: "Desktop preview" },
                    { id: "tablet", icon: Tablet, label: "Tablet preview" },
                    {
                      id: "mobile",
                      icon: Smartphone,
                      label: "Mobile preview",
                    },
                  ] as const
                ).map((d) => {
                  const Icon = d.icon;
                  const active = previewDevice === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setPreviewDevice(d.id)}
                      aria-label={d.label}
                      className={`w-8 h-7 rounded-[6px] flex items-center justify-center cursor-pointer ${
                        active
                          ? "bg-[var(--adm-card)] text-[var(--adm-text)] shadow-sm"
                          : "text-[var(--adm-muted)]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-[var(--adm-subtle)]/50 flex justify-center">
              <div
                className={`relative rounded-[14px] overflow-hidden border border-[var(--adm-border)] bg-[#0E1422] transition-all duration-300 ${
                  previewDevice === "desktop"
                    ? "w-full h-[410px]"
                    : previewDevice === "tablet"
                      ? "w-[540px] max-w-full h-[400px]"
                      : "w-[320px] max-w-full h-[440px]"
                }`}
              >
                <img
                  src="/images/Annapurna-Base-Camp.jpg"
                  alt="Hero preview"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(14,20,34,0.45) 0%, rgba(14,20,34,0.18) 50%, rgba(14,20,34,0.72) 100%)",
                  }}
                />

                <div className="relative z-10 h-full flex flex-col justify-between p-6 text-center text-white">
                  <div className="flex items-center justify-between text-[11px] text-white/80">
                    <span className="font-medium">Annapurna Guest House</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm">
                      {seasonalBanner}
                    </span>
                  </div>

                  <div className="space-y-2 max-w-[460px] mx-auto">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#C49552] font-semibold">
                      {badge}
                    </p>
                    <h3
                      className={`font-medium tracking-tight leading-tight ${
                        previewDevice === "mobile"
                          ? "text-[24px]"
                          : "text-[34px]"
                      }`}
                    >
                      {title}
                    </h3>
                  </div>

                  <div className="space-y-3 max-w-[420px] mx-auto">
                    <p className="text-[12.5px] text-white/85 leading-relaxed line-clamp-2">
                      {subtitle}
                    </p>
                    <span className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white text-[#0F141C] text-[12px] font-medium">
                      Book Your Stay
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmSaveOpen}
        title="Publish homepage settings"
        description="Save these updated hero texts, seasonal banner, and WhatsApp dispatch number directly to the live website?"
        confirmText="Save & Publish"
        variant="default"
        loading={saving}
        onConfirm={handleConfirmSave}
        onCancel={() => setConfirmSaveOpen(false)}
      />
    </AdminLayout>
  );
}
