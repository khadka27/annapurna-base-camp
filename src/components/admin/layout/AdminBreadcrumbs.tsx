"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { ROUTE_TITLES } from "./admin-nav";

export function AdminBreadcrumbs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  let currentTitle = ROUTE_TITLES[pathname] || "Dashboard";
  if (pathname === "/admin/bookings" && searchParams?.get("view") === "calendar") {
    currentTitle = "Availability Calendar";
  }
  if (pathname === "/admin/account" && searchParams?.get("section") === "website") {
    currentTitle = "Website Settings";
  }

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13.5px]">
      <Link
        href="/admin/dashboard"
        className="text-[var(--adm-muted)] hover:text-[var(--adm-text)] transition-colors hidden sm:inline"
      >
        Annapurna Admin
      </Link>
      <ChevronRight className="w-3.5 h-3.5 text-[var(--adm-muted)] hidden sm:inline" />
      <span className="font-semibold text-[var(--adm-text)] truncate">
        {currentTitle}
      </span>
    </nav>
  );
}
