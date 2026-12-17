"use client";

import React from "react";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";

export default function GalleryClient() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <InnerPageHero
            eyebrow="Himalayan Photography"
            headingRegular="Moments"
            headingAccent="Above the Clouds."
            description="Sunrise over Annapurna I, golden sunset on Machhapuchhre, warm Dal Bhat dinners in our stone lodge, and daily scenes at 4,130 metres."
            imageSrc="/images/gallery/annapurna-alpenglow-sunrise.jpg"
            imageAlt="Sunrise light on the snow walls surrounding Annapurna Base Camp"
            breadcrumbs={[{ label: "Gallery" }]}
            metaPill="Authentic Sanctuary Frames"
          />

          <GalleryExperience />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
