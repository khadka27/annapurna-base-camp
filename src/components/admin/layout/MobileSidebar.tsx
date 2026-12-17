"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, LogOut, Monitor, Moon, Sun, X } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { ADMIN_NAV_GROUPS } from "./admin-nav";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { bookings } = useCms();
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  const pendingCount = bookings.filter((b) => b.status === "Pending").length;
  const adminName = session?.user?.name || "Himalayan Admin";
  const adminEmail = session?.user?.email || "admin@annapurna.com";

  useEffect(() => {
    onClose();
  }, [pathname, searchParams, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const isNavActive = (href: string) => {
    if (href === "/admin/bookings?view=calendar") {
      return pathname === "/admin/bookings" && searchParams?.get("view") === "calendar";
    }
    if (href === "/admin/bookings") {
      return pathname === "/admin/bookings" && searchParams?.get("view") !== "calendar";
    }
    if (href === "/admin/account?section=website") {
      return pathname === "/admin/account" && searchParams?.get("section") === "website";
    }
    if (href === "/admin/account") {
      return pathname === "/admin/account" && searchParams?.get("section") !== "website";
    }
    return pathname === href;
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/45 backdrop-blur-[2px] flex"
            onClick={onClose}
          >
            <motion.aside
              initial={shouldReduceMotion ? { x: 0 } : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: "-100%" } : { x: "-100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile admin navigation"
              className="w-[288px] max-w-[85vw] h-full bg-[var(--adm-sidebar)] border-r border-[var(--adm-border)] flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--adm-border)] shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[9px] bg-[var(--adm-primary)] text-[var(--adm-primary-fg)] flex items-center justify-center">
                    <svg viewBox="0 0 28 28" fill="none" className="w-4 h-4">
                      <path
                        d="M3 22L10.5 9.5L15.5 17.5L19 12.5L25 22H3Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[var(--adm-text)]">
                      Annapurna Admin
                    </p>
                    <p className="text-[11px] text-[var(--adm-muted)]">
                      Guesthouse management
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation drawer"
                  className="min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
                {ADMIN_NAV_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-1">
                    <p className="px-2.5 pb-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--adm-muted)]">
                      {group.title}
                    </p>
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = isNavActive(item.href);
                        const showBadge =
                          item.badgeType === "pendingBookings" &&
                          pendingCount > 0;
                        return (
                          <Link
                            key={item.id}
                            href={item.href}
                            className={`flex items-center justify-between px-3 min-h-[44px] rounded-[9px] text-[14px] font-medium transition-colors ${
                              active
                                ? "bg-[var(--adm-active-nav)] text-[var(--adm-text)] border border-[var(--adm-border)]/70"
                                : "text-[var(--adm-text-sec)] hover:bg-[var(--adm-active-nav)]/60"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <Icon className="w-[17px] h-[17px] text-[var(--adm-muted)]" />
                              <span>{item.label}</span>
                            </span>
                            {showBadge && (
                              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[var(--adm-warning-bg)] text-[var(--adm-warning)] text-[11px] font-semibold tabular-nums">
                                {pendingCount}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="pt-2 border-t border-[var(--adm-border)]">
                  <Link
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 min-h-[44px] rounded-[9px] text-[14px] font-medium text-[var(--adm-text-sec)] hover:bg-[var(--adm-active-nav)]/60"
                  >
                    <ExternalLink className="w-[17px] h-[17px] text-[var(--adm-muted)]" />
                    <span>View Website</span>
                  </Link>
                </div>
              </nav>

              {/* Drawer Footer */}
              <div className="border-t border-[var(--adm-border)] p-4 space-y-3 shrink-0">
                <div>
                  <p className="text-[13px] font-semibold text-[var(--adm-text)] truncate">
                    {adminName}
                  </p>
                  <p className="text-[12px] text-[var(--adm-muted)] truncate">
                    {adminEmail}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setTheme(
                        theme === "light"
                          ? "dark"
                          : theme === "dark"
                            ? "system"
                            : "light"
                      )
                    }
                    className="flex-1 min-h-[40px] px-3 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13px] font-medium text-[var(--adm-text-sec)] inline-flex items-center justify-center gap-1.5"
                  >
                    {theme === "dark" ? (
                      <Moon className="w-4 h-4" />
                    ) : theme === "light" ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Monitor className="w-4 h-4" />
                    )}
                    <span className="capitalize">{theme || "light"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmLogoutOpen(true)}
                    className="flex-1 min-h-[40px] px-3 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13px] font-medium text-[var(--adm-danger)] inline-flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={confirmLogoutOpen}
        title="Sign out of Admin Portal"
        description="End your current administrator session and return to the login screen?"
        confirmText="Sign out"
        variant="danger"
        onConfirm={async () => {
          setConfirmLogoutOpen(false);
          localStorage.removeItem("admin_auth");
          await signOut({ callbackUrl: "/admin/login" });
        }}
        onCancel={() => setConfirmLogoutOpen(false)}
      />
    </>
  );
}
