"use client";

import React from "react";
import { CalendarX2, Mountain, RefreshCw, SearchX } from "lucide-react";

interface RoomEmptyStateProps {
  variant: "no-results" | "no-dates-available" | "error";
  errorMessage?: string | null;
  onClearDates?: () => void;
  onResetFilters?: () => void;
  onRetry?: () => void;
}

export function RoomEmptyState({
  variant,
  errorMessage,
  onClearDates,
  onResetFilters,
  onRetry,
}: RoomEmptyStateProps) {
  if (variant === "error") {
    return (
      <div className="rounded-[24px] border border-[#E7E8EB] bg-[#F7F8FA] px-6 py-14 text-center max-w-[640px] mx-auto my-6">
        <div className="w-12 h-12 rounded-full bg-white border border-[#E7E8EB] flex items-center justify-center mx-auto text-[#B93C3C]">
          <RefreshCw className="w-5 h-5" />
        </div>
        <h3 className="mt-4 text-[22px] font-medium tracking-[-0.025em] text-[#0F141C]">
          Unable to load room availability
        </h3>
        <p className="mt-2 text-[15px] text-[#53616B] max-w-[44ch] mx-auto">
          {errorMessage ||
            "We could not reach the reservation system right now. Please try again in a moment."}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[14px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        )}
      </div>
    );
  }

  if (variant === "no-dates-available") {
    return (
      <div className="rounded-[24px] border border-[#E7E8EB] bg-[#F7F8FA] px-6 py-14 text-center max-w-[640px] mx-auto my-6">
        <div className="w-12 h-12 rounded-full bg-white border border-[#E7E8EB] flex items-center justify-center mx-auto text-[#1B2236]">
          <CalendarX2 className="w-5 h-5" />
        </div>
        <h3 className="mt-4 text-[22px] font-medium tracking-[-0.025em] text-[#0F141C]">
          No rooms available for these dates.
        </h3>
        <p className="mt-2 text-[15px] text-[#53616B] max-w-[46ch] mx-auto leading-[1.6]">
          Our rooms for the selected check-in and check-out dates are currently
          reserved. Try adjusting your dates or viewing all rooms.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onClearDates && (
            <button
              type="button"
              onClick={onClearDates}
              className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[14px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
            >
              Clear Dates
            </button>
          )}
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[14px] font-medium text-[#0F141C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236]"
            >
              Show All Rooms
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-[#E7E8EB] bg-[#F7F8FA] px-6 py-14 text-center max-w-[640px] mx-auto my-6">
      <div className="w-12 h-12 rounded-full bg-white border border-[#E7E8EB] flex items-center justify-center mx-auto text-[#1B2236]">
        <SearchX className="w-5 h-5" />
      </div>
      <h3 className="mt-4 text-[22px] font-medium tracking-[-0.025em] text-[#0F141C]">
        No rooms match your search.
      </h3>
      <p className="mt-2 text-[15px] text-[#53616B] max-w-[46ch] mx-auto leading-[1.6]">
        Try removing a filter, searching another keyword such as{" "}
        <span className="text-[#0F141C] font-medium">mountain view</span>, or
        resetting your criteria to explore every retreat at Annapurna Base Camp.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-[14px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
          >
            <Mountain className="w-4 h-4" />
            Reset Filters & Show All Rooms
          </button>
        )}
      </div>
    </div>
  );
}
