"use client";

import React from "react";
import "./globals.css";
import NotFound from "@/components/ui/not-found";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#0F141C] antialiased">
        <NotFound
          variant="terminal"
          code="500"
          eyebrow="System Recovery · Annapurna Sanctuary"
          title="Unable to Load Page"
          description="An unexpected application error occurred. Reload this view or return to the main homepage."
          statusIcon="server"
          digest={error.digest}
          retryLabel="Reload Page"
          onRetry={() => reset()}
          homeLabel="Return Home"
          homeHref="/"
        />
      </body>
    </html>
  );
}
