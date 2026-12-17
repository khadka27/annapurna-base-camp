"use client";

import React from "react";
import { GlassNavbar } from "@/components/GlassNavbar";
import { ItineraryExplorer } from "@/components/ItineraryExplorer";
import { PreparationGuide } from "@/components/PreparationGuide";
import { PermitsAndGuidesSection } from "@/components/PermitsAndGuidesSection";
import { HighlightsGrid } from "@/components/HighlightsGrid";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { TrekHero } from "@/components/trek/TrekHero";
import { TrekOverviewStrip } from "@/components/trek/TrekOverviewStrip";
import { ElevationChart } from "@/components/trek/ElevationChart";
import { TrekFAQ } from "@/components/trek/TrekFAQ";

export default function TrekClient() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <TrekHero />

          <TrekOverviewStrip />
          <ElevationChart />
          <ItineraryExplorer />
          <HighlightsGrid />
          <PermitsAndGuidesSection />
          <PreparationGuide />
          <TrekFAQ />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
