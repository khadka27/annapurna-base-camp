"use client";

import React, { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import NotFound from "@/components/ui/not-found";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";

function subscribeOnline(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

export default function NetworkErrorPage() {
  const router = useRouter();
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true
  );

  const handleRetry = () => {
    if (typeof window !== "undefined" && navigator.onLine) {
      router.push("/");
      router.refresh();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <main className="flex-1">
        <NotFound
          variant="spotlight"
          code={isOnline ? "NET" : "OFFLINE"}
          eyebrow={
            isOnline
              ? "Network Diagnostics · Connection Restored"
              : "Network Error · Offline"
          }
          title={
            isOnline ? "Back Within Signal Range" : "Connection Lost on the Trail"
          }
          description={
            isOnline
              ? "Your internet connection appears active again. Tap below to reload the guesthouse experience."
              : "You appear to be offline or behind an unstable mountain network. Reconnect to load live room availability and bookings."
          }
          statusIcon="wifi-off"
          retryLabel={isOnline ? "Return to Live Site" : "Retry Connection"}
          onRetry={handleRetry}
          homeLabel="Return Home"
          homeHref="/"
        />
      </main>
      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
