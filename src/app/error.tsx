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

function isLikelyNetworkError(error: Error): boolean {
  const msg = `${error?.name || ""} ${error?.message || ""}`.toLowerCase();
  return (
    msg.includes("failed to fetch") ||
    msg.includes("networkerror") ||
    msg.includes("network request failed") ||
    msg.includes("load failed") ||
    msg.includes("err_network") ||
    msg.includes("err_internet_disconnected") ||
    msg.includes("fetch failed") ||
    msg.includes("econnrefused") ||
    msg.includes("etimedout")
  );
}

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true
  );

  const isNetworkFailure = !isOnline || isLikelyNetworkError(error);

  const handleRetry = () => {
    router.refresh();
    reset();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <main className="flex-1">
        {isNetworkFailure ? (
          <NotFound
            variant="spotlight"
            code="NET"
            eyebrow="Connection Lost · High-Altitude Link"
            title="Signal Interrupted"
            description="We could not reach the guesthouse server. Check your internet or Wi-Fi connection and retry."
            statusIcon="wifi-off"
            retryLabel="Retry Connection"
            onRetry={handleRetry}
            homeLabel="Return Home"
            homeHref="/"
          />
        ) : (
          <NotFound
            variant="terminal"
            code="500"
            eyebrow="Server Interruption"
            title="Unexpected Lodge Error"
            description="Our server encountered an unexpected error while preparing this page. Please retry or return to the homepage."
            statusIcon="server"
            digest={error.digest}
            retryLabel="Try Again"
            onRetry={handleRetry}
            homeLabel="Return Home"
            homeHref="/"
          />
        )}
      </main>
      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
