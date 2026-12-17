"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, useReducedMotion } from "framer-motion";
import { AdminSidebar } from "./AdminSidebar";
import { MobileSidebar } from "./MobileSidebar";
import { AdminHeader } from "./AdminHeader";
import { CommandMenu } from "@/components/admin/shared/CommandMenu";

const SIDEBAR_STORAGE_KEY = "abc_admin_sidebar_collapsed";

interface AdminLayoutProps {
  children: React.ReactNode;
}

function AdminLayoutInner({ children }: AdminLayoutProps) {
  const router = useRouter();
  const { status } = useSession();
  const shouldReduceMotion = useReducedMotion();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  // Persist sidebar collapsed preference safely after mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === "1") setCollapsed(true);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const toggleCollapse = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  }, []);

  // Preserve exact auth protection across every admin page
  useEffect(() => {
    if (status === "unauthenticated") {
      const isAuthFallback =
        typeof window !== "undefined" &&
        localStorage.getItem("admin_auth") === "true";
      if (!isAuthFallback) {
        router.push("/admin/login");
      }
    }
  }, [status, router]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[var(--adm-bg)] text-[var(--adm-text)] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-7 h-7 rounded-full border-2 border-[var(--adm-border)] border-t-[var(--adm-primary)] animate-spin" />
          <p className="text-[13.5px] font-medium text-[var(--adm-muted)]">
            Validating administrator session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex bg-[var(--adm-bg)] text-[var(--adm-text)]">
      <AdminSidebar collapsed={collapsed} onToggleCollapse={toggleCollapse} />
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          onOpenMobileSidebar={() => setMobileOpen(true)}
          onOpenCommandMenu={() => setCommandOpen(true)}
        />

        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[1600px] mx-auto"
          >
            {children}
          </motion.div>
        </main>
      </div>

      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}

export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--adm-bg)] text-[var(--adm-text)] p-8">
          <div className="h-8 w-48 rounded-lg bg-[var(--adm-border)]/50 animate-pulse" />
        </div>
      }
    >
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </Suspense>
  );
}
