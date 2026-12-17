"use client";

import React, { useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import NotFound from "@/components/ui/not-found";

function subscribeOnline(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

export function NetworkStatusOverlay() {
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true
  );
  const [dismissedOffline, setDismissedOffline] = useState(false);

  if (isOnline || dismissedOffline) {
    return null;
  }

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label="Network connection lost"
      className="fixed inset-0 z-[120] bg-white/98 backdrop-blur-md overflow-y-auto flex flex-col justify-center"
    >
      <button
        type="button"
        onClick={() => setDismissedOffline(true)}
        aria-label="Dismiss offline notice"
        className="fixed top-5 right-5 z-10 w-11 h-11 rounded-full border border-[#E7E8EB] bg-white text-[#0F141C] hover:border-[#1B2236] flex items-center justify-center shadow-sm cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <NotFound
        variant="spotlight"
        code="OFFLINE"
        eyebrow="Network Error · No Internet"
        title="Signal Lost on the Trail"
        description="Your device is currently offline. Reconnect to Wi-Fi or mobile data to check real-time availability and submit bookings."
        statusIcon="wifi-off"
        retryLabel="Retry Connection"
        onRetry={() => window.location.reload()}
        homeLabel="Return Home"
        homeHref="/"
      />
    </div>
  );
}
