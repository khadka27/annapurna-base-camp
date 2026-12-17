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
import { InnerPageHero } from "@/components/shared/InnerPageHero";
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
          <InnerPageHero
            eyebrow="Official Expedition Guide"
            headingRegular="The Journey"
            headingAccent="to Annapurna."
            description="Interactive 10-day route itinerary, altitude profile from 820m to 4,130m, ACAP & TIMS permit requirements, and gear preparation guidance."
            imageSrc="/images/gallery/himalayan-prayer-flags-abc.jpg"
            imageAlt="Annapurna Sanctuary trekking trail with Himalayan prayer flags"
            breadcrumbs={[{ label: "ABC Trek Guide" }]}
            metaPill="10 Days · Max 4,130 m"
          />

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
