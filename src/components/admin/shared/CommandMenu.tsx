"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  BedDouble,
  CalendarRange,
  Command,
  FileText,
  Image as ImageIcon,
  Search,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { ADMIN_NAV_GROUPS } from "@/components/admin/layout/admin-nav";

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  href: string;
  badge?: string;
}

export function CommandMenu({ open, onClose }: CommandMenuProps) {
  const router = useRouter();
  const { bookings, rooms, services, coupons } = useCms();
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const items: CommandItem[] = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: CommandItem[] = [];

    // Navigation routes
    for (const group of ADMIN_NAV_GROUPS) {
      for (const nav of group.items) {
        if (
          !q ||
          nav.label.toLowerCase().includes(q) ||
          group.title.toLowerCase().includes(q)
        ) {
          list.push({
            id: `nav-${nav.id}`,
            group: "Navigation",
            label: nav.label,
            subtitle: group.title,
            href: nav.href,
          });
        }
      }
    }

    // Quick Create shortcuts
    const quickCreates: CommandItem[] = [
      {
        id: "create-room",
        group: "Quick Actions",
        label: "Add New Room",
        subtitle: "Open Rooms manager",
        href: "/admin/rooms?action=new",
      },
      {
        id: "create-service",
        group: "Quick Actions",
        label: "Add Guesthouse Service",
        subtitle: "Open Services manager",
        href: "/admin/services?action=new",
      },
      {
        id: "create-coupon",
        group: "Quick Actions",
        label: "Create Discount Coupon",
        subtitle: "Open Coupons manager",
        href: "/admin/coupons?action=new",
      },
      {
        id: "upload-gallery",
        group: "Quick Actions",
        label: "Upload Gallery Photography",
        subtitle: "Open Media Library",
        href: "/admin/gallery",
      },
    ];
    for (const act of quickCreates) {
      if (!q || act.label.toLowerCase().includes(q)) list.push(act);
    }

    // Bookings search
    if (q) {
      for (const b of bookings) {
        if (
          b.id.toLowerCase().includes(q) ||
          b.guestName.toLowerCase().includes(q) ||
          b.roomName.toLowerCase().includes(q) ||
          b.guestEmail.toLowerCase().includes(q)
        ) {
          list.push({
            id: `bk-${b.id}`,
            group: "Bookings",
            label: `${b.guestName} · ${b.roomName}`,
            subtitle: `${b.checkIn} → ${b.checkOut} · $${b.totalAmount}`,
            href: `/admin/bookings?q=${encodeURIComponent(b.id)}`,
            badge: b.status,
          });
        }
      }

      for (const r of rooms) {
        if (
          r.name.toLowerCase().includes(q) ||
          r.view.toLowerCase().includes(q)
        ) {
          list.push({
            id: `rm-${r.id}`,
            group: "Rooms",
            label: r.name,
            subtitle: `$${r.pricePerNight}/night · Up to ${r.capacity} guests`,
            href: `/admin/rooms?q=${encodeURIComponent(r.name)}`,
            badge: r.available ? "Available" : "Unavailable",
          });
        }
      }

      for (const s of services) {
        if (
          s.title.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
        ) {
          list.push({
            id: `srv-${s.id}`,
            group: "Services",
            label: s.title,
            subtitle: s.category,
            href: `/admin/services?q=${encodeURIComponent(s.title)}`,
          });
        }
      }

      for (const c of coupons) {
        if (c.code.toLowerCase().includes(q)) {
          list.push({
            id: `cpn-${c.code}`,
            group: "Coupons",
            label: c.code,
            subtitle: `${c.discountPercent}% discount`,
            href: `/admin/coupons`,
            badge: c.active ? "Active" : "Inactive",
          });
        }
      }
    }

    return list.slice(0, 14);
  }, [query, bookings, rooms, services, coupons]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          items.length === 0 ? 0 : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          items.length === 0
            ? 0
            : (prev - 1 + items.length) % items.length
        );
      } else if (e.key === "Enter" && items[activeIndex]) {
        e.preventDefault();
        const target = items[activeIndex];
        onClose();
        router.push(target.href);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, items, activeIndex, onClose, router]);

  const getGroupIcon = (group: string) => {
    switch (group) {
      case "Bookings":
        return CalendarRange;
      case "Rooms":
        return BedDouble;
      case "Services":
        return Sparkles;
      case "Coupons":
        return Tag;
      case "Quick Actions":
        return ImageIcon;
      default:
        return FileText;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Admin command palette"
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.98, y: -6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: -6 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[580px] rounded-[14px] border border-[var(--adm-border)] bg-[var(--adm-card)] shadow-[0_24px_64px_rgba(0,0,0,0.22)] overflow-hidden"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 px-4 h-12 border-b border-[var(--adm-border)]">
              <Search className="w-4 h-4 text-[var(--adm-muted)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search bookings, rooms, services, or jump to a page..."
                className="flex-1 bg-transparent text-[14px] text-[var(--adm-text)] placeholder-[var(--adm-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="w-7 h-7 rounded-[6px] flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
              {items.length === 0 ? (
                <div className="py-10 text-center text-[13.5px] text-[var(--adm-muted)]">
                  No matching pages or records for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                items.map((item, idx) => {
                  const Icon = getGroupIcon(item.group);
                  const isActive = idx === activeIndex;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-[9px] text-left transition-colors ${
                        isActive
                          ? "bg-[var(--adm-active-nav)] text-[var(--adm-text)]"
                          : "text-[var(--adm-text-sec)]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 text-[var(--adm-muted)] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-medium text-[var(--adm-text)] truncate">
                            {item.label}
                          </p>
                          {item.subtitle && (
                            <p className="text-[12px] text-[var(--adm-muted)] truncate">
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full border border-[var(--adm-border)] text-[var(--adm-muted)] shrink-0">
                        {item.badge || item.group}
                      </span>
                    </Link>
                  );
                })
              )}
            </div>

            {/* Keyboard Hint Footer */}
            <div className="px-4 py-2.5 border-t border-[var(--adm-border)] bg-[var(--adm-subtle)]/50 flex items-center justify-between text-[11.5px] text-[var(--adm-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="w-3.5 h-3.5" />
                Use ↑↓ arrows and Enter to navigate
              </span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
