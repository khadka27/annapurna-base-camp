"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Monitor,
  Moon,
  Palette,
  Save,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { PageHeader } from "@/components/admin/shared/PageHeader";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

type SettingsSection = "security" | "website" | "appearance";

function AdminAccountInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { heroConfig, updateHeroConfig } = useCms();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();

  const [section, setSection] = useState<SettingsSection>("security");

  // Account Credentials State
  const [currentEmail, setCurrentEmail] = useState("");
  const [adminName, setAdminName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [fetchingCreds, setFetchingCreds] = useState(true);
  const [savingCreds, setSavingCreds] = useState(false);
  const [credStatus, setCredStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmCredOpen, setConfirmCredOpen] = useState(false);

  // Website & WhatsApp Contact State
  const [siteTitle, setSiteTitle] = useState(heroConfig.title);
  const [seasonalBanner, setSeasonalBanner] = useState(
    heroConfig.seasonalBanner
  );
  const [whatsappNumber, setWhatsappNumber] = useState(
    heroConfig.whatsappNumber || "9779846063557"
  );
  const [savingWebsite, setSavingWebsite] = useState(false);

  useEffect(() => {
    const sec = searchParams?.get("section");
    if (sec === "website") setSection("website");
    else if (sec === "appearance") setSection("appearance");
    else setSection("security");
  }, [searchParams]);

  useEffect(() => {
    setSiteTitle(heroConfig.title);
    setSeasonalBanner(heroConfig.seasonalBanner);
    setWhatsappNumber(heroConfig.whatsappNumber || "9779846063557");
  }, [heroConfig]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/credentials");
        const data = await res.json();
        if (active && data?.success) {
          setCurrentEmail(data.email || "");
          setNewEmail(data.email || "");
          setAdminName(data.name || "Himalayan Admin");
        }
      } catch {
        // Fallback silently
      } finally {
        if (active) setFetchingCreds(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const switchSection = (next: SettingsSection) => {
    setSection(next);
    const qs = next === "security" ? "" : `?section=${next}`;
    router.replace(`${pathname}${qs}`, { scroll: false });
  };

  const handleValidateCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setCredStatus(null);
    if (!currentPassword) {
      setCredStatus({
        type: "error",
        text: "Please enter your current password to verify identity.",
      });
      return;
    }
    if (!newEmail.trim() || !newPassword) {
      setCredStatus({
        type: "error",
        text: "New email and new password are required.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredStatus({
        type: "error",
        text: "New password and confirmation password do not match.",
      });
      return;
    }
    if (newPassword.length < 4) {
      setCredStatus({
        type: "error",
        text: "Password must be at least 4 characters long.",
      });
      return;
    }
    setConfirmCredOpen(true);
  };

  const executeCredentialUpdate = async () => {
    setSavingCreds(true);
    try {
      const res = await fetch("/api/admin/credentials", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newEmail: newEmail.trim(),
          newPassword,
        }),
      });
      const data = await res.json();
      if (data?.success) {
        const msg = data.message || "Admin credentials updated successfully.";
        setCredStatus({ type: "success", text: msg });
        toast.success(msg);
        setCurrentEmail(data.email || newEmail.trim());
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setConfirmCredOpen(false);
      } else {
        const err = data?.message || "Failed to update credentials.";
        setCredStatus({ type: "error", text: err });
        toast.error(err);
        setConfirmCredOpen(false);
      }
    } catch {
      const err = "Network error updating administrator credentials.";
      setCredStatus({ type: "error", text: err });
      toast.error(err);
      setConfirmCredOpen(false);
    } finally {
      setSavingCreds(false);
    }
  };

  const handleSaveWebsite = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingWebsite(true);
    try {
      await updateHeroConfig({
        title: siteTitle,
        seasonalBanner,
        whatsappNumber,
      });
      toast.success("Website & WhatsApp configuration saved live.");
    } finally {
      setSavingWebsite(false);
    }
  };

  const navItems: {
    id: SettingsSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "security", label: "Account & Security", icon: ShieldCheck },
    { id: "website", label: "Website & Dispatch", icon: Globe },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader
          title="Settings"
          description="Manage administrator login security, website dispatch settings, and theme preferences."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Settings Navigation */}
          <nav
            aria-label="Settings sections"
            className="lg:col-span-3 rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-2 flex lg:flex-col gap-1 overflow-x-auto"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchSection(item.id)}
                  className={`flex items-center gap-2.5 px-3 h-10 rounded-[8px] text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer text-left ${
                    active
                      ? "bg-[var(--adm-active-nav)] text-[var(--adm-text)]"
                      : "text-[var(--adm-text-sec)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]/50"
                  }`}
                >
                  <Icon className="w-4 h-4 text-[var(--adm-muted)] shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Settings Panel */}
          <div className="lg:col-span-9 space-y-6">
            {section === "security" && (
              <section className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-6 sm:p-8 space-y-6">
                <div className="pb-4 border-b border-[var(--adm-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[18px] font-semibold text-[var(--adm-text)] flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-[var(--adm-accent)]" />
                      Admin Credentials &amp; Security
                    </h2>
                    <p className="text-[13.5px] text-[var(--adm-muted)] mt-1">
                      Signed in as{" "}
                      <strong className="text-[var(--adm-text)]">
                        {adminName || "Administrator"}
                      </strong>{" "}
                      ({fetchingCreds ? "Loading..." : currentEmail || "admin@annapurna.com"})
                    </p>
                  </div>
                </div>

                {credStatus && (
                  <div
                    role="alert"
                    className={`p-3.5 rounded-[10px] border text-[13.5px] flex items-center gap-2.5 ${
                      credStatus.type === "success"
                        ? "bg-[var(--adm-success-bg)] border-transparent text-[var(--adm-success)]"
                        : "bg-[var(--adm-danger-bg)] border-transparent text-[var(--adm-danger)]"
                    }`}
                  >
                    {credStatus.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{credStatus.text}</span>
                  </div>
                )}

                <form
                  onSubmit={handleValidateCredentials}
                  className="space-y-5 max-w-[620px]"
                >
                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Current Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPw ? "text" : "password"}
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Verify current administrator password"
                        className="w-full h-10 pl-3 pr-10 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPw((v) => !v)}
                        aria-label="Toggle current password visibility"
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[var(--adm-muted)] cursor-pointer"
                      >
                        {showCurrentPw ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Administrator Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="admin@annapurna.com"
                      className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        New Password *
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPw ? "text" : "password"}
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter new password"
                          className="w-full h-10 pl-3 pr-10 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPw((v) => !v)}
                          aria-label="Toggle new password visibility"
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[var(--adm-muted)] cursor-pointer"
                        >
                          {showNewPw ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                        Confirm New Password *
                      </label>
                      <input
                        type={showNewPw ? "text" : "password"}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm password"
                        className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={savingCreds}
                      className="inline-flex items-center gap-2 h-10 px-5 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Save New Credentials
                    </button>
                  </div>
                </form>
              </section>
            )}

            {section === "website" && (
              <section className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-6 sm:p-8 space-y-6">
                <div className="pb-4 border-b border-[var(--adm-border)]">
                  <h2 className="text-[18px] font-semibold text-[var(--adm-text)]">
                    Website &amp; Booking Dispatch Settings
                  </h2>
                  <p className="text-[13.5px] text-[var(--adm-muted)] mt-1">
                    Configure the official WhatsApp number and seasonal announcement stored in HeroConfig.
                  </p>
                </div>

                <form
                  onSubmit={handleSaveWebsite}
                  className="space-y-5 max-w-[620px]"
                >
                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Primary Site Headline
                    </label>
                    <input
                      type="text"
                      required
                      value={siteTitle}
                      onChange={(e) => setSiteTitle(e.target.value)}
                      className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)]"
                    />
                  </div>

                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Seasonal Banner Announcement
                    </label>
                    <input
                      type="text"
                      value={seasonalBanner}
                      onChange={(e) => setSeasonalBanner(e.target.value)}
                      className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)]"
                    />
                  </div>

                  <div>
                    <label className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5">
                      Official WhatsApp Dispatch Number
                    </label>
                    <input
                      type="text"
                      required
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className="w-full h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] admin-mono text-[14px] text-[var(--adm-text)]"
                    />
                    <p className="mt-1.5 text-[12px] text-[var(--adm-muted)]">
                      Used for instant booking reservation summaries dispatched from the website modal.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={savingWebsite}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    {savingWebsite ? "Saving..." : "Save Website Settings"}
                  </button>
                </form>
              </section>
            )}

            {section === "appearance" && (
              <section className="rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-6 sm:p-8 space-y-6">
                <div className="pb-4 border-b border-[var(--adm-border)]">
                  <h2 className="text-[18px] font-semibold text-[var(--adm-text)]">
                    Admin Appearance
                  </h2>
                  <p className="text-[13.5px] text-[var(--adm-muted)] mt-1">
                    Choose light, dark, or system appearance for the management console. Public site styling stays unaffected.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[620px]">
                  {(
                    [
                      {
                        id: "light",
                        label: "Light Mode",
                        desc: "Crisp neutral #F8F9FB canvas",
                        icon: Sun,
                      },
                      {
                        id: "dark",
                        label: "Dark Mode",
                        desc: "Focused #09090B obsidian surfaces",
                        icon: Moon,
                      },
                      {
                        id: "system",
                        label: "System Preference",
                        desc: "Follows OS color setting",
                        icon: Monitor,
                      },
                    ] as const
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = theme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTheme(opt.id)}
                        className={`p-4 rounded-[12px] border text-left transition-all cursor-pointer space-y-2 ${
                          active
                            ? "border-[var(--adm-accent)] bg-[var(--adm-active-nav)] ring-2 ring-[var(--adm-accent)]/15"
                            : "border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-subtle)]"
                        }`}
                      >
                        <Icon className="w-5 h-5 text-[var(--adm-text)]" />
                        <p className="text-[14px] font-semibold text-[var(--adm-text)]">
                          {opt.label}
                        </p>
                        <p className="text-[12px] text-[var(--adm-muted)]">
                          {opt.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmCredOpen}
        title="Confirm credential update"
        description={`Update administrator email to "${newEmail.trim()}" and save your new password?`}
        confirmText="Update Credentials"
        variant="warning"
        loading={savingCreds}
        onConfirm={executeCredentialUpdate}
        onCancel={() => setConfirmCredOpen(false)}
      />
    </AdminLayout>
  );
}

export default function AdminAccountSettingsPage() {
  return (
    <Suspense fallback={<AdminLayout><div className="h-64" /></AdminLayout>}>
      <AdminAccountInner />
    </Suspense>
  );
}
