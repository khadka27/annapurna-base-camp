"use client";

import React from "react";

interface RoomSkeletonProps {
  count?: number;
  view?: "grid" | "list";
}

export function RoomSkeleton({ count = 3, view = "grid" }: RoomSkeletonProps) {
  if (view === "list") {
    return (
      <div className="space-y-5" aria-busy="true" aria-label="Loading rooms">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-[20px] border border-[#E7E8EB] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 animate-pulse"
          >
            <div className="md:col-span-5 lg:col-span-4 aspect-[16/10] md:min-h-[220px] rounded-[16px] bg-[#F1F3F5]" />
            <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-between py-1">
              <div>
                <div className="h-3 w-24 bg-[#F1F3F5] rounded-full mb-3" />
                <div className="h-7 w-2/3 bg-[#F1F3F5] rounded-lg mb-3" />
                <div className="flex gap-3 mb-4">
                  <div className="h-4 w-20 bg-[#F1F3F5] rounded" />
                  <div className="h-4 w-24 bg-[#F1F3F5] rounded" />
                  <div className="h-4 w-20 bg-[#F1F3F5] rounded" />
                </div>
                <div className="h-4 w-full bg-[#F1F3F5] rounded mb-2" />
                <div className="h-4 w-4/5 bg-[#F1F3F5] rounded" />
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7E8EB] flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="h-7 w-20 bg-[#F1F3F5] rounded-full" />
                  <div className="h-7 w-24 bg-[#F1F3F5] rounded-full" />
                </div>
                <div className="flex gap-2">
                  <div className="h-11 w-28 bg-[#F1F3F5] rounded-full" />
                  <div className="h-11 w-28 bg-[#F1F3F5] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
      aria-busy="true"
      aria-label="Loading rooms"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-[20px] border border-[#E7E8EB] p-4 sm:p-5 flex flex-col justify-between animate-pulse"
        >
          <div>
            <div className="aspect-[16/10] w-full rounded-[16px] bg-[#F1F3F5]" />
            <div className="pt-5">
              <div className="h-6 w-3/4 bg-[#F1F3F5] rounded-lg mb-3" />
              <div className="flex gap-3 mb-4">
                <div className="h-3.5 w-20 bg-[#F1F3F5] rounded" />
                <div className="h-3.5 w-24 bg-[#F1F3F5] rounded" />
              </div>
              <div className="h-4 w-full bg-[#F1F3F5] rounded mb-2" />
              <div className="h-4 w-5/6 bg-[#F1F3F5] rounded mb-4" />
              <div className="flex gap-1.5">
                <div className="h-6 w-16 bg-[#F1F3F5] rounded-full" />
                <div className="h-6 w-20 bg-[#F1F3F5] rounded-full" />
                <div className="h-6 w-16 bg-[#F1F3F5] rounded-full" />
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-[#E7E8EB] flex items-center justify-between">
            <div>
              <div className="h-6 w-20 bg-[#F1F3F5] rounded mb-1" />
              <div className="h-3 w-28 bg-[#F1F3F5] rounded" />
            </div>
            <div className="flex gap-2">
              <div className="h-11 w-24 bg-[#F1F3F5] rounded-full" />
              <div className="h-11 w-24 bg-[#F1F3F5] rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
