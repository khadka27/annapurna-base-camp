"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCms } from "@/context/CmsContext";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/experiences", label: "Experiences" },
  { href: "/trek", label: "ABC Trek Guide" },
  { href: "/contact", label: "Contact" },
];

function MountainLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 22L10.5 9.5L15.5 17.5L19 12.5L25 22H3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FloatingNavbar() {
  const { setSelectedRoomForBooking, rooms } = useCms();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const shouldReduceMotion = useReducedMotion();

  // Hysteresis scroll threshold (120px down, 80px up) prevents flickering near threshold
  useEffect(() => {
    let rafId = 0;
    const evaluate = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 120) return true;
        if (prev && y < 80) return false;
        return prev;
      });
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(evaluate);
    };
    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleBookStay = () => {
    setMobileOpen(false);
    if (rooms && rooms.length > 0) {
      setSelectedRoomForBooking(rooms[0]);
    }
  };

  const isFloatingPill = scrolled || !isHome;

  return (
    <>
      <motion.div
        initial={
          shouldReduceMotion || !isHome ? { opacity: 1 } : { opacity: 0, y: -20 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: isHome ? 0.15 : 0, ease: EASE }}
        className={`fixed inset-x-0 z-50 flex justify-center pointer-events-none transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFloatingPill ? "top-[14px] px-4 sm:px-6" : "top-0 px-0"
        }`}
      >
        <motion.header
          layout={!shouldReduceMotion}
          transition={{ duration: 0.45, ease: EASE }}
          className={`pointer-events-auto w-full transition-[max-width,border-radius,background-color,border-color,box-shadow,padding,color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-between ${
            isFloatingPill
              ? "max-w-[1140px] rounded-full bg-white/88 backdrop-blur-md border border-[#E7E8EB]/90 shadow-[0_12px_36px_-10px_rgba(15,20,28,0.14)] px-5 sm:px-7 py-3 text-[#0F141C]"
              : "max-w-full bg-transparent px-5 sm:px-8 lg:px-[42px] py-6 lg:py-[34px] text-white"
          }`}
        >
          {/* Left: Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF] rounded-full"
          >
            <MountainLogo className="w-5 h-5 shrink-0" />
            <span className="text-[15px] font-medium tracking-[-0.02em] whitespace-nowrap">
              Annapurna Guest House
            </span>
          </Link>

          {/* Center: Navigation Links with Framer Motion layoutId */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-[15px] font-medium tracking-[-0.01em] rounded-full transition-colors whitespace-nowrap ${
                    isFloatingPill
                      ? isActive
                        ? "text-[#0F141C]"
                        : "text-[#0F141C]/65 hover:text-[#0F141C]"
                      : isActive
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isFloatingPill
                          ? "bg-[#F2F3F5]"
                          : "bg-white/15 backdrop-blur-sm"
                      }`}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Circular Icon + BOOK STAY & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleBookStay}
              className={`hidden sm:inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer group min-h-[40px] ${
                isFloatingPill
                  ? "text-[#0F141C] hover:text-[#1B2236]"
                  : "text-white hover:text-white/90"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                  isFloatingPill
                    ? "bg-[#1B2236] text-white"
                    : "bg-white text-[#0F141C]"
                }`}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
              <span>Book Stay</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`xl:hidden w-11 h-11 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isFloatingPill
                  ? "text-[#0F141C] hover:bg-[#F2F3F5]"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </motion.header>
      </motion.div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-50 xl:hidden bg-[#0E1422] text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MountainLogo className="w-5 h-5 text-white" />
                <span className="text-[15px] font-medium">
                  Annapurna Guest House
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.05 + idx * 0.04,
                      ease: EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`py-2.5 text-3xl sm:text-4xl font-medium tracking-[-0.03em] block transition-colors min-h-[48px] ${
                        isActive
                          ? "font-italic-accent text-[#B9C8FF]"
                          : "text-white hover:text-[#B9C8FF]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={handleBookStay}
                className="w-full h-[58px] rounded-full bg-white text-[#0F141C] text-[16px] font-medium flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Book Your Stay</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
