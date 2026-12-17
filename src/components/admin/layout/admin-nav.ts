import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BedDouble,
  CalendarDays,
  CalendarRange,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutTemplate,
  Settings,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";

export interface AdminNavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badgeType?: "pendingBookings";
  external?: boolean;
}

export interface AdminNavGroup {
  title: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    title: "Overview",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "analytics",
        label: "Analytics",
        href: "/admin/dashboard#analytics",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        id: "bookings",
        label: "Bookings",
        href: "/admin/bookings",
        icon: CalendarRange,
        badgeType: "pendingBookings",
      },
      {
        id: "calendar",
        label: "Availability Calendar",
        href: "/admin/bookings?view=calendar",
        icon: CalendarDays,
      },
      {
        id: "rooms",
        label: "Rooms",
        href: "/admin/rooms",
        icon: BedDouble,
      },
      {
        id: "services",
        label: "Services",
        href: "/admin/services",
        icon: Sparkles,
      },
    ],
  },
  {
    title: "Content Management",
    items: [
      {
        id: "hero",
        label: "Homepage / Hero",
        href: "/admin/hero",
        icon: LayoutTemplate,
      },
      {
        id: "gallery",
        label: "Gallery",
        href: "/admin/gallery",
        icon: ImageIcon,
      },
    ],
  },
  {
    title: "Marketing",
    items: [
      {
        id: "coupons",
        label: "Discount Coupons",
        href: "/admin/coupons",
        icon: Tag,
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        id: "account",
        label: "Account Settings",
        href: "/admin/account",
        icon: ShieldCheck,
      },
      {
        id: "website-settings",
        label: "Website Settings",
        href: "/admin/account?section=website",
        icon: Settings,
      },
    ],
  },
];

export const ROUTE_TITLES: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/bookings": "Bookings",
  "/admin/rooms": "Rooms",
  "/admin/services": "Services",
  "/admin/hero": "Homepage & Hero CMS",
  "/admin/gallery": "Gallery",
  "/admin/coupons": "Discount Coupons",
  "/admin/account": "Settings",
};
