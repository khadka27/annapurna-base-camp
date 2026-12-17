"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LogOut,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { ADMIN_NAV_GROUPS } from "./admin-nav";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

interface AdminSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function AdminSidebar({
  collapsed,
  onToggleCollapse,
}: AdminSidebarProps) {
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
  const initials = adminName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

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
    if (href === "/admin/dashboard#analytics") {
      return false;
    }
    return pathname === href;
  };

  const handleConfirmLogout = async () => {
    setConfirmLogoutOpen(false);
    localStorage.removeItem("admin_auth");
    await signOut({ callbackUrl: "/admin/login" });
  };

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <>
      <aside
        aria-label="Admin sidebar navigation"
        style={{ width: collapsed ? 72 : 248 }}
        className="hidden lg:flex flex-col shrink-0 h-screen sticky top-0 border-r border-[var(--adm-border)] bg-[var(--adm-sidebar)] transition-[width] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] z-30 select-none"
      >
        {/* Sidebar Header */}
        <div
          className={`h-16 shrink-0 flex items-center border-b border-[var(--adm-border)] ${
            collapsed ? "justify-center px-2" : "justify-between px-4"
          }`}
        >
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--adm-accent)] rounded-lg"
          >
            <div className="w-8 h-8 rounded-[9px] bg-[var(--adm-primary)] text-[var(--adm-primary-fg)] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 28 28" fill="none" className="w-4 h-4" aria-hidden="true">
                <path
                  d="M3 22L10.5 9.5L15.5 17.5L19 12.5L25 22H3Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="text-[14px] font-semibold tracking-tight text-[var(--adm-text)] truncate leading-tight">
                  Annapurna Admin
                </p>
                <p className="text-[11.5px] text-[var(--adm-muted)] truncate leading-tight mt-0.5">
                  Guesthouse management
                </p>
              </div>
            )}
          </Link>

          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)] transition-colors cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Nav Groups */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-2.5 space-y-5">
          {collapsed && (
            <div className="flex justify-center pb-1">
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Expand sidebar"
                title="Expand sidebar"
                className="w-10 h-9 rounded-[8px] flex items-center justify-center text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {ADMIN_NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1">
              {!collapsed && (
                <p className="px-2.5 pb-1 text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--adm-muted)]">
                  {group.title}
                </p>
              )}

              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isNavActive(item.href);
                  const showBadge =
                    item.badgeType === "pendingBookings" && pendingCount > 0;

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={`group relative flex items-center ${
                        collapsed ? "justify-center px-0" : "justify-between px-2.5"
                      } h-10 rounded-[9px] text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--adm-accent)] ${
                        active
                          ? "text-[var(--adm-text)]"
                          : "text-[var(--adm-text-sec)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]/60"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="admin-sidebar-active"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="absolute inset-0 rounded-[9px] bg-[var(--adm-active-nav)] border border-[var(--adm-border)]/70"
                        />
                      )}

                      <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-[17px] h-[17px] shrink-0 ${
                            active
                              ? "text-[var(--adm-text)]"
                              : "text-[var(--adm-muted)] group-hover:text-[var(--adm-text)]"
                          }`}
                          strokeWidth={1.85}
                        />
                        {!collapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                      </span>

                      {!collapsed && showBadge && (
                        <span className="relative z-10 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[var(--adm-warning-bg)] text-[var(--adm-warning)] text-[11px] font-semibold tabular-nums">
                          {pendingCount}
                        </span>
                      )}

                      {collapsed && showBadge && (
                        <span
                          aria-label={`${pendingCount} pending bookings`}
                          className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[var(--adm-warning)]"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* View Website */}
          <div className="pt-1 border-t border-[var(--adm-border)]">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              title={collapsed ? "View Website" : undefined}
              className={`flex items-center ${
                collapsed ? "justify-center px-0" : "justify-between px-2.5"
              } h-10 rounded-[9px] text-[14px] font-medium text-[var(--adm-text-sec)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]/60 transition-colors`}
            >
              <span className="flex items-center gap-2.5">
                <ExternalLink
                  className="w-[17px] h-[17px] text-[var(--adm-muted)] shrink-0"
                  strokeWidth={1.85}
                />
                {!collapsed && <span>View Website</span>}
              </span>
            </Link>
          </div>
        </nav>

        {/* Sidebar Footer: Admin Profile, Theme Switcher, Sign Out */}
        <div className="shrink-0 border-t border-[var(--adm-border)] p-3 space-y-2">
          {!collapsed ? (
            <>
              <div className="flex items-center gap-2.5 px-1 py-1">
                <div className="w-8 h-8 rounded-full bg-[var(--adm-active-nav)] border border-[var(--adm-border)] flex items-center justify-center text-[12px] font-semibold text-[var(--adm-text)] shrink-0">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-[var(--adm-text)] truncate leading-tight">
                    {adminName}
                  </p>
                  <p className="text-[11.5px] text-[var(--adm-muted)] truncate leading-tight mt-0.5">
                    {adminEmail}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={cycleTheme}
                  aria-label="Toggle color theme"
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[12.5px] font-medium text-[var(--adm-text-sec)] transition-colors cursor-pointer"
                >
                  <ThemeIcon className="w-3.5 h-3.5" />
                  <span className="capitalize">{theme || "light"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmLogoutOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-danger-bg)] hover:text-[var(--adm-danger)] hover:border-transparent text-[12.5px] font-medium text-[var(--adm-text-sec)] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={cycleTheme}
                title={`Theme: ${theme || "light"}`}
                aria-label="Toggle color theme"
                className="w-10 h-9 rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-text-sec)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
              >
                <ThemeIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setConfirmLogoutOpen(true)}
                title="Sign out"
                aria-label="Sign out"
                className="w-10 h-9 rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-text-sec)] hover:bg-[var(--adm-danger-bg)] hover:text-[var(--adm-danger)] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>

      <ConfirmDialog
        open={confirmLogoutOpen}
        title="Sign out of Admin Portal"
        description="You will need to authenticate again with your administrator credentials to manage bookings and CMS content."
        confirmText="Sign out"
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setConfirmLogoutOpen(false)}
      />
    </>
  );
}
