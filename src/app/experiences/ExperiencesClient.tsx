"use client";

import React from "react";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { ExperiencesShowcase } from "@/components/experiences/ExperiencesShowcase";

export default function ExperiencesClient() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <InnerPageHero
            eyebrow="Sanctuary Documentary"
            headingRegular="Beyond the"
            headingAccent="Ordinary."
            description="From morning masala tea watching first golden light on Annapurna I to quiet Milky Way skies across the sanctuary amphitheater."
            imageSrc="/images/gallery/annapurna-peak-view.jpg"
            imageAlt="Panoramic Himalayan sunrise views from Annapurna Base Camp"
            breadcrumbs={[{ label: "Experiences" }]}
            metaPill="Dawn to Starlight · 4,130 m"
          />

          <ExperiencesShowcase />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
