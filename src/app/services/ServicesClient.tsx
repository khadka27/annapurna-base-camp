"use client";

import React from "react";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { ServicesExperience } from "@/components/services/ServicesExperience";

export default function ServicesClient() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <InnerPageHero
            eyebrow="Hospitality & Facilities"
            headingRegular="Comfort at"
            headingAccent="Every Step."
            description="Authentic Nepali dining, steaming hot gas and bucket showers, licensed mountain guides, 24/7 pulse oximetry & oxygen, and Starlink connectivity at 4,130 metres."
            imageSrc="/images/gallery/restaurant-dining-hall-interior.jpg"
            imageAlt="Annapurna Guest House dining hall and mountain hospitality"
            breadcrumbs={[{ label: "Services" }]}
            metaPill="4,130 m Sanctuary Care"
          />

          <ServicesExperience />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
