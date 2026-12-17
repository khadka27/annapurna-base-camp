"use client";

import React, { useCallback } from "react";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { ExperiencesHero } from "@/components/experiences/ExperiencesHero";
import { ExperiencesShowcase } from "@/components/experiences/ExperiencesShowcase";

export default function ExperiencesClient() {
  const handleExploreClick = useCallback(() => {
    const el = document.getElementById("experiences-collection");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <ExperiencesHero onExploreClick={handleExploreClick} />
          <ExperiencesShowcase />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
