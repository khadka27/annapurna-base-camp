"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronDown,
  ExternalLink,
  LogOut,
  Menu,
  Monitor,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
} from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { AdminBreadcrumbs } from "./AdminBreadcrumbs";
import { ConfirmDialog } from "@/components/admin/shared/ConfirmDialog";

interface AdminHeaderProps {
  onOpenMobileSidebar: () => void;
  onOpenCommandMenu: () => void;
}

export function AdminHeader({
  onOpenMobileSidebar,
  onOpenCommandMenu,
}: AdminHeaderProps) {
  const { bookings } = useCms();
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();

  const [quickCreateOpen, setQuickCreateOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  const quickRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  const pendingCount = bookings.filter((b) => b.status === "Pending").length;
  const adminName = session?.user?.name || "Himalayan Admin";
  const adminEmail = session?.user?.email || "admin@annapurna.com";
  const initials = adminName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (quickRef.current && !quickRef.current.contains(e.target as Node)) {
        setQuickCreateOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <>
      <header className="sticky top-0 z-20 h-16 shrink-0 bg-[var(--adm-header)] border-b border-[var(--adm-border)] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left: Mobile drawer button + Breadcrumbs */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation menu"
            className="lg:hidden min-w-[40px] min-h-[40px] rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-text-sec)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>

          <AdminBreadcrumbs />
        </div>

        {/* Center: Command Palette Search Trigger */}
        <button
          type="button"
          onClick={onOpenCommandMenu}
          className="hidden md:flex items-center justify-between gap-3 w-full max-w-[340px] lg:max-w-[400px] h-10 px-3.5 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-bg)] hover:border-[var(--adm-muted)]/60 text-[13.5px] text-[var(--adm-muted)] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              Search bookings, rooms, services...
            </span>
          </span>
          <kbd className="admin-mono text-[11px] px-1.5 py-0.5 rounded bg-[var(--adm-card)] border border-[var(--adm-border)] text-[var(--adm-text-sec)] shrink-0">
            Ctrl K
          </kbd>
        </button>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Mobile search icon */}
          <button
            type="button"
            onClick={onOpenCommandMenu}
            aria-label="Open search"
            className="md:hidden min-w-[40px] min-h-[40px] rounded-[8px] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-text-sec)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Quick Create Dropdown */}
          <div ref={quickRef} className="relative">
            <button
              type="button"
              onClick={() => setQuickCreateOpen((v) => !v)}
              aria-expanded={quickCreateOpen}
              className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-3.5 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Quick Create</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75 hidden sm:inline" />
            </button>

            <AnimatePresence>
              {quickCreateOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-52 rounded-[11px] border border-[var(--adm-border)] bg-[var(--adm-card)] shadow-[0_14px_34px_rgba(0,0,0,0.14)] p-1.5 z-40"
                >
                  <Link
                    href="/admin/rooms?action=new"
                    onClick={() => setQuickCreateOpen(false)}
                    className="flex items-center px-3 py-2 rounded-[7px] text-[13.5px] text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]"
                  >
                    New Room Suite
                  </Link>
                  <Link
                    href="/admin/services?action=new"
                    onClick={() => setQuickCreateOpen(false)}
                    className="flex items-center px-3 py-2 rounded-[7px] text-[13.5px] text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]"
                  >
                    New Service Perk
                  </Link>
                  <Link
                    href="/admin/coupons?action=new"
                    onClick={() => setQuickCreateOpen(false)}
                    className="flex items-center px-3 py-2 rounded-[7px] text-[13.5px] text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]"
                  >
                    New Coupon Code
                  </Link>
                  <Link
                    href="/admin/gallery"
                    onClick={() => setQuickCreateOpen(false)}
                    className="flex items-center px-3 py-2 rounded-[7px] text-[13.5px] text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]"
                  >
                    Upload Gallery Photo
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pending Bookings Notification Bell */}
          <Link
            href="/admin/bookings?status=Pending"
            aria-label={
              pendingCount > 0
                ? `${pendingCount} pending booking approvals`
                : "No pending bookings"
            }
            title={
              pendingCount > 0
                ? `${pendingCount} pending requests`
                : "All bookings reviewed"
            }
            className="relative w-10 h-10 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] flex items-center justify-center text-[var(--adm-text-sec)] transition-colors"
          >
            <Bell className="w-4 h-4" />
            {pendingCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--adm-warning)] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {pendingCount}
              </span>
            )}
          </Link>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Switch theme (current: ${theme || "light"})`}
            title={`Theme: ${theme || "light"}`}
            className="hidden sm:flex w-10 h-10 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] items-center justify-center text-[var(--adm-text-sec)] transition-colors cursor-pointer"
          >
            <ThemeIcon className="w-4 h-4" />
          </button>

          {/* View Live Site */}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="View live website"
            aria-label="View live website"
            className="hidden xl:inline-flex items-center gap-1.5 h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13px] font-medium text-[var(--adm-text-sec)] transition-colors"
          >
            <span>Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          {/* Profile Dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-expanded={profileOpen}
              aria-label="Administrator profile menu"
              className="flex items-center gap-2 h-10 pl-1.5 pr-2 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] transition-colors cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-[var(--adm-active-nav)] border border-[var(--adm-border)] flex items-center justify-center text-[11px] font-semibold text-[var(--adm-text)]">
                {initials}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[var(--adm-muted)] hidden sm:inline" />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-60 rounded-[11px] border border-[var(--adm-border)] bg-[var(--adm-card)] shadow-[0_14px_34px_rgba(0,0,0,0.14)] p-1.5 z-40"
                >
                  <div className="px-3 py-2 border-b border-[var(--adm-border)] mb-1">
                    <p className="text-[13px] font-semibold text-[var(--adm-text)] truncate">
                      {adminName}
                    </p>
                    <p className="text-[12px] text-[var(--adm-muted)] truncate">
                      {adminEmail}
                    </p>
                  </div>

                  <Link
                    href="/admin/account"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-[7px] text-[13.5px] text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)]"
                  >
                    <Settings className="w-4 h-4 text-[var(--adm-muted)]" />
                    <span>Account &amp; Security</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      setConfirmLogoutOpen(true);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-[7px] text-[13.5px] text-[var(--adm-danger)] hover:bg-[var(--adm-danger-bg)] cursor-pointer text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign out</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <ConfirmDialog
        open={confirmLogoutOpen}
        title="Sign out of Admin Portal"
        description="End your current administrator session and return to the login page?"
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
